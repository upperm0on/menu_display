import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";

// Image Library (Unsplash IDs)
const IMG = {
  salad: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
  soup: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
  prawns: "https://images.unsplash.com/photo-1559742811-822873691df0?auto=format&fit=crop&w=800&q=80",
  wings: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80",
  platter: "https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=800&q=80",
  seafood: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
  chicken: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
  beef: "https://images.unsplash.com/photo-1544025162-d76694265917?auto=format&fit=crop&w=800&q=80",
  fish: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
  calamari: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80",
  tilapia: "https://images.unsplash.com/photo-1534422298391-e4f8c170db76?auto=format&fit=crop&w=800&q=80",
  fried_rice: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
  jollof: "https://images.unsplash.com/photo-1634863260714-38622c1eaec3?auto=format&fit=crop&w=800&q=80",
  burger: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
  sandwich: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
  spaghetti: "https://images.unsplash.com/photo-1584273143981-43c26a09f630?auto=format&fit=crop&w=800&q=80",
  fries: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
  pancake: "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?auto=format&fit=crop&w=800&q=80",
  cake: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
  fruit: "https://images.unsplash.com/photo-1519996529931-28324d5a630e?auto=format&fit=crop&w=800&q=80",
  water: "https://images.unsplash.com/photo-1560023907-5f339617ea30?auto=format&fit=crop&w=800&q=80",
  soda: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
  mocktail: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80",
  beer: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80",
  cocktail: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
  wine: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
  generic: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
};

const GUIDE_IMAGES = {
  order: IMG.seafood,
  table: IMG.cocktail,
  checkout: IMG.platter,
  tracker: IMG.prawns,
  analytics: IMG.wine,
  orders: IMG.chicken,
  catalog: IMG.salad,
};

// Acoustic synthesizer sound generator (Web Audio API)
const playChime = (type = "new-order") => {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === "new-order") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      osc.start();
      
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.12); // E5
      gain.gain.setValueAtTime(0.08, ctx.currentTime + 0.12);
      
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.stop(ctx.currentTime + 0.45);
    } else if (type === "success") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      osc.start();
      
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
      osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.24); // C6
      
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
      osc.stop(ctx.currentTime + 0.65);
    } else if (type === "served") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(880.00, ctx.currentTime); // A5
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      osc.start();
      
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.stop(ctx.currentTime + 0.6);
    } else if (type === "alert") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(293.66, ctx.currentTime); // D4
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      osc.start();
      osc.frequency.setValueAtTime(220.00, ctx.currentTime + 0.15); // A3
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.stop(ctx.currentTime + 0.45);
    }
  } catch (e) {
    console.log("Audio API failed to initialize (interaction required)", e);
  }
};

// Deterministic sales data generator (stable seed, no randomness upon page reload)
const generateHistoricalOrders = (menuItems) => {
  const orders = [];
  const tables = ["Table 1", "Table 3", "Table 4", "Cabana A", "Cabana B", "Beach Lounger 2", "Beach Lounger 4", "Pool Bed 1"];
  
  // Seed state
  let seed = 12345;
  const nextRandom = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };

  // Last 7 days
  for (let dayOffset = 6; dayOffset >= 0; dayOffset--) {
    const date = new Date();
    date.setDate(date.getDate() - dayOffset);
    
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6; // Fri, Sat, Sun
    const baseVolume = isWeekend ? 18 : 10;
    const numOrders = Math.floor(baseVolume + nextRandom() * 6);
    
    for (let i = 0; i < numOrders; i++) {
      const table = tables[Math.floor(nextRandom() * tables.length)];
      
      // Hourly distributions (Spikes at 12 PM - 2 PM, and 6 PM - 9 PM)
      let hour;
      const rand = nextRandom();
      if (rand < 0.1) hour = Math.floor(8 + nextRandom() * 4); // Breakfast
      else if (rand < 0.4) hour = Math.floor(12 + nextRandom() * 3); // Lunch
      else if (rand < 0.55) hour = Math.floor(15 + nextRandom() * 3); // Afternoon
      else hour = Math.floor(18 + nextRandom() * 5); // Dinner/Sunset
      
      const minute = Math.floor(nextRandom() * 60);
      const timestamp = new Date(date);
      timestamp.setHours(hour, minute, 0, 0);
      
      // Select 1 - 3 random menu items
      const numItems = Math.floor(1 + nextRandom() * 3);
      const selectedItems = [];
      let totalAmount = 0;
      
      for (let j = 0; j < numItems; j++) {
        const item = menuItems[Math.floor(nextRandom() * menuItems.length)];
        const qty = Math.floor(1 + nextRandom() * 2);
        
        if (selectedItems.some(si => si.id === item.id)) continue;
        
        selectedItems.push({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: qty,
          category: item.category,
          menuType: item.menuType,
        });
        totalAmount += item.price * qty;
      }
      
      if (selectedItems.length > 0) {
        orders.push({
          id: `HIST-${dayOffset}-${i}-${Math.floor(nextRandom() * 1000)}`,
          table,
          items: selectedItems,
          total: totalAmount,
          timestamp,
          status: "completed",
        });
      }
    }
  }
  return orders.sort((a, b) => a.timestamp - b.timestamp);
};

// Initial menu data
const INITIAL_DATA = [
  { id: 1, name: "Garden Salad", price: 50, description: "Fresh seasonal greens with house dressing", category: "Starters", menuType: "food", available: true, isSpecial: false, image: IMG.salad },
  { id: 2, name: "Tuna Salad Platter", price: 60, description: "Creamy flaked tuna over crisp romaine lettuce", category: "Starters", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 3, name: "Palms Light Soup", price: 75, description: "Traditional spicy Ghanaian light soup", category: "Starters", menuType: "food", available: true, isSpecial: false, image: IMG.soup },
  { id: 4, name: "Prawns in Garlic Chili Oil", price: 90, description: "Succulent prawns sautéed in aromatics", category: "Starters", menuType: "food", available: true, isSpecial: true, image: IMG.prawns },
  { id: 5, name: "Spicy Chicken Wings", price: 50, description: "Crispy wings tossed in house spicy sauce", category: "Palm Snacks", menuType: "food", available: true, isSpecial: false, image: IMG.wings },
  { id: 6, name: "Meat Spring Rolls", price: 35, description: "Crispy rolls filled with seasoned meat", category: "Palm Snacks", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 7, name: "Beef Khebabs", price: 40, description: "Grilled spiced beef skewers", category: "Palm Snacks", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 8, name: "Chicken Khebabs", price: 40, description: "Grilled spiced chicken skewers", category: "Palm Snacks", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 9, name: "Meat Platter", price: 120, description: "Assorted grilled meats for sharing", category: "Platters", menuType: "food", available: true, isSpecial: false, image: IMG.platter },
  { id: 10, name: "Seafood Platter", price: 150, description: "Selection of fresh ocean catches", category: "Platters", menuType: "food", available: true, isSpecial: true, image: IMG.seafood },
  { id: 11, name: "Mixed Platter", price: 150, description: "The best of both land and sea", category: "Platters", menuType: "food", available: true, isSpecial: false, image: IMG.platter },
  { id: 12, name: "Chicken Sauce", price: 75, description: "Tender chicken in savory gravy", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.chicken },
  { id: 13, name: "Palms Special Chicken", price: 75, description: "Chef's signature grilled chicken", category: "Continental Dishes", menuType: "food", available: true, isSpecial: true, image: IMG.chicken },
  { id: 14, name: "Beef Sauce", price: 85, description: "Sliced beef in a rich brown sauce", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.beef },
  { id: 15, name: "Beef Fillet", price: 100, description: "Premium cut steak cooked to perfection", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.beef },
  { id: 17, name: "Fish Provencal", price: 70, description: "Fish in a tomato and herb sauce", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.fish },
  { id: 19, name: "Spicy Fried Calamari", price: 100, description: "Golden fried calamari with garlic dip", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.calamari },
  { id: 22, name: "Tilapia with Banku", price: 90, description: "Fresh tilapia with fermented corn dough", category: "Local & Vegetarian", menuType: "food", available: true, isSpecial: false, image: IMG.tilapia },
  { id: 23, name: "Assorted Fried Rice", price: 90, description: "Fried rice with meat and vegetables", category: "Local & Vegetarian", menuType: "food", available: true, isSpecial: false, image: IMG.fried_rice },
  { id: 27, name: "Spaghetti Stir Fry", price: 70, description: "Wok-tossed pasta with veggies", category: "Spaghetti, Burgers & Sandwiches", menuType: "food", available: true, isSpecial: true, image: IMG.spaghetti },
  { id: 28, name: "Classic Beef Burger", price: 60, description: "Juicy beef patty with all the fixings", category: "Spaghetti, Burgers & Sandwiches", menuType: "food", available: true, isSpecial: false, image: IMG.burger },
  { id: 35, name: "Jollof Rice", price: 30, description: "Spicy one-pot West African rice", category: "Side Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.jollof },
  { id: 38, name: "Pan Cake", price: 30, description: "Fluffy pancakes with syrup", category: "Desserts", menuType: "food", available: true, isSpecial: false, image: IMG.pancake },
  { id: 46, name: "Palms Punch Mocktail", price: 60, description: "Tropical fruit blend", category: "Signature Mocktails", menuType: "drinks", available: true, isSpecial: true, image: IMG.mocktail },
  { id: 49, name: "Star Beer Mini", price: 15, description: "Ghanian Star Lager (330ml)", category: "Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.beer },
  { id: 56, name: "Sobolo", price: 12, description: "Traditional hibiscus flower drink", category: "Local Drinks", menuType: "drinks", available: true, isSpecial: false, image: IMG.generic },
  { id: 58, name: "The Palmist Cocktail", price: 70, description: "Signature island coconut and rum cocktail", category: "Signature Cocktails", menuType: "drinks", available: true, isSpecial: true, image: IMG.cocktail },
  { id: 61, name: "Sea Breeze Cocktail", price: 65, description: "Refreshing beachside vodka cocktail", category: "Signature Cocktails", menuType: "drinks", available: true, isSpecial: false, image: IMG.cocktail },
  { id: 63, name: "Cabernet Sauvignon Wine", price: 250, description: "Classic bold red wine bottle", category: "Wines", menuType: "drinks", available: true, isSpecial: false, image: IMG.wine },
];

const STORAGE_PREFIX = "palms-nfc-menu";

const getStoredValue = (key, fallback) => {
  if (typeof window === "undefined") return fallback;

  try {
    const rawValue = window.localStorage.getItem(`${STORAGE_PREFIX}:${key}`);
    return rawValue ? JSON.parse(rawValue) : fallback;
  } catch (error) {
    console.warn(`Could not read ${key} from local storage`, error);
    return fallback;
  }
};

const setStoredValue = (key, value) => {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}:${key}`, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save ${key} to local storage`, error);
  }
};

const reviveOrder = (order) => {
  if (!order) return order;
  return {
    ...order,
    timestamp: order.timestamp ? new Date(order.timestamp) : new Date(),
  };
};

const reviveOrders = (orders) => Array.isArray(orders) ? orders.map(reviveOrder) : [];

