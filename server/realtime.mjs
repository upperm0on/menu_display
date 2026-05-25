import crypto from "node:crypto";
import http from "node:http";

const PORT = Number(process.env.PORT || 8787);
const clients = new Set();
let latestStateMessage = null;

const createAcceptKey = (key) =>
  crypto
    .createHash("sha1")
    .update(`${key}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`)
    .digest("base64");

const encodeFrame = (payload) => {
  const body = Buffer.from(payload);
  const header =
    body.length < 126
      ? Buffer.from([0x81, body.length])
      : body.length < 65536
        ? Buffer.from([0x81, 126, body.length >> 8, body.length & 255])
        : null;

  if (!header) throw new Error("Realtime message is too large");
  return Buffer.concat([header, body]);
};

const decodeFrames = (buffer) => {
  const messages = [];
  let offset = 0;

  while (offset + 2 <= buffer.length) {
    const secondByte = buffer[offset + 1];
    const masked = Boolean(secondByte & 0x80);
    let length = secondByte & 0x7f;
    let headerLength = 2;

    if (length === 126) {
      if (offset + 4 > buffer.length) break;
      length = buffer.readUInt16BE(offset + 2);
      headerLength = 4;
    } else if (length === 127) {
      throw new Error("Large websocket frames are not supported");
    }

    const maskLength = masked ? 4 : 0;
    const frameLength = headerLength + maskLength + length;
    if (offset + frameLength > buffer.length) break;

    let payload = buffer.subarray(offset + headerLength + maskLength, offset + frameLength);
    if (masked) {
      const mask = buffer.subarray(offset + headerLength, offset + headerLength + 4);
      payload = Buffer.from(payload.map((byte, index) => byte ^ mask[index % 4]));
    }

    messages.push(payload.toString("utf8"));
    offset += frameLength;
  }

  return messages;
};

const broadcast = (payload, sender) => {
  const frame = encodeFrame(payload);
  for (const client of clients) {
    if (client !== sender && !client.destroyed) client.write(frame);
  }
};

const server = http.createServer((request, response) => {
  response.writeHead(200, { "content-type": "application/json" });
  response.end(JSON.stringify({ ok: true, clients: clients.size }));
});

server.on("upgrade", (request, socket) => {
  const key = request.headers["sec-websocket-key"];
  if (!key) {
    socket.destroy();
    return;
  }

  socket.write([
    "HTTP/1.1 101 Switching Protocols",
    "Upgrade: websocket",
    "Connection: Upgrade",
    `Sec-WebSocket-Accept: ${createAcceptKey(key)}`,
    "",
    "",
  ].join("\r\n"));

  clients.add(socket);
  if (latestStateMessage) socket.write(encodeFrame(latestStateMessage));

  socket.on("data", (buffer) => {
    try {
      for (const message of decodeFrames(buffer)) {
        latestStateMessage = message;
        broadcast(message, socket);
      }
    } catch (error) {
      console.error("Realtime message failed:", error.message);
    }
  });

  socket.on("close", () => clients.delete(socket));
  socket.on("error", () => clients.delete(socket));
});

server.listen(PORT, () => {
  console.log(`Palms realtime websocket listening on port ${PORT}`);
});
