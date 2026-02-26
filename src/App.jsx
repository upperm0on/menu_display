import React, { useState, useEffect, useMemo, useRef } from "react";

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

// Initial Menu Data - Emojis removed
const INITIAL_DATA = [
  // Food - Starters
  { id: 1, name: "Garden Salad", price: 50, description: "Fresh seasonal greens with house dressing", category: "Starters", menuType: "food", available: true, isSpecial: false, image: IMG.salad },
  { id: 2, name: "Tuna or Chicken Salad", price: 60, description: "Creamy salad with your choice of tuna or chicken", category: "Starters", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 3, name: "Palms Light Soup", price: 75, description: "Traditional spicy Ghanaian light soup", category: "Starters", menuType: "food", available: true, isSpecial: false, image: IMG.soup },
  { id: 4, name: "Prawns in Garlic Chili Oil", price: 90, description: "Succulent prawns sautéed in aromatics", category: "Starters", menuType: "food", available: true, isSpecial: true, image: IMG.prawns },

  // Food - Palm Snacks
  { id: 5, name: "Spicy Chicken Wings", price: 50, description: "Crispy wings tossed in house spicy sauce", category: "Palm Snacks", menuType: "food", available: true, isSpecial: false, image: IMG.wings },
  { id: 6, name: "Meat Spring Rolls", price: 35, description: "Crispy rolls filled with seasoned meat", category: "Palm Snacks", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 7, name: "Beef Khebabs", price: 40, description: "Grilled spiced beef skewers", category: "Palm Snacks", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 8, name: "Chicken Khebabs", price: 40, description: "Grilled spiced chicken skewers", category: "Palm Snacks", menuType: "food", available: true, isSpecial: false, image: IMG.generic },

  // Food - Platters
  { id: 9, name: "Meat Platter", price: 120, description: "Assorted grilled meats for sharing", category: "Platters", menuType: "food", available: true, isSpecial: false, image: IMG.platter },
  { id: 10, name: "Seafood Platter", price: 150, description: "Selection of fresh ocean catches", category: "Platters", menuType: "food", available: true, isSpecial: true, image: IMG.seafood },
  { id: 11, name: "Mixed Platter", price: 150, description: "The best of both land and sea", category: "Platters", menuType: "food", available: true, isSpecial: false, image: IMG.platter },

  // Food - Continental Dishes
  { id: 12, name: "Chicken Sauce", price: 75, description: "Tender chicken in savory gravy", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.chicken },
  { id: 13, name: "Palms Special Chicken", price: 75, description: "Chef's signature grilled chicken", category: "Continental Dishes", menuType: "food", available: true, isSpecial: true, image: IMG.chicken },
  { id: 14, name: "Beef Sauce", price: 85, description: "Sliced beef in a rich brown sauce", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.beef },
  { id: 15, name: "Beef Fillet", price: 100, description: "Premium cut steak cooked to perfection", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.beef },
  { id: 16, name: "Pork Chops", price: 100, description: "Grilled succulent pork chops", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 17, name: "Fish Provencal", price: 70, description: "Fish in a tomato and herb sauce", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.fish },
  { id: 18, name: "Grilled Grouper Fillet", price: 85, description: "Fresh grouper with lemon butter", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.fish },
  { id: 19, name: "Spicy Fried Calamari", price: 100, description: "Golden fried calamari with dip", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.calamari },
  { id: 20, name: "Palms Special Fish", price: 100, description: "Signature seafood delight", category: "Continental Dishes", menuType: "food", available: true, isSpecial: true, image: IMG.fish },
  { id: 21, name: "Grilled Prawns", price: 110, description: "Jumbo prawns with garlic butter", category: "Continental Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.prawns },

  // Food - Local & Vegetarian
  { id: 22, name: "Grilled Tilapia with Banku", price: 90, description: "Fresh tilapia with fermented corn dough", category: "Local & Vegetarian", menuType: "food", available: true, isSpecial: false, image: IMG.tilapia },
  { id: 23, name: "Assorted Fried Rice", price: 90, description: "Fried rice with meat and vegetables", category: "Local & Vegetarian", menuType: "food", available: true, isSpecial: false, image: IMG.fried_rice },
  { id: 24, name: "Beans Stew with Plantain", price: 40, description: "Red-red: black-eyed peas and fried plantain", category: "Local & Vegetarian", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 25, name: "Palava Sauce with Yam/Rice", price: 85, description: "Spinach and egusi stew with choice of side", category: "Local & Vegetarian", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 26, name: "Vegetarian Ratatouille", price: 60, description: "French-style stewed vegetables", category: "Local & Vegetarian", menuType: "food", available: true, isSpecial: false, image: IMG.generic },

  // Food - Spaghetti, Burgers & Sandwiches
  { id: 27, name: "Chef's Spaghetti Stir Fry", price: 70, description: "Wok-tossed pasta with veggies", category: "Spaghetti, Burgers & Sandwiches", menuType: "food", available: true, isSpecial: true, image: IMG.spaghetti },
  { id: 28, name: "Beef Burger", price: 60, description: "Juicy beef patty with all the fixings", category: "Spaghetti, Burgers & Sandwiches", menuType: "food", available: true, isSpecial: false, image: IMG.burger },
  { id: 29, name: "Club Sandwich", price: 65, description: "Classic triple-decker sandwich", category: "Spaghetti, Burgers & Sandwiches", menuType: "food", available: true, isSpecial: false, image: IMG.sandwich },
  { id: 30, name: "Tuna Sandwich", price: 60, description: "Creamy tuna filling in toasted bread", category: "Spaghetti, Burgers & Sandwiches", menuType: "food", available: true, isSpecial: false, image: IMG.sandwich },
  { id: 31, name: "Shawarma (Chicken/Beef)", price: 60, description: "Spiced meat wrap with garlic sauce", category: "Spaghetti, Burgers & Sandwiches", menuType: "food", available: true, isSpecial: false, image: IMG.generic },

  // Food - Side Dishes
  { id: 32, name: "Banku", price: 10, description: "Fermented corn and cassava dough", category: "Side Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 33, name: "Plain Rice", price: 25, description: "Steamed white rice", category: "Side Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 34, name: "Potato Chips", price: 30, description: "Golden French fries", category: "Side Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.fries },
  { id: 35, name: "Jollof Rice", price: 30, description: "Spicy one-pot West African rice", category: "Side Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.jollof },
  { id: 36, name: "Kelewele", price: 30, description: "Spicy fried plantain cubes", category: "Side Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.generic },
  { id: 37, name: "Fried Rice", price: 30, description: "Classic savory fried rice", category: "Side Dishes", menuType: "food", available: true, isSpecial: false, image: IMG.fried_rice },

  // Food - Desserts
  { id: 38, name: "Pan Cake", price: 30, description: "Fluffy pancakes with syrup", category: "Desserts", menuType: "food", available: true, isSpecial: false, image: IMG.pancake },
  { id: 39, name: "Fruit Salad", price: 25, description: "Seasonal fresh fruit medley", category: "Desserts", menuType: "food", available: true, isSpecial: false, image: IMG.fruit },
  { id: 40, name: "Cake Slice", price: 25, description: "Chef's selection of the day", category: "Desserts", menuType: "food", available: true, isSpecial: false, image: IMG.cake },

  // Drinks - Non-Alcoholic
  { id: 41, name: "Water Small", price: 6, description: "Mineral water (500ml)", category: "Non-Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.water },
  { id: 42, name: "Water Large", price: 12, description: "Mineral water (1.5L)", category: "Non-Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.water },
  { id: 43, name: "Soft Drinks", price: 10, description: "Assorted soda selection", category: "Non-Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.soda },
  { id: 44, name: "Malta/Alvaro", price: 15, description: "Malt or refreshing pear drink", category: "Non-Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.generic },
  { id: 45, name: "Energy Drinks", price: 25, description: "Red Bull or equivalent", category: "Non-Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.generic },

  // Drinks - Signature Mocktails
  { id: 46, name: "Palms Punch", price: 60, description: "Tropical fruit blend", category: "Signature Mocktails", menuType: "drinks", available: true, isSpecial: true, image: IMG.mocktail },
  { id: 47, name: "Peach Apple", price: 60, description: "Peach and apple infusion", category: "Signature Mocktails", menuType: "drinks", available: true, isSpecial: false, image: IMG.mocktail },
  { id: 48, name: "Akwaaba", price: 60, description: "Traditional welcome mocktail", category: "Signature Mocktails", menuType: "drinks", available: true, isSpecial: false, image: IMG.mocktail },

  // Drinks - Alcoholic
  { id: 49, name: "Star Beer Mini", price: 15, description: "Ghanian Star Lager (330ml)", category: "Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.beer },
  { id: 50, name: "Star Beer Large", price: 18, description: "Ghanian Star Lager (625ml)", category: "Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.beer },
  { id: 51, name: "Club Beer Mini", price: 15, description: "Club Premium Lager (330ml)", category: "Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.beer },
  { id: 52, name: "Club Beer Large", price: 18, description: "Club Premium Lager (625ml)", category: "Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.beer },
  { id: 53, name: "Guinness", price: 16, description: "Foreign Extra Stout", category: "Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.beer },
  { id: 54, name: "Heineken Small", price: 20, description: "Premium International Lager (330ml)", category: "Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.beer },
  { id: 55, name: "Heineken Large", price: 23, description: "Premium International Lager (625ml)", category: "Alcoholic", menuType: "drinks", available: true, isSpecial: false, image: IMG.beer },

  // Drinks - Local Drinks
  { id: 56, name: "Sobolo", price: 12, description: "Traditional hibiscus flower drink", category: "Local Drinks", menuType: "drinks", available: true, isSpecial: false, image: IMG.generic },
  { id: 57, name: "Asana", price: 12, description: "Traditional fermented corn drink", category: "Local Drinks", menuType: "drinks", available: true, isSpecial: false, image: IMG.generic },

  // Drinks - Signature Cocktails
  { id: 58, name: "The Palmist", price: 70, description: "Signature island cocktail", category: "Signature Cocktails", menuType: "drinks", available: true, isSpecial: true, image: IMG.cocktail },
  { id: 59, name: "Gringo", price: 60, description: "Spicy tequila infusion", category: "Signature Cocktails", menuType: "drinks", available: true, isSpecial: false, image: IMG.cocktail },
  { id: 60, name: "Lorgorligi", price: 60, description: "Twist and turn exotic blend", category: "Signature Cocktails", menuType: "drinks", available: true, isSpecial: false, image: IMG.cocktail },
  { id: 61, name: "Sea Breeze", price: 65, description: "Refreshing beachside cocktail", category: "Signature Cocktails", menuType: "drinks", available: true, isSpecial: false, image: IMG.cocktail },
  { id: 62, name: "Church Bell", price: 75, description: "The local favorite", category: "Signature Cocktails", menuType: "drinks", available: true, isSpecial: false, image: IMG.cocktail },

  // Drinks - Wines
  { id: 63, name: "Cabernet Sauvignon", price: 250, description: "Bridge of Hope", category: "Wines", menuType: "drinks", available: true, isSpecial: false, image: IMG.wine },
  { id: 64, name: "Ventiterre Merlot", price: 250, description: "Classic Italian Red", category: "Wines", menuType: "drinks", available: true, isSpecial: false, image: IMG.wine },
  { id: 65, name: "Zonin Prosecco Mini", price: 120, description: "Sparkling Italian White", category: "Wines", menuType: "drinks", available: true, isSpecial: false, image: IMG.wine },
  { id: 66, name: "Pinotage Rosé", price: 300, description: "Strawberry Pinotage", category: "Wines", menuType: "drinks", available: true, isSpecial: false, image: IMG.wine },
];

export default function App() {
  const [items, setItems] = useState(INITIAL_DATA);
  const [view, setView] = useState("customer"); // 'customer' or 'admin'
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [menuType, setMenuType] = useState("food"); // 'food' or 'drinks'
  const [activeCategory, setActiveCategory] = useState("All");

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
      setView("admin");
      setShowLoginModal(false);
      setPasswordInput("");
    } else {
      alert("Incorrect password!");
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans selection:bg-[#F9A825]/30">
      {view === "customer" ? (
        <CustomerView
          items={items}
          menuType={menuType}
          setMenuType={setMenuType}
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          setShowLoginModal={setShowLoginModal}
        />
      ) : (
        <AdminView
          items={items}
          setItems={setItems}
          setView={setView}
          setIsAdminLoggedIn={setIsAdminLoggedIn}
        />
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-black text-gray-900">Admin Access</h2>
              <button onClick={() => setShowLoginModal(false)} className="text-3xl text-gray-300 leading-none">×</button>
            </div>
            <div className="mb-6">
              <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full p-4 bg-gray-50 border border-[#C8E6C9] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#F9A825] transition-all font-mono"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
              />
            </div>
            <button
              onClick={handleAdminLogin}
              className="w-full py-4 bg-[#F9A825] text-white rounded-2xl font-black shadow-lg shadow-[#F9A825]/30 active:scale-[0.98] transition-all"
            >
              Verify & Enter
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Customer View Components ---

function CustomerView({ items, menuType, setMenuType, categories, activeCategory, setActiveCategory, setShowLoginModal }) {
  const categoryRefs = useRef({});

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const typeMatch = item.menuType === menuType;
      const categoryMatch = activeCategory === "All" || item.category === activeCategory;
      return typeMatch && categoryMatch;
    });
  }, [items, menuType, activeCategory]);

  const scrollToCategory = (cat) => {
    setActiveCategory(cat);
    const element = document.getElementById(`cat-${cat}`);
    if (element) {
      const offset = 40; // Small offset for breathing room
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full max-w-[390px] mx-auto min-h-screen flex flex-col relative pb-20">
      {/* Non-Sticky Header Section */}
      <div className="bg-white">
        <header className="bg-[#C8E6C9] p-6 pt-10 text-center rounded-b-[40px] shadow-sm transform-gpu">
          <h1 className="text-3xl font-black text-gray-900 tracking-tighter">THE PALMS</h1>
          <p className="text-[10px] font-bold text-gray-700 opacity-60 mt-0.5 tracking-[0.2em] uppercase">at Prampram</p>
          <div className="mt-3 inline-block bg-white/40 px-3 py-1 rounded-full text-[9px] font-black tracking-widest text-gray-600 uppercase">
            Tap • Explore • Enjoy
          </div>
        </header>

        {/* Menu Switcher */}
        <div className="px-6 -mt-6">
          <div className="bg-white shadow-xl shadow-gray-200/50 rounded-2xl p-1.5 flex gap-1.5 border border-gray-50">
            <button
              onClick={() => { setMenuType("food"); setActiveCategory("All"); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`flex-1 py-3.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-2 ${menuType === 'food' ? 'bg-[#F9A825] text-white shadow-lg shadow-[#F9A825]/20 scale-[1.02]' : 'bg-transparent text-gray-400 hover:text-gray-600'}`}
            >
              FOOD
            </button>
            <button
              onClick={() => { setMenuType("drinks"); setActiveCategory("All"); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className={`flex-1 py-3.5 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-2 ${menuType === 'drinks' ? 'bg-[#F9A825] text-white shadow-lg shadow-[#F9A825]/20 scale-[1.02]' : 'bg-transparent text-gray-400 hover:text-gray-600'}`}
            >
              DRINKS
            </button>
          </div>
        </div>

        {/* Categories Scroll */}
        <div className="mt-4 px-4 overflow-x-auto no-scrollbar flex gap-2 pb-4 scroll-smooth">
          {categories.map(cat => (
            <button
              key={cat}
              ref={el => categoryRefs.current[cat] = el}
              onClick={() => scrollToCategory(cat)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-[11px] font-black border-2 transition-all ${activeCategory === cat ? 'bg-[#C8E6C9] border-[#C8E6C9] text-gray-900 shadow-md transform scale-105' : 'bg-white border-gray-100 text-gray-400'}`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Content - Large Cards */}
      <main className="px-4 py-6 space-y-10">
        {activeCategory === "All" ? (
          categories.filter(c => c !== "All").map(cat => (
            <div key={cat} id={`cat-${cat}`} className="space-y-6">
              <h2 className="text-xl font-black text-gray-900 px-2 flex items-center gap-3">
                <span className="w-8 h-1 bg-[#F9A825] rounded-full"></span>
                {cat}
              </h2>
              <div className="space-y-8">
                {items.filter(i => i.menuType === menuType && i.category === cat).map(item => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="space-y-8">
            <h2 className="text-xl font-black text-gray-900 px-2 flex items-center gap-3">
              <span className="w-8 h-1 bg-[#F9A825] rounded-full"></span>
              {activeCategory}
            </h2>
            {filteredItems.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>

      {/* Tropical Footer - Emojis removed */}
      <footer className="mt-12 p-10 text-center bg-gray-50/50 border-t border-gray-100 rounded-t-[50px] relative overflow-hidden">
        <p className="text-[10px] font-black text-gray-300 tracking-[0.3em] uppercase mb-4">
          Powered by TapMenu
        </p>
        <button
          onClick={() => setShowLoginModal(true)}
          className="bg-white/80 px-6 py-2.5 rounded-2xl text-[10px] font-black text-gray-300 hover:text-gray-500 transition-colors inline-flex items-center gap-2 border border-gray-100 tracking-widest"
        >
          ADMIN ACCESS
        </button>
      </footer>
    </div>
  );
}

function MenuCard({ item }) {
  return (
    <div className={`group bg-white rounded-[32px] overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-50 flex flex-col transition-all active:scale-[0.98] ${!item.available ? 'opacity-50 grayscale' : ''}`}>
      {/* Large Image Header */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

        {item.isSpecial && (
          <div className="absolute top-4 right-4 bg-[#F9A825] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#F9A825]/40 animate-pulse">
            Chef's Special
          </div>
        )}

        {!item.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm">
            <div className="bg-white/90 px-6 py-2 rounded-2xl transform -rotate-6 shadow-xl">
              <span className="text-xl font-black text-gray-400 uppercase tracking-widest">SOLD OUT</span>
            </div>
          </div>
        )}

        <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur px-5 py-2 rounded-2xl shadow-xl">
          <span className="text-[10px] font-black text-gray-400 align-top mr-1">GHS</span>
          <span className="text-xl font-black text-[#F9A825]">{item.price}</span>
        </div>
      </div>

      {/* Content Below - Emojis removed */}
      <div className="p-7">
        <h3 className="text-xl font-black text-gray-900 group-hover:text-[#F9A825] transition-colors mb-2 uppercase tracking-tight">{item.name}</h3>
        <p className="text-gray-500 text-sm leading-relaxed italic opacity-80">
          {item.description}
        </p>
      </div>
    </div>
  );
}

// --- Admin View Components - Emojis removed ---

function AdminView({ items, setItems, setView, setIsAdminLoggedIn }) {
  const [editingItem, setEditingItem] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [adminMenuType, setAdminMenuType] = useState('food');

  const stats = {
    total: items.length,
    available: items.filter(i => i.available).length,
    specials: items.filter(i => i.isSpecial).length,
    soldOut: items.filter(i => !i.available).length,
  };

  const deleteItem = (id) => {
    if (window.confirm("Are you sure you want to remove this item?")) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const toggleStatus = (id, field) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: !item[field] } : item
    ));
  };

  const markAll = (status) => {
    setItems(items.map(item =>
      item.menuType === adminMenuType ? { ...item, available: status } : item
    ));
  };

  return (
    <div className="w-full max-w-[390px] mx-auto min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white p-6 pb-4 border-b border-gray-100 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-900">Admin Dashboard</h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Control Panel</p>
          </div>
          <button
            onClick={() => { setIsAdminLoggedIn(false); setView('customer'); }}
            className="w-10 h-10 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center font-black active:scale-95 transition-all shadow-sm"
          >
            X
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-2">
          <SmallStat label="All" val={stats.total} />
          <SmallStat label="Live" val={stats.available} color="bg-green-50 text-green-600" />
          <SmallStat label="Promo" val={stats.specials} color="bg-amber-50 text-amber-600" />
          <SmallStat label="Out" val={stats.soldOut} color="bg-gray-100 text-gray-500" />
        </div>
      </header>

      <div className="p-5 space-y-6 flex-1">
        {/* Toggle Controls */}
        <div className="bg-white p-2 rounded-3xl shadow-sm border border-gray-100 flex gap-1.5 overflow-hidden">
          <button
            onClick={() => setAdminMenuType('food')}
            className={`flex-1 py-3 rounded-2xl font-black text-[10px] tracking-widest uppercase transition-all ${adminMenuType === 'food' ? 'bg-[#C8E6C9] text-gray-900 shadow-inner' : 'bg-transparent text-gray-300'}`}
          >
            Food Area
          </button>
          <button
            onClick={() => setAdminMenuType('drinks')}
            className={`flex-1 py-3 rounded-2xl font-black text-[10px] tracking-widest uppercase transition-all ${adminMenuType === 'drinks' ? 'bg-[#C8E6C9] text-gray-900 shadow-inner' : 'bg-transparent text-gray-300'}`}
          >
            Drink Area
          </button>
        </div>

        {/* Global Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => markAll(true)} className="py-4 bg-white border border-[#C8E6C9] rounded-2xl text-[10px] font-black uppercase text-gray-600 tracking-widest shadow-sm">Mark All Live</button>
          <button onClick={() => markAll(false)} className="py-4 bg-white border border-gray-200 rounded-2xl text-[10px] font-black uppercase text-gray-400 tracking-widest shadow-sm">Mark All Out</button>
        </div>

        <button
          onClick={() => { setEditingItem(null); setIsFormOpen(true); }}
          className="w-full bg-[#F9A825] text-white py-5 rounded-[28px] font-black shadow-xl shadow-[#F9A825]/30 flex items-center justify-center gap-3 active:scale-[0.98] transition-all"
        >
          <span className="tracking-widest text-xs uppercase">+ Add New Item</span>
        </button>

        {/* List of categories */}
        <div className="space-y-12 pb-20">
          {[...new Set(items.filter(i => i.menuType === adminMenuType).map(i => i.category))].map(cat => (
            <div key={cat} className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C8E6C9] flex items-center gap-3">
                {cat}
                <div className="flex-1 h-[1px] bg-[#C8E6C9]/30"></div>
              </h3>
              <div className="space-y-3">
                {items.filter(i => i.category === cat && i.menuType === adminMenuType).map(item => (
                  <div key={item.id} className="bg-white rounded-[24px] p-4 shadow-sm border border-gray-100 animate-in slide-in-from-bottom-2 duration-300">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                        <img src={item.image} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-black text-gray-800 truncate pr-2 uppercase text-xs">{item.name}</h4>
                          <span className="text-xs font-black text-[#F9A825]">GHS {item.price}</span>
                        </div>
                        <p className="text-[10px] text-gray-400 line-clamp-2 mb-3 leading-relaxed">{item.description}</p>
                        <div className="flex gap-2">
                          <button onClick={() => { setEditingItem(item); setIsFormOpen(true); }} className="px-4 py-2 bg-gray-50 rounded-xl text-[10px] font-black uppercase text-gray-500 hover:bg-gray-100">Edit</button>
                          <button onClick={() => deleteItem(item.id)} className="px-4 py-2 bg-red-50 rounded-xl text-[10px] font-black uppercase text-red-500 hover:bg-red-100">Delete</button>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3 mt-4 border-t border-gray-50 pt-4">
                      <Toggle
                        active={item.available}
                        label={item.available ? "Live" : "Out"}
                        onClick={() => toggleStatus(item.id, 'available')}
                        color="bg-green-500"
                      />
                      <Toggle
                        active={item.isSpecial}
                        label={item.isSpecial ? "Promo" : "Reg"}
                        onClick={() => toggleStatus(item.id, 'isSpecial')}
                        color="bg-[#F9A825]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {isFormOpen && (
        <ItemForm
          onClose={() => setIsFormOpen(false)}
          onSubmit={(newItem) => {
            if (editingItem) {
              setItems(items.map(i => i.id === editingItem.id ? { ...newItem, id: editingItem.id } : i));
            } else {
              setItems([{ ...newItem, id: Date.now() }, ...items]);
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

function SmallStat({ label, val, color = "bg-white text-gray-400" }) {
  return (
    <div className={`${color} p-3 rounded-2xl text-center border border-current/10 shadow-sm`}>
      <div className="text-[8px] font-black uppercase tracking-widest opacity-60 mb-0.5">{label}</div>
      <div className="text-sm font-black">{val}</div>
    </div>
  );
}

function Toggle({ active, label, onClick, color }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${active ? `${color} text-white shadow-lg` : 'bg-gray-50 text-gray-300'}`}
    >
      {label}
    </button>
  );
}

function ItemForm({ onClose, onSubmit, initialData, categories }) {
  const [formData, setFormData] = useState(initialData || {
    name: '',
    price: '',
    description: '',
    category: categories[0] || 'Starters',
    menuType: 'food',
    image: IMG.generic,
    available: true,
    isSpecial: false,
  });
  const [newCat, setNewCat] = useState('');

  const submit = () => {
    if (!formData.name || !formData.price || !formData.image) {
      alert("Name, Price, and Image URL are required!");
      return;
    }
    const finalData = {
      ...formData,
      price: Number(formData.price),
      category: (formData.category === 'NEW' && newCat) ? newCat : formData.category
    };
    onSubmit(finalData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-t-[50px] w-full max-w-[390px] p-8 shadow-2xl animate-in slide-in-from-bottom duration-500 min-h-[90vh]">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black text-gray-900">{initialData ? 'Refine Item' : 'Create Item'}</h2>
          <button onClick={onClose} className="text-4xl leading-none text-gray-200">X</button>
        </div>

        <div className="space-y-8 pb-10">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#C8E6C9]">Item Visuals</label>
            <input
              placeholder="Unsplash URL"
              className="w-full p-4 bg-gray-50 border-2 border-gray-100 rounded-2xl text-xs focus:border-[#C8E6C9] outline-none transition-all"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#C8E6C9]">Identity</label>
            <input
              placeholder="Full name of dish/drink"
              className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-[24px] font-black focus:border-[#C8E6C9] outline-none transition-all"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#C8E6C9]">Price (GHS)</label>
              <input
                type="number"
                placeholder="0.00"
                className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-[24px] font-black text-[#F9A825] focus:border-[#F9A825] outline-none transition-all"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#C8E6C9]">Type</label>
              <div className="flex bg-gray-50 p-1.5 rounded-[24px] gap-1 border-2 border-gray-100">
                <button onClick={() => setFormData({ ...formData, menuType: 'food' })} className={`flex-1 py-2.5 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all ${formData.menuType === 'food' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-300'}`}>Food</button>
                <button onClick={() => setFormData({ ...formData, menuType: 'drinks' })} className={`flex-1 py-2.5 rounded-xl font-black text-[9px] uppercase tracking-widest transition-all ${formData.menuType === 'drinks' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-300'}`}>Drinks</button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#C8E6C9]">Category Assignment</label>
            <select
              className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-[24px] font-bold focus:border-[#C8E6C9] outline-none appearance-none transition-all"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
              <option value="NEW">+ Create New Section...</option>
            </select>
            {formData.category === 'NEW' && (
              <input
                placeholder="Enter section title"
                className="w-full p-5 bg-amber-50 border-2 border-[#F9A825]/30 rounded-[24px] mt-3 font-black text-xs uppercase tracking-widest outline-none"
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
              />
            )}
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-[#C8E6C9]">Description</label>
            <textarea
              placeholder="What makes this special?"
              className="w-full p-5 bg-gray-50 border-2 border-gray-100 rounded-[24px] h-32 italic text-sm focus:border-[#C8E6C9] outline-none transition-all"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="flex gap-4 p-2 bg-[#C8E6C9]/10 rounded-[30px] border border-[#C8E6C9]/20">
            <ToggleSwitch active={formData.available} label="Available" onClick={() => setFormData({ ...formData, available: !formData.available })} color="bg-green-500" />
            <ToggleSwitch active={formData.isSpecial} label="Chef Special" onClick={() => setFormData({ ...formData, isSpecial: !formData.isSpecial })} color="bg-[#F9A825]" />
          </div>

          <button
            onClick={submit}
            className="w-full bg-[#F9A825] text-white py-6 rounded-[32px] font-black shadow-2xl shadow-[#F9A825]/40 text-sm tracking-[0.2em] uppercase active:scale-[0.98] transition-all"
          >
            {initialData ? 'Confirm Changes' : 'Launch Item'}
          </button>
        </div>
      </div>
    </div>
  );
}

function ToggleSwitch({ active, label, onClick, color }) {
  return (
    <button onClick={onClick} className="flex-1 flex flex-col items-center gap-2 p-4 rounded-[24px] transition-all bg-transparent active:bg-white/50">
      <div className={`w-14 h-8 rounded-full relative transition-all ${active ? color : 'bg-gray-200'}`}>
        <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${active ? 'left-7' : 'left-1'} shadow-sm`}></div>
      </div>
      <span className={`text-[9px] font-black uppercase tracking-widest ${active ? 'text-gray-900' : 'text-gray-300'}`}>{label}</span>
    </button>
  );
}