const getClientId = () => {
  const storedId = getStoredValue("clientId", null);
  if (storedId) return storedId;

  const generatedId = typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `client-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  setStoredValue("clientId", generatedId);
  return generatedId;
};

const getRealtimeUrl = () => {
  const configuredUrl = import.meta.env.VITE_REALTIME_WS_URL || window.__PALMS_REALTIME_WS_URL__;
  if (configuredUrl) return configuredUrl;
  if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
    return "ws://localhost:8787";
  }
  return "";
};

export default function App() {
  const realtimeClientId = useMemo(() => getClientId(), []);
  const realtimeUrl = useMemo(() => getRealtimeUrl(), []);
  const realtimeSocketRef = useRef(null);
  const latestRealtimeSnapshotRef = useRef(null);
  const suppressRealtimeBroadcastRef = useRef(0);
  const [realtimeStatus, setRealtimeStatus] = useState(realtimeUrl ? "connecting" : "local");
  const [items, setItems] = useState(() => getStoredValue("items", INITIAL_DATA));
  const [view, setView] = useState("customer"); // 'customer' | 'admin'
  const [customerMode, setCustomerMode] = useState("menu"); // 'menu' | 'tracker'
  const [adminTab, setAdminTab] = useState("orders"); // 'orders' | 'analytics' | 'menu'
  const [, setIsAdminLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [menuType, setMenuType] = useState("food");
  const [activeCategory, setActiveCategory] = useState("All");

  // State upgrades for high fidelity
  const [cart, setCart] = useState(() => getStoredValue("cart", []));
  const [cartOpen, setCartOpen] = useState(false);
  const [tableNumber, setTableNumber] = useState(() => getStoredValue("tableNumber", "Table 3"));
  const [customerOrderNotes, setCustomerOrderNotes] = useState(() => getStoredValue("customerOrderNotes", ""));
  const [activeCustomerOrder, setActiveCustomerOrder] = useState(() => reviveOrder(getStoredValue("activeCustomerOrder", null)));
  
  const [orders, setOrders] = useState(() => reviveOrders(getStoredValue("orders", []))); // Live active orders
  const [orderHistory, setOrderHistory] = useState(() => {
    const storedHistory = getStoredValue("orderHistory", null);
    return storedHistory ? reviveOrders(storedHistory) : generateHistoricalOrders(INITIAL_DATA);
  });
  const [activePromos, setActivePromos] = useState(() => getStoredValue("activePromos", { happyHour: false }));
  const [kitchenAlertConfirmed, setKitchenAlertConfirmed] = useState(() => getStoredValue("kitchenAlertConfirmed", false));
  const [autoSimulatorEnabled, setAutoSimulatorEnabled] = useState(false);
  const [toast, setToast] = useState(null);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Trigger temporary toasts
  const triggerToast = (message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => setStoredValue("items", items), [items]);
  useEffect(() => setStoredValue("cart", cart), [cart]);
  useEffect(() => setStoredValue("tableNumber", tableNumber), [tableNumber]);
  useEffect(() => setStoredValue("customerOrderNotes", customerOrderNotes), [customerOrderNotes]);
  useEffect(() => setStoredValue("activeCustomerOrder", activeCustomerOrder), [activeCustomerOrder]);
  useEffect(() => setStoredValue("orders", orders), [orders]);
  useEffect(() => setStoredValue("orderHistory", orderHistory), [orderHistory]);
  useEffect(() => setStoredValue("activePromos", activePromos), [activePromos]);
  useEffect(() => setStoredValue("kitchenAlertConfirmed", kitchenAlertConfirmed), [kitchenAlertConfirmed]);

  const realtimeSnapshot = useMemo(() => ({
    items,
    orders,
    orderHistory,
    activePromos,
    kitchenAlertConfirmed,
  }), [items, orders, orderHistory, activePromos, kitchenAlertConfirmed]);

  useEffect(() => {
    latestRealtimeSnapshotRef.current = realtimeSnapshot;
  }, [realtimeSnapshot]);

  useEffect(() => {
    if (!realtimeUrl) return undefined;

    let reconnectTimer;
    let isClosedByApp = false;

    const connect = () => {
      const socket = new WebSocket(realtimeUrl);
      realtimeSocketRef.current = socket;
      setRealtimeStatus("connecting");

      socket.addEventListener("open", () => {
        setRealtimeStatus("live");
        socket.send(JSON.stringify({
          type: "STATE_SYNC",
          source: realtimeClientId,
          updatedAt: Date.now(),
          payload: latestRealtimeSnapshotRef.current,
        }));
      });

      socket.addEventListener("message", (event) => {
        try {
          const message = JSON.parse(event.data);
          if (message.type !== "STATE_SYNC" || message.source === realtimeClientId || !message.payload) return;

          suppressRealtimeBroadcastRef.current = Date.now() + 600;
          setItems(message.payload.items || INITIAL_DATA);
          setOrders(reviveOrders(message.payload.orders || []));
          setOrderHistory(reviveOrders(message.payload.orderHistory || []));
          setActivePromos(message.payload.activePromos || { happyHour: false });
          setKitchenAlertConfirmed(Boolean(message.payload.kitchenAlertConfirmed));
          setActiveCustomerOrder(currentOrder => {
            if (!currentOrder) return currentOrder;
            const matchingOrder = (message.payload.orders || []).find(order => order.id === currentOrder.id);
            return matchingOrder ? reviveOrder(matchingOrder) : currentOrder;
          });
        } catch (error) {
          console.warn("Realtime message could not be applied", error);
        }
      });

      socket.addEventListener("close", () => {
        if (realtimeSocketRef.current === socket) realtimeSocketRef.current = null;
        if (isClosedByApp) return;
        setRealtimeStatus("reconnecting");
        reconnectTimer = window.setTimeout(connect, 2500);
      });

      socket.addEventListener("error", () => {
        setRealtimeStatus("reconnecting");
      });
    };

    connect();

    return () => {
      isClosedByApp = true;
      window.clearTimeout(reconnectTimer);
      if (realtimeSocketRef.current) realtimeSocketRef.current.close();
    };
  }, [realtimeUrl, realtimeClientId]);

  useEffect(() => {
    if (!realtimeUrl || Date.now() < suppressRealtimeBroadcastRef.current) return undefined;

    const timeout = window.setTimeout(() => {
      const socket = realtimeSocketRef.current;
      if (!socket || socket.readyState !== WebSocket.OPEN) return;

      socket.send(JSON.stringify({
        type: "STATE_SYNC",
        source: realtimeClientId,
        updatedAt: Date.now(),
        payload: realtimeSnapshot,
      }));
    }, 250);

    return () => window.clearTimeout(timeout);
  }, [realtimeUrl, realtimeClientId, realtimeSnapshot]);

  // Helper: Get active price (factors in happy hour promos)
  const getItemPrice = useCallback((item) => {
    if (activePromos.happyHour && item.category === "Signature Cocktails") {
      return Math.round(item.price * 0.7); // 30% discount
    }
    return item.price;
  }, [activePromos.happyHour]);

  const createRandomOrder = useCallback((source = "SIM") => {
    const tables = ["Table 1", "Table 2", "Table 4", "Cabana A", "Cabana B", "Cabana C", "Beach Lounger 2", "Beach Lounger 4", "Pool Bed 1"];
    const table = tables[Math.floor(Math.random() * tables.length)];
    const availableItems = items.filter(i => i.available);
    if (availableItems.length === 0) return null;

    const targetCount = Math.floor(1 + Math.random() * 3);
    const selectedItems = [];

    for (let i = 0; i < targetCount; i++) {
      const item = availableItems[Math.floor(Math.random() * availableItems.length)];
      if (selectedItems.some(si => si.id === item.id)) continue;

      const price = getItemPrice(item);
      const quantity = Math.floor(1 + Math.random() * 2);
      selectedItems.push({
        id: item.id,
        name: item.name,
        price,
        quantity,
        category: item.category,
        menuType: item.menuType,
      });
    }

    if (selectedItems.length === 0) return null;

    const subtotal = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const serviceCharge = Math.round(subtotal * 0.1);
    const vat = Math.round(subtotal * 0.15);
    const nhil = Math.round(subtotal * 0.025);

    return {
      id: `${source}-${Date.now().toString().slice(-5)}`,
      table,
      items: selectedItems,
      subtotal,
      serviceCharge,
      vat,
      nhil,
      total: subtotal + serviceCharge + vat + nhil,
      timestamp: new Date(),
      status: "pending",
      notes: Math.random() > 0.55 ? "Fast service if possible" : "",
      source,
    };
  }, [items, getItemPrice]);

  // Filtered categories based on selected menuType
  const categories = useMemo(() => {
    const filtered = items.filter(item => item.menuType === menuType);
    const unique = ["All", ...new Set(filtered.map(item => item.category))];
    return unique;
  }, [items, menuType]);

  // Handle Admin Login
  const handleAdminLogin = () => {
    if (passwordInput === "palms2024") {
      setIsAdminLoggedIn(true);
      if (activeCustomerOrder && activeCustomerOrder.status !== "completed") {
        setOrders(prev => prev.some(order => order.id === activeCustomerOrder.id) ? prev : [activeCustomerOrder, ...prev]);
      }
      setView("admin");
      setAdminTab("analytics"); // Default to dashboard for better data highlight
      setShowLoginModal(false);
      setPasswordInput("");
      playChime("success");
      triggerToast("Admin authentication successful", "success");
    } else {
      playChime("alert");
      alert("Incorrect password");
    }
  };

  // Manual Trigger: Inject single customer order for test validation
  const handleInjectTestOrder = () => {
    const newOrder = createRandomOrder("TEST");
    if (newOrder) {
      setOrders(prev => [newOrder, ...prev]);
      playChime("new-order");
      triggerToast(`Injected Test Order: ${newOrder.table} - ${newOrder.items[0].name}`, "info");
    }
  };

  useEffect(() => {
    if (!autoSimulatorEnabled) return undefined;

    const interval = window.setInterval(() => {
      const newOrder = createRandomOrder("AUTO");
      if (!newOrder) return;
      setOrders(prev => [newOrder, ...prev]);
      playChime("new-order");
      triggerToast(`Auto simulator created ${newOrder.id} for ${newOrder.table}`, "info");
    }, 30000);

    return () => window.clearInterval(interval);
  }, [autoSimulatorEnabled, createRandomOrder]);

  // Real-time Intelligence Analysis Engine
  const intelligence = useMemo(() => {
    // Merge historical & current completed orders
    const allCompleted = [...orderHistory, ...orders.filter(o => o.status === "completed")];
    
    const itemSales = {};
    const categorySales = {};
    let totalRevenue = 0;
    
    allCompleted.forEach(order => {
      totalRevenue += order.total;
      order.items.forEach(item => {
        // Quantities
        if (!itemSales[item.id]) {
          const menuItem = items.find(i => i.id === item.id);
          itemSales[item.id] = { id: item.id, name: item.name, quantity: 0, revenue: 0, category: item.category, image: menuItem?.image || IMG.generic };
        }
        itemSales[item.id].quantity += item.quantity;
        itemSales[item.id].revenue += item.price * item.quantity;
        
        // Categories
        if (!categorySales[item.category]) {
          categorySales[item.category] = { category: item.category, revenue: 0, menuType: item.menuType };
        }
        categorySales[item.category].revenue += item.price * item.quantity;
      });
    });

    const sortedItems = Object.values(itemSales).sort((a, b) => b.quantity - a.quantity);
    const topSellers = sortedItems.slice(0, 5);

    // Identify cold active items
    const coldItems = items
      .filter(i => i.available)
      .map(i => {
        const sales = itemSales[i.id] || { quantity: 0, revenue: 0 };
        return { ...i, quantitySold: sales.quantity };
      })
      .sort((a, b) => a.quantitySold - b.quantitySold)
      .slice(0, 5);

    // Formulate actionable recommendations
    const recommendations = [];

    // Rule 1: Drinks Promotion
    const drinksRevenue = allCompleted.reduce((sum, o) => {
      const drinkItems = o.items.filter(i => i.menuType === 'drinks');
      return sum + drinkItems.reduce((s, i) => s + (i.price * i.quantity), 0);
    }, 0);
    const drinksShare = totalRevenue > 0 ? (drinksRevenue / totalRevenue) * 100 : 0;

    if (drinksShare < 38) {
      recommendations.push({
        id: "happy-hour",
        title: "Boost Cocktail Sales: Happy Hour",
        type: "promo",
        impact: "High (+20% Drink Volume)",
        description: `Drinks account for only ${drinksShare.toFixed(0)}% of revenue. Standard resort ratio targets 45%. Deploy a 30% Off Happy Hour on cocktails.`,
        actionText: activePromos.happyHour ? "Happy Hour Active" : "Launch Happy Hour (30% Off)",
        status: activePromos.happyHour ? "active" : "pending",
        onExecute: () => {
          setActivePromos(prev => ({ ...prev, happyHour: !prev.happyHour }));
          playChime("success");
          triggerToast(activePromos.happyHour ? "Happy Hour Stopped" : "Beach Happy Hour Activated: 30% Off Cocktails", "success");
        }
      });
    }

    // Rule 2: Price Optimizer
    const heroProduct = topSellers[0];
    if (heroProduct) {
      const itemConfig = items.find(i => i.id === heroProduct.id);
      if (itemConfig) {
        const originalPrice = INITIAL_DATA.find(i => i.id === heroProduct.id)?.price || itemConfig.price;
        const alreadyOptimized = itemConfig.price > originalPrice;
        
        recommendations.push({
          id: "price-booster",
          title: `Price Optimizer: ${heroProduct.name}`,
          type: "price",
          impact: "Medium (+GHS 150 daily margin)",
          description: `"${heroProduct.name}" is your highest velocity seller (${heroProduct.quantity} sold). High demand permits a GHS 10 premium without drop-off.`,
          actionText: alreadyOptimized ? "Optimized" : "Optimize Price (+GHS 10)",
          status: alreadyOptimized ? "active" : "pending",
          onExecute: () => {
            if (alreadyOptimized) return;
            setItems(prev => prev.map(i => i.id === heroProduct.id ? { ...i, price: i.price + 10 } : i));
            playChime("success");
            triggerToast(`Adjusted ${heroProduct.name} price to GHS ${itemConfig.price + 10}`, "success");
          }
        });
      }
    }

    // Rule 3: Cold Item Spotlight
    const coldSpot = coldItems.find(ci => ci.quantitySold <= 1);
    if (coldSpot) {
      recommendations.push({
        id: "cold-spotlight",
        title: `Boost Low-Selling: ${coldSpot.name}`,
        type: "marketing",
        impact: "Medium (+30% visibility)",
        description: `"${coldSpot.name}" has critical low velocity. Highlight it with a 'Chef's Special' badge to position it at the top of customer devices.`,
        actionText: coldSpot.isSpecial ? "Spotlighted" : "Spotlight (Mark Special)",
        status: coldSpot.isSpecial ? "active" : "pending",
        onExecute: () => {
          setItems(prev => prev.map(i => i.id === coldSpot.id ? { ...i, isSpecial: !i.isSpecial } : i));
          playChime("success");
          triggerToast(`"${coldSpot.name}" added to featured chef specials`, "success");
        }
      });
    }

    // Rule 4: Kitchen prep notification
    recommendations.push({
      id: "kitchen-prep",
      title: "Pre-Prep Saturday platters",
      type: "operations",
      impact: "High (Reduces wait from 25m to 12m)",
      description: "Weekend historical volume spikes by 140% for Platters and Snacks after 5:00 PM. Alert kitchen to prepare 15 additional prep stations.",
      actionText: kitchenAlertConfirmed ? "Kitchen Alerted" : "Alert Kitchen Crew",
      status: kitchenAlertConfirmed ? "active" : "pending",
      onExecute: () => {
        setKitchenAlertConfirmed(prev => !prev);
        playChime("success");
        triggerToast(kitchenAlertConfirmed ? "Prep Alert Cancelled" : "Chefs alerted: Pre-prep prep list updated", "success");
      }
    });

    return {
      totalRevenue,
      topSellers,
      coldItems,
      recommendations,
      categorySales,
      completedOrdersCount: allCompleted.length,
      aov: allCompleted.length > 0 ? Math.round(totalRevenue / allCompleted.length) : 0
    };
  }, [orderHistory, orders, items, activePromos, kitchenAlertConfirmed]);

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 font-sans selection:bg-[#F9A825]/30 relative overflow-x-hidden">
      {/* Dynamic Toast System */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-sm bg-gray-900/95 backdrop-blur-md text-white px-5 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-6 duration-300">
          <p className="text-xs font-bold leading-relaxed">{toast.message}</p>
        </div>
      )}

      {view === "customer" ? (
        <CustomerView
          items={items}
          getItemPrice={getItemPrice}
          menuType={menuType}
          setMenuType={setMenuType}
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          setShowLoginModal={setShowLoginModal}
          cart={cart}
          setCart={setCart}
          cartOpen={cartOpen}
          setCartOpen={setCartOpen}
          tableNumber={tableNumber}
          setTableNumber={setTableNumber}
          customerOrderNotes={customerOrderNotes}
          setCustomerOrderNotes={setCustomerOrderNotes}
          activeCustomerOrder={activeCustomerOrder}
          setActiveCustomerOrder={setActiveCustomerOrder}
          setOrders={setOrders}
          customerMode={customerMode}
          setCustomerMode={setCustomerMode}
          activePromos={activePromos}
          triggerToast={triggerToast}
          playChime={playChime}
          isPlacingOrder={isPlacingOrder}
          setIsPlacingOrder={setIsPlacingOrder}
        />
      ) : (
        <AdminView
          items={items}
          setItems={setItems}
          setView={setView}
          setIsAdminLoggedIn={setIsAdminLoggedIn}
          adminTab={adminTab}
          setAdminTab={setAdminTab}
          orders={orders}
          setOrders={setOrders}
          orderHistory={orderHistory}
          setOrderHistory={setOrderHistory}
          intelligence={intelligence}
          triggerToast={triggerToast}
          playChime={playChime}
          activeCustomerOrder={activeCustomerOrder}
          setActiveCustomerOrder={setActiveCustomerOrder}
          editingItem={editingItem}
          setEditingItem={setEditingItem}
          isFormOpen={isFormOpen}
          setIsFormOpen={setIsFormOpen}
          handleInjectTestOrder={handleInjectTestOrder}
          autoSimulatorEnabled={autoSimulatorEnabled}
          setAutoSimulatorEnabled={setAutoSimulatorEnabled}
          realtimeStatus={realtimeStatus}
        />
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-gray-900 tracking-tight uppercase">Admin Access</h2>
              <button onClick={() => setShowLoginModal(false)} className="text-3xl text-gray-300 leading-none cursor-pointer hover:text-gray-500">×</button>
            </div>
            <div className="mb-6">
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Security Password</label>
              <input
                type="password"
                placeholder="palms2024"
                className="w-full p-4 bg-gray-50 border border-[#C8E6C9] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#F9A825] transition-all font-mono"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdminLogin()}
              />
            </div>
            <button
              onClick={handleAdminLogin}
              className="w-full py-4 bg-[#F9A825] text-white rounded-2xl font-black shadow-lg shadow-[#F9A825]/30 cursor-pointer active:scale-[0.98] transition-all hover:bg-[#e0921b]"
            >
              Verify Credentials
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// --- CUSTOMER COMPONENT ---
function CustomerView({
  items,
  getItemPrice,
  menuType,
  setMenuType,
  categories,
  activeCategory,
  setActiveCategory,
  setShowLoginModal,
  cart,
  setCart,
  cartOpen,
  setCartOpen,
  tableNumber,
  setTableNumber,
  customerOrderNotes,
  setCustomerOrderNotes,
  activeCustomerOrder,
  setActiveCustomerOrder,
  setOrders,
  customerMode,
  setCustomerMode,
  activePromos,
  triggerToast,
  playChime,
  isPlacingOrder,
  setIsPlacingOrder,
}) {
  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + getItemPrice(item) * item.quantity, 0);
  }, [cart, getItemPrice]);

  const invoiceTotals = useMemo(() => {
    const serviceCharge = Math.round(cartTotal * 0.1);
    const vat = Math.round(cartTotal * 0.15);
    const nhil = Math.round(cartTotal * 0.025);

    return {
      subtotal: cartTotal,
      serviceCharge,
      vat,
      nhil,
      grandTotal: cartTotal + serviceCharge + vat + nhil,
    };
  }, [cartTotal]);

  const cartItemsCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const typeMatch = item.menuType === menuType;
      const categoryMatch = activeCategory === "All" || item.category === activeCategory;
      return typeMatch && categoryMatch;
    });
  }, [items, menuType, activeCategory]);

  const guideItems = useMemo(() => {
    return items
      .filter(item => item.menuType === menuType && item.available)
      .sort((a, b) => Number(b.isSpecial) - Number(a.isSpecial))
      .slice(0, 3);
  }, [items, menuType]);

  const scrollToCategory = (cat) => {
    setActiveCategory(cat);
    const element = document.getElementById(`cat-${cat}`);
    if (element) {
      const offset = 140;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleAddToCart = (item) => {
    setCart(prev => {
      const exist = prev.find(i => i.id === item.id);
      if (exist) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    playChime("new-order");
    triggerToast(`Added ${item.name} to order ticket`, "success");
  };

  const handleRemoveOne = (item) => {
    setCart(prev => {
      const exist = prev.find(i => i.id === item.id);
      if (exist.quantity === 1) {
        return prev.filter(i => i.id !== item.id);
      }
      return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i);
    });
    playChime("alert");
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsPlacingOrder(true);
    playChime("success");

    // Simulating cooking ticket dispatching
    setTimeout(() => {
      const finalItems = cart.map(item => ({
        id: item.id,
        name: item.name,
        price: getItemPrice(item),
        quantity: item.quantity,
        category: item.category,
        menuType: item.menuType
      }));

      const newOrderObj = {
        id: `CUST-${Math.floor(1000 + Math.random() * 9000)}`,
        table: tableNumber,
        items: finalItems,
        subtotal: invoiceTotals.subtotal,
        serviceCharge: invoiceTotals.serviceCharge,
        vat: invoiceTotals.vat,
        nhil: invoiceTotals.nhil,
        total: invoiceTotals.grandTotal,
        timestamp: new Date(),
        status: "pending",
        notes: customerOrderNotes
      };

      // Add to staff active orders
      setOrders(prev => [newOrderObj, ...prev]);
      setActiveCustomerOrder(newOrderObj);
      setCart([]);
      setCartOpen(false);
      setIsPlacingOrder(false);
      setCustomerMode("tracker");
      setCustomerOrderNotes("");
      triggerToast("Order sent successfully to beachside chefs", "success");
    }, 2000);
  };

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-slate-50 flex flex-col relative pb-24 shadow-2xl border-x border-gray-100">
      
      {/* Wave order placement loader */}
      {isPlacingOrder && (
        <div className="absolute inset-0 bg-[#C8E6C9] z-[90] flex flex-col items-center justify-center text-center p-6">
          <div className="relative w-36 h-36 flex items-center justify-center mb-6">
            {/* Clean SVG Spinner replacing wave emoji */}
            <svg className="w-16 h-16 text-slate-800 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <h2 className="text-xl font-black text-gray-900 tracking-tight uppercase">Dispatching Ticket</h2>
          <p className="text-xs text-gray-700 font-medium max-w-[240px] mt-2 leading-relaxed">
            Sending your custom selection to the kitchen.
          </p>
        </div>
      )}

      {customerMode === "menu" ? (
        <>
          {/* Header */}
          <div className="bg-white sticky top-0 z-30 shadow-md">
            <header className="bg-[#C8E6C9] p-5 pt-9 text-center rounded-b-3xl shadow-inner relative overflow-hidden">
              <h1 className="text-2xl font-black text-gray-900 tracking-tighter">THE PALMS</h1>
              <p className="text-[10px] font-bold text-gray-700 opacity-60 mt-0.5 tracking-[0.25em] uppercase">at Prampram</p>
              <div className="mt-3 inline-block bg-white/60 px-3 py-1 rounded-full text-[9px] font-black tracking-widest text-gray-600 uppercase">
                Tap • Explore • Enjoy
              </div>
            </header>

            {/* Menu Switcher */}
            <div className="px-6 -mt-6">
              <div className="bg-white shadow-xl shadow-gray-200/60 rounded-2xl p-1.5 flex gap-1.5 border border-gray-50">
                <button
                  onClick={() => { setMenuType("food"); setActiveCategory("All"); }}
                  className={`flex-1 py-3.5 rounded-xl font-black text-xs transition-all cursor-pointer flex items-center justify-center gap-2 ${menuType === 'food' ? 'bg-[#F9A825] text-white shadow-lg shadow-[#F9A825]/20 scale-[1.02]' : 'bg-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  FOOD AREA
                </button>
                <button
                  onClick={() => { setMenuType("drinks"); setActiveCategory("All"); }}
                  className={`flex-1 py-3.5 rounded-xl font-black text-xs transition-all cursor-pointer flex items-center justify-center gap-2 ${menuType === 'drinks' ? 'bg-[#F9A825] text-white shadow-lg shadow-[#F9A825]/20 scale-[1.02]' : 'bg-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  DRINK AREA
                </button>
              </div>
            </div>

            {/* Categories Scroll with simple arrows */}
            <div className="mt-4 px-4 overflow-x-auto no-scrollbar flex items-center gap-2 pb-4 scroll-smooth">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => scrollToCategory(cat)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-full text-[10px] tracking-wider font-black border-2 transition-all cursor-pointer ${activeCategory === cat ? 'bg-[#C8E6C9] border-[#C8E6C9] text-gray-900 shadow-md transform scale-105' : 'bg-white border-gray-100 text-gray-400'}`}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Promotion Banner */}
          {activePromos.happyHour && menuType === "drinks" && (
            <div className="mx-4 mt-4 bg-[#F9A825] text-white p-4 rounded-2xl shadow-md text-center">
              <strong className="text-xs font-black uppercase tracking-widest">30% Off Signature Cocktails Active</strong>
              <p className="text-[9px] tracking-wide opacity-90 mt-1">Enjoy happy hour beachside cocktails right to your lounger</p>
            </div>
          )}

          {/* Active Tracker Button if user has active order */}
          {activeCustomerOrder && (
            <div className="mx-4 mt-4">
              <button
                onClick={() => setCustomerMode("tracker")}
                className="w-full bg-[#C8E6C9] text-gray-900 py-3.5 rounded-2xl text-[10px] font-black tracking-widest uppercase flex items-center justify-center gap-2 shadow-md cursor-pointer border border-[#b2dbb3] active:scale-95 transition-all"
              >
                Track Active Order ({activeCustomerOrder.status.toUpperCase()})
              </button>
            </div>
          )}

          <CustomerOrderingGuide
            menuType={menuType}
            guideItems={guideItems}
            onJumpToSpecials={() => {
              const firstSpecial = guideItems[0];
              if (!firstSpecial) return;
              scrollToCategory(firstSpecial.category);
            }}
          />

          {/* Menu Cards */}
          <main className="px-4 py-4 space-y-8">
            {activeCategory === "All" ? (
              categories.filter(c => c !== "All").map(cat => (
                <div key={cat} id={`cat-${cat}`} className="space-y-6">
                  <h2 className="text-sm font-black text-gray-900 px-2 flex items-center gap-3">
                    <span className="w-5 h-1 bg-[#F9A825] rounded-full"></span>
                    {cat.toUpperCase()}
                  </h2>
                  <div className="space-y-6">
                    {items.filter(i => i.menuType === menuType && i.category === cat).map(item => {
                      const cartItem = cart.find(ci => ci.id === item.id);
                      return (
                        <MenuCard
                          key={item.id}
                          item={item}
                          price={getItemPrice(item)}
                          originalPrice={item.price}
                          isDiscounted={activePromos.happyHour && item.category === "Signature Cocktails"}
                          quantity={cartItem ? cartItem.quantity : 0}
                          onAdd={() => handleAddToCart(item)}
                          onRemove={() => handleRemoveOne(item)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))
            ) : (
              <div className="space-y-6">
                <h2 className="text-sm font-black text-gray-900 px-2 flex items-center gap-3">
                  <span className="w-5 h-1 bg-[#F9A825] rounded-full"></span>
                  {activeCategory.toUpperCase()}
                </h2>
                {filteredItems.map(item => {
                  const cartItem = cart.find(ci => ci.id === item.id);
                  return (
                    <MenuCard
                      key={item.id}
                      item={item}
                      price={getItemPrice(item)}
                      originalPrice={item.price}
                      isDiscounted={activePromos.happyHour && item.category === "Signature Cocktails"}
                      quantity={cartItem ? cartItem.quantity : 0}
                      onAdd={() => handleAddToCart(item)}
                      onRemove={() => handleRemoveOne(item)}
                    />
                  );
                })}
              </div>
            )}
          </main>

          {/* Floating Cart Panel button with SVG Shopping Cart */}
          {cart.length > 0 && (
            <div className="fixed bottom-6 inset-x-0 w-full max-w-[390px] mx-auto px-4 z-40">
              <button
                onClick={() => setCartOpen(true)}
                className="w-full bg-[#F9A825] hover:bg-[#e0921b] text-white flex items-center justify-between px-6 py-4 rounded-full shadow-2xl transition-all cursor-pointer font-black text-xs tracking-wider"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  VIEW ORDER ({cartItemsCount})
                </span>
                <span>GHS {cartTotal}</span>
              </button>
            </div>
          )}
        </>
      ) : (
        /* Tracker View */
        <div className="p-4 pt-8 flex-1 flex flex-col bg-white">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">Beachside Tracker</h2>
            <button
              onClick={() => setCustomerMode("menu")}
              className="px-4 py-2 bg-gray-50 rounded-xl text-[9px] font-black uppercase tracking-wider text-gray-500 cursor-pointer hover:bg-gray-100"
            >
              ← Back to Menu
            </button>
          </div>

          {activeCustomerOrder ? (
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <div className="bg-[#0B2545] text-white rounded-2xl overflow-hidden mb-5 border border-slate-900 shadow-lg">
                  <img src={GUIDE_IMAGES.tracker} alt="" className="h-28 w-full object-cover opacity-90" />
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-black uppercase text-[#C8E6C9]">Order ID: {activeCustomerOrder.id}</span>
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                        activeCustomerOrder.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                        activeCustomerOrder.status === 'preparing' ? 'bg-green-100 text-green-700' :
                        'bg-slate-200 text-slate-600'
                      }`}>
                        {activeCustomerOrder.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-black uppercase tracking-tight">Stay seated. We are moving your order.</h3>
                    <p className="text-[11px] text-slate-300 font-semibold mt-2">Delivery location: <strong className="text-white">{activeCustomerOrder.table}</strong></p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-6">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Your ticket</h3>

                  <div className="space-y-2">
                    {activeCustomerOrder.items.map(item => (
                      <div key={item.id} className="flex justify-between text-xs font-semibold">
                        <span className="text-gray-500">{item.name} <strong className="text-gray-900 font-black">x{item.quantity}</strong></span>
                        <span className="text-gray-900 font-bold">GHS {item.price * item.quantity}</span>
                      </div>
                    ))}
                    <div className="flex justify-between font-black text-sm border-t border-dashed border-slate-200 mt-4 pt-3 text-[#F9A825]">
                      <span>Grand Total</span>
                      <span>GHS {activeCustomerOrder.total}</span>
                    </div>
                  </div>
                </div>

                {/* Progress Visual Tracker */}
                <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6 px-1">Kitchen Progress</h4>
                <div className="relative pl-8 space-y-8 py-2">
                  <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-slate-100"></div>

                  <TrackerStep
                    active={true}
                    completed={true}
                    title="Order Logged"
                    desc="Chefs received your kitchen ticket."
                  />
                  <TrackerStep
                    active={activeCustomerOrder.status === "preparing" || activeCustomerOrder.status === "completed"}
                    completed={activeCustomerOrder.status === "completed"}
                    title="Active Preparation"
                    desc="Chefs are grilling and mixing ingredients fresh."
                  />
                  <TrackerStep
                    active={activeCustomerOrder.status === "completed"}
                    completed={false}
                    title="Out for Delivery"
                    desc="Service carrying hot trays to your lounger."
                  />
                </div>
              </div>

              <div className="text-center bg-[#C8E6C9]/10 border border-[#C8E6C9]/30 rounded-3xl p-5 mt-6">
                <p className="text-[10px] font-bold text-gray-600 leading-relaxed uppercase tracking-wider">
                  Your food is on the way. Sit back and enjoy.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-20">
              <h3 className="text-base font-black text-gray-800 uppercase tracking-tight">No Active Order</h3>
              <p className="text-xs text-gray-400 max-w-[200px] mt-1 leading-relaxed">
                Add some tasty bites to your order ticket to track live preparation.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Cart Sliding Drawer Overlay */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end justify-center p-0">
          <div className="bg-white rounded-t-[40px] w-full max-w-[390px] max-h-[85vh] p-6 shadow-2xl overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">Active Ticket</h2>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-50 font-black text-gray-300 cursor-pointer flex items-center justify-center hover:bg-slate-100 hover:text-gray-500"
                >
                  ×
                </button>
              </div>

              <div className="mb-5 rounded-2xl overflow-hidden border border-slate-100 bg-slate-50">
                <img src={GUIDE_IMAGES.checkout} alt="" className="h-24 w-full object-cover" />
                <div className="p-4">
                  <h3 className="text-base font-black text-gray-900 uppercase tracking-tight">Confirm the table. Tell the kitchen what matters.</h3>
                  <p className="text-[10px] text-gray-500 font-semibold leading-relaxed mt-1">
                    Pick your beach location, add prep notes, then send one clean ticket to staff.
                  </p>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-4 max-h-[30vh] overflow-y-auto pr-1">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-3 bg-slate-50/50 p-3 rounded-2xl border border-slate-100/50">
                    <img src={item.image} className="w-12 h-12 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-black text-gray-900 uppercase truncate pr-1">{item.name}</h4>
                        <span className="text-xs font-black text-[#F9A825]">GHS {getItemPrice(item) * item.quantity}</span>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-[10px] text-gray-400 font-bold">GHS {getItemPrice(item)} each</span>
                        <div className="flex items-center gap-2.5 bg-white shadow-sm border border-slate-100 rounded-full px-2 py-1">
                          <button onClick={() => handleRemoveOne(item)} className="text-xs font-black text-gray-400 hover:text-gray-600 px-1 cursor-pointer">-</button>
                          <span className="text-xs font-black text-gray-800">{item.quantity}</span>
                          <button onClick={() => handleAddToCart(item)} className="text-xs font-black text-gray-400 hover:text-gray-600 px-1 cursor-pointer">+</button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Table Selection Grid */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <label className="block text-[10px] font-black uppercase tracking-widest text-[#F9A825] mb-3">Table/Lounger Assignment</label>
                <div className="grid grid-cols-4 gap-2">
                  {["Table 1", "Table 3", "Table 4", "Cabana A", "Cabana B", "Beach Lounger 2", "Beach Lounger 4", "Pool Bed 1"].map(tbl => (
                    <button
                      key={tbl}
                      onClick={() => setTableNumber(tbl)}
                      className={`py-2 rounded-xl text-[9px] font-black tracking-wider uppercase transition-all border cursor-pointer ${tableNumber === tbl ? 'bg-[#C8E6C9] border-[#C8E6C9] text-gray-900 shadow-md scale-105' : 'bg-white border-slate-100 text-gray-400 hover:border-slate-300'}`}
                    >
                      {tbl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom notes */}
              <div className="mt-4">
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Cooking Instructions</label>
                <input
                  type="text"
                  placeholder="Sauce on side, extra lemon, etc."
                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs focus:outline-none focus:border-[#C8E6C9] font-medium"
                  value={customerOrderNotes}
                  onChange={(e) => setCustomerOrderNotes(e.target.value)}
                />
              </div>
            </div>

            {/* Total invoice & Checkout CTA */}
            <div className="mt-8 border-t border-slate-100 pt-5 space-y-3">
              <div className="flex justify-between text-xs font-semibold text-gray-400">
                <span>Subtotal</span>
                <span>GHS {invoiceTotals.subtotal}</span>
              </div>
              <div className="flex justify-between text-xs font-semibold text-gray-400">
                <span>Service Charge (10%)</span>
                <span>GHS {invoiceTotals.serviceCharge}</span>
              </div>
              <div className="flex justify-between text-xs font-semibold text-gray-400">
                <span>VAT (15%)</span>
                <span>GHS {invoiceTotals.vat}</span>
              </div>
              <div className="flex justify-between text-xs font-semibold text-gray-400">
                <span>NHIL (2.5%)</span>
                <span>GHS {invoiceTotals.nhil}</span>
              </div>
              <div className="flex justify-between font-black text-base text-gray-900 border-t border-dashed border-slate-200 pt-3">
                <span>Grand Total</span>
                <span className="text-[#F9A825]">GHS {invoiceTotals.grandTotal}</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full bg-[#F9A825] hover:bg-[#e0921b] text-white py-4 rounded-2xl font-black text-xs tracking-widest uppercase shadow-lg shadow-[#F9A825]/30 cursor-pointer active:scale-95 transition-all mt-4"
              >
                PLACE BEACH ORDER
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tropical Footer */}
      <footer className="mt-10 p-5 text-center bg-white border-t border-slate-100 rounded-t-3xl relative overflow-hidden">
        <div className="mb-4 rounded-2xl overflow-hidden border border-slate-100 text-left">
          <img src={GUIDE_IMAGES.analytics} alt="" className="h-24 w-full object-cover" />
          <div className="p-4">
            <h3 className="text-base font-black text-gray-900 uppercase tracking-tight">Owner access lives here.</h3>
            <p className="text-[10px] text-gray-500 font-semibold leading-relaxed mt-1">
              Staff can review sales, queue tickets, and tune the catalog from a phone.
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowLoginModal(true)}
          className="bg-white/80 px-6 py-2.5 rounded-2xl text-[9px] font-black text-gray-400 hover:text-gray-600 transition-colors inline-flex items-center gap-2 border border-slate-100 tracking-widest cursor-pointer shadow-sm active:scale-95"
        >
          {/* Key icon replaced with custom SVG key */}
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          STAFF DASHBOARD
        </button>
      </footer>
    </div>
  );
}

function CustomerOrderingGuide({ menuType, guideItems, onJumpToSpecials }) {
  const headline = menuType === "food"
    ? "Start with a beach plate. Add it, review it, send it."
    : "Pick a drink for the table. Add it, review it, send it.";

  return (
    <section className="mx-4 mt-5 bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-lg shadow-slate-200/50">
      <div className="grid grid-cols-[1.1fr_0.9fr] min-h-[150px]">
        <div className="p-4 flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-black uppercase tracking-widest text-[#F9A825]">Guided order</span>
            <h2 className="mt-2 text-xl font-black text-gray-900 leading-[1.05] uppercase tracking-tight">{headline}</h2>
            <p className="mt-2 text-[11px] leading-relaxed font-semibold text-gray-500">
              Use the plus button on any item. Your live order appears at the bottom when you are ready.
            </p>
          </div>
          <button
            onClick={onJumpToSpecials}
            className="mt-4 w-fit bg-[#0B2545] text-white px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest cursor-pointer active:scale-95 transition-all"
          >
            Show picks
          </button>
        </div>
        <div className="grid grid-rows-2 gap-1 bg-slate-100 p-1">
          {(guideItems.length > 0 ? guideItems : [{ image: GUIDE_IMAGES.order, name: "Featured dish" }]).slice(0, 2).map((item, index) => (
            <div key={`${item.name}-${index}`} className="relative overflow-hidden rounded-xl">
              <img src={item.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-black/55 px-2 py-1.5">
                <p className="text-[8px] font-black uppercase tracking-wider text-white truncate">{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-slate-100 text-center">
        {[
          ["1", "Add item"],
          ["2", "Choose table"],
          ["3", "Track ticket"],
        ].map(([step, label]) => (
          <div key={step} className="p-3 border-r last:border-r-0 border-slate-100">
            <strong className="block text-sm font-black text-[#F9A825]">{step}</strong>
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-wider">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function RealtimePill({ status }) {
  const label = {
    live: "Realtime live",
    connecting: "Realtime connecting",
    reconnecting: "Realtime reconnecting",
    local: "Local mode",
  }[status] || "Local mode";

  const className = status === "live"
    ? "bg-green-100 text-green-700 border-green-200"
    : status === "local"
      ? "bg-slate-100 text-slate-500 border-slate-200"
      : "bg-amber-100 text-amber-700 border-amber-200";

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[8px] font-black uppercase tracking-widest ${className}`}>
      {label}
    </span>
  );
}

function AdminGuidePanel({ image, eyebrow, title, body, action }) {
  return (
    <section className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-md">
      <div className="grid grid-cols-[96px_1fr] sm:grid-cols-[150px_1fr]">
        <img src={image} alt="" className="h-full min-h-[132px] w-full object-cover" />
        <div className="p-4 flex flex-col justify-center">
          <span className="text-[9px] font-black uppercase tracking-widest text-[#F9A825]">{eyebrow}</span>
          <h2 className="mt-1 text-lg sm:text-xl font-black text-gray-900 uppercase tracking-tight leading-tight">{title}</h2>
          <p className="mt-2 text-[11px] sm:text-xs font-semibold text-gray-500 leading-relaxed">{body}</p>
          <p className="mt-3 text-[10px] font-black text-[#0B2545] uppercase tracking-wider">{action}</p>
        </div>
      </div>
    </section>
  );
}

// Menu Card Subcomponent
function MenuCard({ item, price, originalPrice, isDiscounted, quantity, onAdd, onRemove }) {
  return (
    <div className={`group bg-white rounded-[28px] overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col transition-all relative ${!item.available ? 'opacity-40 grayscale pointer-events-none' : ''}`}>
      
      {/* Visual Header */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/20"></div>

        {item.isSpecial && (
          <div className="absolute top-4 right-4 bg-[#F9A825] text-white px-3.5 py-1 rounded-full text-[8px] font-black uppercase tracking-widest shadow-lg shadow-[#F9A825]/30">
            Chef Special
          </div>
        )}

        {!item.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[1px]">
            <div className="bg-white/95 px-5 py-2 rounded-xl transform -rotate-3 shadow-md">
              <span className="text-xs font-black text-gray-400 uppercase tracking-wider">Sold Out</span>
            </div>
          </div>
        )}

        {/* Pricing Badge with Discount support */}
        <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur px-4 py-1.5 rounded-xl shadow-lg flex flex-col items-end">
          {isDiscounted && (
            <span className="text-[8px] font-black text-red-500 line-through opacity-70 mb-0.5">GHS {originalPrice}</span>
          )}
          <div>
            <span className="text-[9px] font-black text-gray-400 mr-0.5">GHS</span>
            <span className="text-base font-black text-[#F9A825]">{price}</span>
          </div>
        </div>
      </div>

      {/* Item info & tactile action buttons */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-black text-gray-900 group-hover:text-[#F9A825] transition-colors mb-1.5 uppercase tracking-tight">{item.name}</h3>
          <p className="text-gray-400 text-[11px] leading-relaxed italic mb-4 opacity-90">{item.description}</p>
        </div>

        {/* Add/Quantity selector button block */}
        <div className="border-t border-slate-50 pt-4 flex justify-between items-center">
          <span className="text-[9px] font-black text-[#C8E6C9] tracking-widest uppercase">Palms Delicacy</span>
          {quantity > 0 ? (
            <div className="flex items-center gap-3 bg-[#C8E6C9]/20 rounded-full px-3 py-1.5 shadow-inner border border-[#C8E6C9]/35">
              <button onClick={onRemove} className="text-xs font-black text-gray-600 hover:text-gray-900 w-4 h-4 flex items-center justify-center cursor-pointer">-</button>
              <span className="text-xs font-black text-gray-900">{quantity}</span>
              <button onClick={onAdd} className="text-xs font-black text-gray-600 hover:text-gray-900 w-4 h-4 flex items-center justify-center cursor-pointer">+</button>
            </div>
          ) : (
            <button
              onClick={onAdd}
              className="bg-[#C8E6C9] hover:bg-[#b0dfb2] text-gray-800 px-5 py-2 rounded-full text-[9px] font-black tracking-widest uppercase transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              + ADD TO ORDER
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Subcomponent: Live tracker step
function TrackerStep({ active, completed, title, desc }) {
  return (
    <div className="relative pl-4">
      <div className={`absolute -left-9 top-0.5 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all ${
        completed ? 'bg-[#C8E6C9] border-[#C8E6C9] text-gray-800' :
        active ? 'bg-white border-[#F9A825] text-[#F9A825] shadow-lg shadow-[#F9A825]/30' :
        'bg-white border-slate-200 text-slate-300'
      }`}>
        <span className="text-[10px] font-black">{completed ? "✓" : "•"}</span>
      </div>
      <div>
        <h4 className={`text-xs font-black uppercase tracking-tight ${active ? 'text-gray-900' : 'text-gray-400'}`}>{title}</h4>
        <p className="text-[10px] text-gray-400 leading-normal mt-0.5">{desc}</p>
      </div>
    </div>
  );
}

// --- STAFF / ADMIN VIEW COMPONENT ---
function AdminView({
  items,
  setItems,
  setView,
  setIsAdminLoggedIn,
  adminTab,
  setAdminTab,
  orders,
  setOrders,
  orderHistory,
  setOrderHistory,
  intelligence,
  triggerToast,
  playChime,
  activeCustomerOrder,
  setActiveCustomerOrder,
  editingItem,
  setEditingItem,
  isFormOpen,
  setIsFormOpen,
  handleInjectTestOrder,
  autoSimulatorEnabled,
  setAutoSimulatorEnabled,
  realtimeStatus,
}) {
  
  const [selectedChartDay, setSelectedChartDay] = useState(null);
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogStatusFilter, setCatalogStatusFilter] = useState("all");
  const [catalogCategoryFilter, setCatalogCategoryFilter] = useState("All");

  // Stats
  const activeOrdersCount = orders.filter(o => o.status !== "completed").length;
  const catalogCategories = useMemo(() => ["All", ...new Set(items.map(item => item.category))], [items]);
  const catalogStats = useMemo(() => ({
    visible: items.filter(item => item.available).length,
    hidden: items.filter(item => !item.available).length,
    specials: items.filter(item => item.isSpecial).length,
  }), [items]);
  const filteredCatalogItems = useMemo(() => {
    const search = catalogSearch.trim().toLowerCase();

    return items.filter(item => {
      const matchesSearch = !search || `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(search);
      const matchesCategory = catalogCategoryFilter === "All" || item.category === catalogCategoryFilter;
      const matchesStatus =
        catalogStatusFilter === "all" ||
        (catalogStatusFilter === "visible" && item.available) ||
        (catalogStatusFilter === "hidden" && !item.available) ||
        (catalogStatusFilter === "specials" && item.isSpecial);

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [items, catalogSearch, catalogCategoryFilter, catalogStatusFilter]);
  const groupedCatalogItems = useMemo(() => {
    return filteredCatalogItems.reduce((groups, item) => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
      return groups;
    }, {});
  }, [filteredCatalogItems]);

  const handleUpdateStatus = (id, newStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === id) {
        const updated = { ...o, status: newStatus };
        
        // If customer active order matches, sync it in real time
        if (activeCustomerOrder && activeCustomerOrder.id === id) {
          setActiveCustomerOrder(updated);
        }
        
        // If order served, trigger completion chime and log in histories
        if (newStatus === "completed") {
          playChime("served");
          setOrderHistory(h => [{ ...updated, timestamp: new Date() }, ...h]);
          triggerToast(`Served order ${id} completed`, "success");
        } else {
          playChime("success");
        }
        return updated;
      }
      return o;
    }));
  };

  const handleCancelOrder = (id) => {
    if (window.confirm(`Are you sure you want to cancel order ${id}?`)) {
      setOrders(prev => prev.filter(o => o.id !== id));
      if (activeCustomerOrder && activeCustomerOrder.id === id) {
        setActiveCustomerOrder(null);
      }
      playChime("alert");
      triggerToast(`Order ${id} cancelled`, "alert");
    }
  };

  // CRUD Toggles
  const handleToggleStatus = (id, field) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, [field]: !i[field] } : i));
    playChime("success");
  };

  const handleDeleteItem = (id) => {
    if (window.confirm("Remove item entirely from catalog?")) {
      setItems(prev => prev.filter(i => i.id !== id));
      playChime("alert");
    }
  };

  // SVGs Charting Logic
  // Generate daily revenue datasets for last 7 days dynamically
  const chartData = useMemo(() => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const now = new Date();
    const list = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(now.getDate() - i);
      const dayName = days[d.getDay()];

      const allCompleted = [...orderHistory, ...orders.filter(o => o.status === "completed")];
      const dailyCompleted = allCompleted.filter(o => new Date(o.timestamp).toDateString() === d.toDateString());
      const dailyRevenue = dailyCompleted.reduce((sum, o) => sum + o.total, 0);

      list.push({
        dayName,
        revenue: dailyRevenue,
        ordersCount: dailyCompleted.length,
        dateString: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      });
    }
    return list;
  }, [orderHistory, orders]);

  // SVG dimensions & drawing coordinates mapping
  const chartWidth = 500;
  const chartHeight = 220;
  const maxVal = Math.max(...chartData.map(d => d.revenue), 1000) * 1.1;

  const points = useMemo(() => {
    const xStep = chartWidth / (chartData.length - 1);
    return chartData.map((d, index) => {
      const x = index * xStep;
      const y = chartHeight - 35 - (d.revenue / maxVal) * (chartHeight - 70);
      return { x, y, ...d };
    });
  }, [chartData, maxVal]);

  const splineD = useMemo(() => {
    if (points.length === 0) return "";
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const prev = points[i - 1];
      const p = points[i];
      const cp1x = prev.x + (p.x - prev.x) / 2;
      const cp1y = prev.y;
      const cp2x = p.x - (p.x - prev.x) / 2;
      const cp2y = p.y;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p.x} ${p.y}`;
    }
    return d;
  }, [points]);

  const fillD = useMemo(() => {
    if (points.length === 0) return "";
    return `${splineD} L ${points[points.length - 1].x} ${chartHeight - 30} L 0 ${chartHeight - 30} Z`;
  }, [points, splineD]);

  const maxTopSellerQty = Math.max(...intelligence.topSellers.map(item => item.quantity), 1);

  return (
    <div className="w-full max-w-none lg:max-w-7xl mx-auto min-h-screen bg-slate-50 flex flex-col pb-12 transition-all duration-300">
      
      {/* Header and top tab control panel */}
      <header className="bg-white p-4 sm:p-6 pb-4 border-b border-slate-100 shadow-sm sticky top-0 z-30">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 uppercase tracking-tight">The Palms Analytics</h2>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-wider">Business Management Dashboard</p>
              <RealtimePill status={realtimeStatus} />
            </div>
          </div>
          
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
            {/* Direct manual injector */}
            <button
              onClick={handleInjectTestOrder}
              className="px-3 py-2.5 bg-[#C8E6C9] hover:bg-[#b0dfb2] text-gray-900 rounded-xl text-[9px] font-black tracking-widest uppercase transition-all cursor-pointer shadow-sm"
            >
              Inject Mock Order
            </button>

            <button
              onClick={() => {
                setAutoSimulatorEnabled(prev => !prev);
                triggerToast(autoSimulatorEnabled ? "Auto order simulator paused" : "Auto order simulator running every 30 seconds", "info");
              }}
              className={`px-3 py-2.5 rounded-xl text-[9px] font-black tracking-widest uppercase transition-all cursor-pointer shadow-sm border ${
                autoSimulatorEnabled
                  ? 'bg-[#0B2545] text-white border-[#0B2545]'
                  : 'bg-white text-gray-500 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Simulator {autoSimulatorEnabled ? "On" : "Off"}
            </button>

            {/* Logout button */}
            <button
              onClick={() => { setIsAdminLoggedIn(false); setView("customer"); playChime("alert"); }}
              className="px-3 py-2.5 bg-red-50 text-red-500 rounded-xl text-[9px] font-black tracking-widest uppercase cursor-pointer hover:bg-red-100 active:scale-95 transition-all shadow-sm"
            >
              Exit Cockpit
            </button>
          </div>
        </div>

        {/* Tab switch navigation */}
        <div className="bg-slate-50 p-1.5 rounded-2xl border border-slate-100 grid grid-cols-3 gap-1">
          <button
            onClick={() => setAdminTab("analytics")}
            className={`py-3 rounded-xl font-black text-[9px] sm:text-[10px] tracking-wider uppercase transition-all cursor-pointer ${adminTab === 'analytics' ? 'bg-white text-gray-900 shadow-md scale-102 border border-slate-200/50' : 'bg-transparent text-gray-400'}`}
          >
            Analytics
          </button>
          <button
            onClick={() => setAdminTab("orders")}
            className={`py-3 rounded-xl font-black text-[9px] sm:text-[10px] tracking-wider uppercase transition-all cursor-pointer relative ${adminTab === 'orders' ? 'bg-white text-gray-900 shadow-md scale-102 border border-slate-200/50' : 'bg-transparent text-gray-400'}`}
          >
            Orders ({activeOrdersCount})
            {activeOrdersCount > 0 && (
              <span className="absolute -top-1 right-2 bg-red-500 text-white text-[8px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-black">
                {activeOrdersCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setAdminTab("menu")}
            className={`py-3 rounded-xl font-black text-[9px] sm:text-[10px] tracking-wider uppercase transition-all cursor-pointer ${adminTab === 'menu' ? 'bg-white text-gray-900 shadow-md scale-102 border border-slate-200/50' : 'bg-transparent text-gray-400'}`}
          >
            Catalog
          </button>
        </div>
      </header>

      {/* Main Responsive Grid Layout */}
      <div className="p-4 sm:p-6">
        {adminTab === "analytics" && (
          <div className="space-y-5">
            <AdminGuidePanel
              image={GUIDE_IMAGES.analytics}
              eyebrow="Owner snapshot"
              title="Check the money first. Then act on the signal."
              body="Revenue, ticket count, category mix, and the recommendation engine show what is happening today without opening a laptop."
              action="Use the gold actions when a recommendation should change prices, promos, or prep."
            />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            
            {/* Column 1 & 2: Charts and Main statistics */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Metric Highlights */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard label="Total Sales" value={`GHS ${intelligence.totalRevenue}`} trend="+14.2%" trendUp={true} iconPath="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                <KPICard label="Completed Tickets" value={intelligence.completedOrdersCount} trend="+8.5%" trendUp={true} iconPath="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                <KPICard label="Average Ticket (AOV)" value={`GHS ${intelligence.aov}`} trend="-2.4%" trendUp={false} iconPath="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
                <KPICard label="NFC Conversion" value="28.4%" trend="+4.1%" trendUp={true} iconPath="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777" />
              </div>

              {/* Bespoke Interactive Area Chart */}
              <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-lg shadow-slate-100/50">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-base font-black text-gray-900 uppercase tracking-tight">Revenue Timeline</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Past 7 Days Transactions</p>
                  </div>
                  <div className="text-[9px] bg-slate-50 border border-slate-100 rounded-full px-4 py-1.5 font-bold text-gray-500 uppercase tracking-widest">
                    Live Data
                  </div>
                </div>

                <div className="w-full overflow-x-auto no-scrollbar">
                  <div className="min-w-[500px] h-[230px] relative">
                    <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-full overflow-visible">
                      {/* Gridlines */}
                      <line x1="0" y1={chartHeight - 30} x2={chartWidth} y2={chartHeight - 30} stroke="#E2E8F0" strokeWidth="1" />
                      <line x1="0" y1={chartHeight - 75} x2={chartWidth} y2={chartHeight - 75} stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                      <line x1="0" y1={chartHeight - 120} x2={chartWidth} y2={chartHeight - 120} stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />
                      <line x1="0" y1={chartHeight - 165} x2={chartWidth} y2={chartHeight - 165} stroke="#F1F5F9" strokeWidth="1" strokeDasharray="3 3" />

                      {/* Area Fill */}
                      <path d={fillD} fill="#F9A825" fillOpacity="0.12" />

                      {/* Spline Path */}
                      <path d={splineD} fill="none" stroke="#F9A825" strokeWidth="3" strokeLinecap="round" />

                      {/* Hot Dots */}
                      {points.map((p, i) => (
                        <g key={i} className="group/dot cursor-pointer" onMouseEnter={() => setSelectedChartDay(p)} onMouseLeave={() => setSelectedChartDay(null)}>
                          <circle cx={p.x} cy={p.y} r="6" fill="#FFFFFF" stroke="#F9A825" strokeWidth="3" className="transition-all duration-300 hover:r-8 hover:fill-[#F9A825]" />
                          <circle cx={p.x} cy={p.y} r="12" fill="#F9A825" fillOpacity="0.0" className="hover:fill-opacity-10 transition-all duration-300" />
                        </g>
                      ))}

                      {/* X Labels */}
                      {points.map((p, i) => (
                        <text key={i} x={p.x} y={chartHeight - 10} textAnchor="middle" fill="#94A3B8" className="text-[10px] font-black uppercase tracking-wider">{p.dayName}</text>
                      ))}
                    </svg>

                    {/* Chart floating tooltip */}
                    {selectedChartDay && (
                      <div className="absolute bg-gray-900/95 backdrop-blur-sm text-white px-4 py-3 rounded-2xl shadow-xl flex flex-col gap-0.5 border border-slate-800 z-40 animate-in fade-in zoom-in-95 duration-200" style={{ left: `${Math.min(chartWidth - 140, points[points.findIndex(p => p.dayName === selectedChartDay.dayName)].x)}px`, top: `${Math.max(10, points[points.findIndex(p => p.dayName === selectedChartDay.dayName)].y - 75)}px` }}>
                        <span className="text-[9px] font-black uppercase tracking-widest text-[#C8E6C9]">{selectedChartDay.dateString}</span>
                        <strong className="text-xs font-black text-white">GHS {selectedChartDay.revenue}</strong>
                        <span className="text-[9px] font-bold text-gray-400">{selectedChartDay.ordersCount} Completed Tickets</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Categories segment sales */}
              <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-lg shadow-slate-100/50">
                <h3 className="text-base font-black text-gray-900 uppercase tracking-tight mb-4">Category Revenue Capture</h3>
                <div className="space-y-3">
                  {Object.values(intelligence.categorySales).sort((a, b) => b.revenue - a.revenue).map((cat, i) => {
                    const percentage = Math.round((cat.revenue / intelligence.totalRevenue) * 100);
                    return (
                      <div key={i} className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-xs font-bold">
                          <span className="text-gray-700 uppercase tracking-wide">{cat.category}</span>
                          <span className="text-gray-900 font-black">{percentage}% <strong className="text-gray-400 font-medium">({cat.revenue} GHS)</strong></span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={`h-full rounded-full transition-all duration-700 ${i === 0 ? 'bg-[#F9A825]' : i === 1 ? 'bg-[#C8E6C9]' : 'bg-slate-500'}`} style={{ width: `${percentage}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Column 3: AI Intelligence Engine Recommendations & Best sellers */}
            <div className="space-y-6">
              
              {/* AI Cockpit Engine */}
              <div className="bg-[#0B2545] text-white p-4 sm:p-6 rounded-2xl shadow-xl border border-slate-900 relative overflow-hidden">
                <div className="flex items-center gap-2 mb-4">
                  <div>
                    <h3 className="text-base font-black uppercase tracking-tight text-[#C8E6C9]">Palms Business Intelligence</h3>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Dynamic recommendations based on active sales logs</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {intelligence.recommendations.map(rec => (
                    <div key={rec.id} className="bg-slate-900/55 p-3.5 rounded-xl border border-slate-800/40 flex flex-col gap-3 relative">
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="text-xs font-black uppercase text-white tracking-wide">{rec.title}</h4>
                        <span className={`px-2.5 py-0.5 rounded-full text-[7px] font-black uppercase tracking-wider shrink-0 ${rec.status === 'active' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-[#F9A825]/10 text-[#F9A825] border border-[#F9A825]/30'}`}>
                          {rec.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-300 leading-relaxed font-semibold opacity-95">{rec.description}</p>
                      
                      <div className="flex justify-between items-center border-t border-slate-800/40 pt-3 mt-1">
                        <span className="text-[8px] font-black uppercase text-[#C8E6C9] tracking-widest">Impact: {rec.impact}</span>
                        <button
                          onClick={rec.onExecute}
                          className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest cursor-pointer transition-all active:scale-95 ${
                            rec.status === 'active' 
                              ? 'bg-green-500 text-white shadow-md' 
                              : 'bg-[#F9A825] hover:bg-[#e0921b] text-white shadow-lg shadow-[#F9A825]/20'
                          }`}
                        >
                          {rec.actionText}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best selling Items details */}
              <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-100 shadow-lg shadow-slate-100/50">
                <h3 className="text-base font-black text-gray-900 uppercase tracking-tight mb-4">Trending Items</h3>
                <div className="space-y-3">
                  {intelligence.topSellers.map((item, i) => (
                    <div key={i} className="bg-slate-50/50 p-3.5 rounded-2xl border border-slate-100/30">
                      <div className="flex gap-3 items-center">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover shrink-0 border border-white shadow-sm" />
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between gap-3 items-start">
                            <div className="min-w-0">
                              <h4 className="text-xs font-black text-gray-800 uppercase tracking-wide truncate">{item.name}</h4>
                              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{item.category}</span>
                            </div>
                            <div className="text-right shrink-0">
                              <strong className="text-xs font-black text-gray-900 block">{item.quantity} sold</strong>
                              <span className="text-[9px] font-black text-[#F9A825] uppercase tracking-widest">GHS {item.revenue}</span>
                            </div>
                          </div>
                          <div className="mt-3 h-2.5 bg-white rounded-full overflow-hidden border border-slate-100">
                            <div
                              className="h-full rounded-full bg-[#0B2545] transition-all duration-700"
                              style={{ width: `${Math.max(8, Math.round((item.quantity / maxTopSellerQty) * 100))}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
          </div>
        )}

        {/* Live Active Kanban orders tab */}
        {adminTab === "orders" && (
          <div className="space-y-5">
            <AdminGuidePanel
              image={GUIDE_IMAGES.orders}
              eyebrow="Kitchen command"
              title="Move tickets across the beach service line."
              body="New orders land in the first column. Start prep when the kitchen accepts it, then mark served when the runner delivers."
              action="Every served ticket becomes completed sales revenue immediately."
            />
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-base font-black text-gray-900 uppercase tracking-tight">Active Beach Orders Feed</h3>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Kitchen & Lounger Coordination Queue</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Pending Queue Column */}
              <div className="bg-slate-100/60 p-4 rounded-2xl border border-slate-200/50 space-y-3 min-h-[50vh]">
                <h4 className="text-xs font-black uppercase text-amber-600 tracking-wider px-2 flex items-center justify-between">
                  <span>NEW ORDERS</span>
                  <span className="bg-amber-100 text-amber-700 px-2.5 py-0.5 rounded-full text-[9px]">{orders.filter(o => o.status === "pending").length}</span>
                </h4>
                
                <div className="space-y-3">
                  {orders.filter(o => o.status === "pending").map(order => (
                    <div key={order.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-md flex flex-col gap-3 animate-in slide-in-from-bottom-2 duration-300">
                      <div className="flex justify-between items-start">
                        <div>
                          <strong className="text-xs font-black text-gray-900 block uppercase tracking-tight">{order.table}</strong>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">ID: {order.id}</span>
                        </div>
                        <span className="text-[9px] font-black text-[#F9A825] bg-amber-50 px-3 py-1 rounded-xl">GHS {order.total}</span>
                      </div>
                      
                      <div className="space-y-1 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="text-xs font-semibold text-gray-500 flex justify-between">
                            <span>{item.name}</span>
                            <strong className="text-gray-900 font-black">x{item.quantity}</strong>
                          </div>
                        ))}
                      </div>

                      {order.notes && (
                        <p className="text-[9px] italic text-[#F9A825] font-semibold bg-amber-50/30 p-2.5 border border-[#F9A825]/20 rounded-xl">Note: "{order.notes}"</p>
                      )}

                      <div className="flex gap-2.5 border-t border-slate-50 pt-3">
                        <button
                          onClick={() => handleUpdateStatus(order.id, "preparing")}
                          className="flex-1 bg-[#C8E6C9] hover:bg-[#b0dfb2] text-gray-800 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest cursor-pointer shadow-sm active:scale-95 transition-all text-center"
                        >
                          Start Prep
                        </button>
                        <button
                          onClick={() => handleCancelOrder(order.id)}
                          className="px-3 bg-red-50 text-red-500 rounded-xl text-xs font-black cursor-pointer hover:bg-red-100"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {orders.filter(o => o.status === "pending").length === 0 && (
                    <div className="text-center py-12 text-slate-400/80 font-bold text-[10px] uppercase tracking-widest">
                      Queue is empty
                    </div>
                  )}
                </div>
              </div>

              {/* Preparing Queue Column */}
              <div className="bg-slate-100/60 p-4 rounded-2xl border border-slate-200/50 space-y-3 min-h-[50vh]">
                <h4 className="text-xs font-black uppercase text-green-700 tracking-wider px-2 flex items-center justify-between">
                  <span>IN PREPARATION</span>
                  <span className="bg-green-100 text-green-800 px-2.5 py-0.5 rounded-full text-[9px]">{orders.filter(o => o.status === "preparing").length}</span>
                </h4>
                
                <div className="space-y-3">
                  {orders.filter(o => o.status === "preparing").map(order => (
                    <div key={order.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-md flex flex-col gap-3 animate-in slide-in-from-bottom-2 duration-300">
                      <div className="flex justify-between items-start">
                        <div>
                          <strong className="text-xs font-black text-gray-900 block uppercase tracking-tight">{order.table}</strong>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">ID: {order.id}</span>
                        </div>
                        <span className="text-[9px] font-black text-[#F9A825] bg-amber-50 px-3 py-1 rounded-xl">GHS {order.total}</span>
                      </div>
                      
                      <div className="space-y-1 bg-slate-50/50 p-3 rounded-xl border border-slate-100">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="text-xs font-semibold text-gray-500 flex justify-between">
                            <span>{item.name}</span>
                            <strong className="text-gray-900 font-black">x{item.quantity}</strong>
                          </div>
                        ))}
                      </div>

                      {order.notes && (
                        <p className="text-[9px] italic text-[#F9A825] font-semibold bg-amber-50/30 p-2.5 border border-[#F9A825]/20 rounded-xl">Note: "{order.notes}"</p>
                      )}

                      <div className="flex gap-2.5 border-t border-slate-50 pt-3">
                        <button
                          onClick={() => handleUpdateStatus(order.id, "completed")}
                          className="flex-1 bg-[#F9A825] hover:bg-[#e0921b] text-white py-3 rounded-xl text-[9px] font-black uppercase tracking-widest cursor-pointer shadow-md active:scale-95 transition-all text-center"
                        >
                          Mark Served
                        </button>
                        <button
                          onClick={() => handleCancelOrder(order.id)}
                          className="px-3 bg-red-50 text-red-500 rounded-xl text-xs font-black cursor-pointer hover:bg-red-100"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {orders.filter(o => o.status === "preparing").length === 0 && (
                    <div className="text-center py-12 text-slate-400/80 font-bold text-[10px] uppercase tracking-widest">
                      Kitchen station clear
                    </div>
                  )}
                </div>
              </div>

              {/* History Column (Delivered) */}
              <div className="bg-slate-100/60 p-4 rounded-2xl border border-slate-200/50 space-y-3 min-h-[50vh]">
                <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider px-2">
                  DELIVERED RECENTLY
                </h4>
                
                <div className="space-y-3 opacity-90">
                  {[...orderHistory].slice(0, 4).map((order, idx) => (
                    <div key={idx} className="bg-white/80 p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col gap-2.5">
                      <div className="flex justify-between items-center text-[10px]">
                        <strong className="text-gray-900 uppercase font-black">{order.table}</strong>
                        <span className="text-gray-400 font-bold">{new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wide truncate max-w-[200px]">
                        {order.items.map(i => `${i.name} x${i.quantity}`).join(", ")}
                      </p>
                      <div className="flex justify-between items-center border-t border-slate-100/50 pt-2 text-[9px] font-black text-gray-400">
                        <span>Revenue Complete</span>
                        <span className="text-[#F9A825] font-black">GHS {order.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Existing Catalog CRUD management dashboard tab */}
        {adminTab === "menu" && (
          <div className="space-y-5">
            <AdminGuidePanel
              image={GUIDE_IMAGES.catalog}
              eyebrow="Menu control"
              title="Manage what customers can order, without thinking like an admin."
              body="Search for a dish, choose whether it is shown or hidden, and mark the items you want guests to notice first."
              action="Use Hide when an item is unavailable. Delete is tucked away for rare cleanup."
            />
            <CatalogManager
              items={items}
              stats={catalogStats}
              search={catalogSearch}
              setSearch={setCatalogSearch}
              statusFilter={catalogStatusFilter}
              setStatusFilter={setCatalogStatusFilter}
              categoryFilter={catalogCategoryFilter}
              setCategoryFilter={setCatalogCategoryFilter}
              categories={catalogCategories}
              groupedItems={groupedCatalogItems}
              filteredCount={filteredCatalogItems.length}
              onAdd={() => { setEditingItem(null); setIsFormOpen(true); }}
              onToggle={handleToggleStatus}
              onEdit={(item) => { setEditingItem(item); setIsFormOpen(true); }}
              onDelete={handleDeleteItem}
            />
          </div>
        )}
      </div>

      {/* CRUD Overlay Form modal */}
      {isFormOpen && (
        <ItemForm
          onClose={() => setIsFormOpen(false)}
          onSubmit={(newItem) => {
            if (editingItem) {
              setItems(prev => prev.map(i => i.id === editingItem.id ? { ...newItem, id: editingItem.id } : i));
              triggerToast("Item configurations successfully updated", "success");
            } else {
              setItems(prev => [{ ...newItem, id: Date.now() }, ...prev]);
              triggerToast("New catalog item launched successfully", "success");
            }
            setIsFormOpen(false);
          }}
          initialData={editingItem}
          categories={[...new Set(items.map(i => i.category))]}
        />
      )}
    </div>
  );
}

function CatalogManager({
  stats,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  categories,
  groupedItems,
  filteredCount,
  onAdd,
  onToggle,
  onEdit,
  onDelete,
}) {
  const filterOptions = [
    { id: "all", label: "All Items", count: filteredCount },
    { id: "visible", label: "Shown", count: stats.visible },
    { id: "hidden", label: "Hidden", count: stats.hidden },
    { id: "specials", label: "Specials", count: stats.specials },
  ];

  return (
    <section className="space-y-4">
      <div className="bg-white border border-slate-100 rounded-2xl shadow-md p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">Menu Catalog</h3>
            <p className="text-[11px] text-gray-500 font-semibold mt-1">
              Start by searching. Then use clear show, hide, feature, or edit actions.
            </p>
          </div>
          <button
            onClick={onAdd}
            className="bg-[#F9A825] hover:bg-[#e0921b] text-white px-5 py-3 rounded-xl text-[10px] font-black tracking-widest uppercase cursor-pointer shadow-lg active:scale-95 transition-all shrink-0"
          >
            Add Menu Item
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <CatalogStat label="Shown to guests" value={stats.visible} tone="green" />
          <CatalogStat label="Hidden today" value={stats.hidden} tone="slate" />
          <CatalogStat label="Featured" value={stats.specials} tone="gold" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-3 mt-4">
          <label className="block">
            <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Find item</span>
            <input
              type="search"
              placeholder="Search by dish, drink, or category"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-gray-800 outline-none focus:border-[#F9A825] focus:bg-white"
            />
          </label>
          <label className="block">
            <span className="text-[9px] font-black uppercase tracking-widest text-gray-400">Category</span>
            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-gray-700 outline-none focus:border-[#F9A825] focus:bg-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
          {filterOptions.map(option => (
            <button
              key={option.id}
              onClick={() => setStatusFilter(option.id)}
              className={`rounded-xl border px-3 py-3 text-left cursor-pointer transition-all ${
                statusFilter === option.id
                  ? "bg-[#0B2545] border-[#0B2545] text-white shadow-md"
                  : "bg-white border-slate-100 text-gray-500 hover:border-slate-300"
              }`}
            >
              <span className="block text-[9px] font-black uppercase tracking-widest">{option.label}</span>
              <strong className="text-lg font-black">{option.count}</strong>
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-xl bg-[#C8E6C9]/25 border border-[#C8E6C9] p-3">
          <p className="text-[11px] font-bold text-gray-700 leading-relaxed">
            Owner guide: <strong>Shown</strong> means customers can order it. <strong>Hide</strong> keeps it off the customer menu without deleting it. <strong>Feature</strong> marks it as a chef special.
          </p>
        </div>
      </div>

      {Object.keys(groupedItems).length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-8 text-center shadow-sm">
          <h4 className="text-base font-black uppercase tracking-tight text-gray-900">No matching menu items</h4>
          <p className="text-xs text-gray-500 font-semibold mt-2">Clear the search or switch filters to see more items.</p>
        </div>
      ) : (
        Object.entries(groupedItems).map(([category, categoryItems]) => (
          <div key={category} className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-100">
              <div>
                <h4 className="text-sm font-black uppercase tracking-tight text-gray-900">{category}</h4>
                <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">{categoryItems.length} items in this section</p>
              </div>
            </div>
            <div className="divide-y divide-slate-100">
              {categoryItems.map(item => (
                <CatalogItemRow
                  key={item.id}
                  item={item}
                  onToggle={onToggle}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>
        ))
      )}
    </section>
  );
}

function CatalogStat({ label, value, tone }) {
  const toneClass = {
    green: "bg-green-50 text-green-700 border-green-100",
    slate: "bg-slate-50 text-slate-600 border-slate-100",
    gold: "bg-amber-50 text-amber-700 border-amber-100",
  }[tone];

  return (
    <div className={`rounded-xl border p-3 ${toneClass}`}>
      <span className="block text-[8px] sm:text-[9px] font-black uppercase tracking-wider leading-tight">{label}</span>
      <strong className="block text-lg font-black mt-1">{value}</strong>
    </div>
  );
}

function CatalogItemRow({ item, onToggle, onEdit, onDelete }) {
  return (
    <article className={`p-4 ${item.available ? "bg-white" : "bg-slate-50/80"}`}>
      <div className="grid grid-cols-[64px_1fr] lg:grid-cols-[72px_1fr_auto] gap-3 lg:gap-4 items-center">
        <img
          src={item.image}
          alt={item.name}
          onError={(event) => { event.currentTarget.src = IMG.generic; }}
          className={`w-16 h-16 lg:w-18 lg:h-18 rounded-xl object-cover bg-slate-100 ${item.available ? "" : "opacity-55 grayscale"}`}
        />

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h5 className="text-sm font-black text-gray-900 uppercase tracking-tight">{item.name}</h5>
            <span className="text-xs font-black text-[#F9A825]">GHS {item.price}</span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mt-1">
            {item.menuType} menu
          </p>
          <div className="flex flex-wrap gap-2 mt-2">
            <StatusPill active={item.available} activeLabel="Customers can order" inactiveLabel="Hidden from customers" />
            {item.isSpecial && <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 text-[9px] font-black uppercase tracking-wider">Featured special</span>}
          </div>
        </div>

        <div className="col-span-2 lg:col-span-1 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-[132px_132px_96px_84px] gap-2">
          <button
            onClick={() => onToggle(item.id, "available")}
            className={`rounded-xl px-3 py-3 text-[9px] font-black uppercase tracking-wider cursor-pointer transition-all ${
              item.available
                ? "bg-green-100 text-green-800 hover:bg-green-200"
                : "bg-[#0B2545] text-white hover:bg-[#16395f]"
            }`}
          >
            {item.available ? "Hide item" : "Show item"}
          </button>
          <button
            onClick={() => onToggle(item.id, "isSpecial")}
            className={`rounded-xl px-3 py-3 text-[9px] font-black uppercase tracking-wider cursor-pointer transition-all ${
              item.isSpecial
                ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {item.isSpecial ? "Unfeature" : "Feature"}
          </button>
          <button
            onClick={() => onEdit(item)}
            className="rounded-xl px-3 py-3 bg-slate-100 text-slate-700 hover:bg-slate-200 text-[9px] font-black uppercase tracking-wider cursor-pointer transition-all"
          >
            Edit
          </button>
          <details className="relative">
            <summary className="list-none rounded-xl px-3 py-3 bg-white border border-slate-200 text-slate-500 hover:bg-slate-50 text-[9px] font-black uppercase tracking-wider cursor-pointer text-center">
              More
            </summary>
            <div className="absolute right-0 top-12 z-20 w-56 rounded-xl border border-red-100 bg-white p-3 shadow-xl">
              <p className="text-[10px] font-semibold text-gray-500 leading-relaxed mb-3">
                Delete removes this item completely. Hide is safer for sold-out items.
              </p>
              <button
                onClick={() => onDelete(item.id)}
                className="w-full rounded-lg bg-red-50 px-3 py-2.5 text-[9px] font-black uppercase tracking-wider text-red-600 hover:bg-red-100 cursor-pointer"
              >
                Delete item
              </button>
            </div>
          </details>
        </div>
      </div>
    </article>
  );
}

function StatusPill({ active, activeLabel, inactiveLabel }) {
  return (
    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${active ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-600"}`}>
      {active ? activeLabel : inactiveLabel}
    </span>
  );
}

// KPI Metric Cards subcomponent with SVG icons replacing emojis
function KPICard({ label, value, trend, trendUp, iconPath }) {
  return (
    <div className="bg-white p-5 rounded-[24px] border border-slate-100 shadow-md flex items-center justify-between">
      <div>
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">{label}</span>
        <strong className="text-xl font-black text-gray-900">{value}</strong>
        <span className={`text-[9px] font-black uppercase tracking-wider block mt-1.5 ${trendUp ? 'text-green-600' : 'text-red-500'}`}>
          {trend} vs. Avg
        </span>
      </div>
      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shadow-inner border border-slate-100/50">
        <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={iconPath} />
        </svg>
      </div>
    </div>
  );
}

// Item CRUD management form
function ItemForm({ onClose, onSubmit, initialData, categories }) {
  const [formData, setFormData] = useState(initialData || {
    name: "",
    price: "",
    description: "",
    category: categories[0] || "Starters",
    menuType: "food",
    image: IMG.generic,
    available: true,
    isSpecial: false,
  });

  const submit = () => {
    if (!formData.name || !formData.price || !formData.image) {
      alert("Name, Price, and Image URL are required!");
      return;
    }
    onSubmit({
      ...formData,
      price: Number(formData.price)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-t-[40px] w-full max-w-lg p-8 shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">{initialData ? 'Refine Catalog Item' : 'Launch New Catalog Item'}</h2>
          <button onClick={onClose} className="text-3xl leading-none text-gray-300 hover:text-gray-500 cursor-pointer">×</button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-[#C8E6C9] block mb-2">Item Image URL</label>
            <input
              placeholder="Unsplash URL"
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs focus:outline-none focus:border-[#C8E6C9] font-medium"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            />
          </div>

          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-[#C8E6C9] block mb-2">Identity (Name)</label>
            <input
              placeholder="Full item name"
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-black focus:outline-none focus:border-[#C8E6C9]"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-[#C8E6C9] block mb-2">Price (GHS)</label>
              <input
                type="number"
                placeholder="GHS 0.00"
                className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-black text-[#F9A825] focus:outline-none focus:border-[#F9A825]"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </div>
            <div>
              <label className="text-[9px] font-black uppercase tracking-widest text-[#C8E6C9] block mb-2">Type</label>
              <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-100 gap-0.5">
                <button type="button" onClick={() => setFormData({ ...formData, menuType: 'food' })} className={`flex-1 py-2 rounded-xl text-[9px] font-black uppercase tracking-wider cursor-pointer ${formData.menuType === 'food' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400'}`}>Food</button>
                <button type="button" onClick={() => setFormData({ ...formData, menuType: 'drinks' })} className={`flex-1 py-2 rounded-xl text-[9px] font-black uppercase tracking-wider cursor-pointer ${formData.menuType === 'drinks' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400'}`}>Drinks</button>
              </div>
            </div>
          </div>

          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-[#C8E6C9] block mb-2">Category Section</label>
            <select
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold focus:outline-none focus:border-[#C8E6C9]"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label className="text-[9px] font-black uppercase tracking-widest text-[#C8E6C9] block mb-2">Description</label>
            <textarea
              placeholder="What makes this dish special..."
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl h-24 text-xs font-medium focus:outline-none focus:border-[#C8E6C9]"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, available: !formData.available })}
              className={`flex-1 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest cursor-pointer transition-all border ${formData.available ? 'bg-green-50 border-green-200 text-green-700' : 'bg-slate-100 border-slate-200 text-slate-400'}`}
            >
              Available: {formData.available ? "YES" : "NO"}
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, isSpecial: !formData.isSpecial })}
              className={`flex-1 py-3 rounded-2xl text-[9px] font-black uppercase tracking-widest cursor-pointer transition-all border ${formData.isSpecial ? 'bg-amber-50 border-[#F9A825]/30 text-amber-700' : 'bg-slate-100 border-slate-200 text-slate-400'}`}
            >
              Chef Special: {formData.isSpecial ? "YES" : "NO"}
            </button>
          </div>

          <button
            onClick={submit}
            className="w-full bg-[#F9A825] hover:bg-[#e0921b] text-white py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg shadow-[#F9A825]/30 cursor-pointer active:scale-95 transition-all mt-4"
          >
            {initialData ? "Apply Adjustments" : "Deploy Item"}
          </button>
        </div>
      </div>
    </div>
  );
}
