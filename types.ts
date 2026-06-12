import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  BookOpen, 
  ShoppingBasket, 
  Leaf, 
  MessageSquare, 
  Sparkles, 
  Clock, 
  MapPin, 
  Activity,
  Heart,
  CalendarCheck,
  Search,
  RotateCw,
  Check,
  Trash2,
  Send,
  ShoppingBag,
  User,
  ChevronRight,
  Star,
  X,
  Menu,
  Info,
  Calendar,
  Receipt,
  GraduationCap
} from 'lucide-react';

import { BreadItem, CartItem } from './types';
import { BAKERY_ITEMS } from './data';
import AiPairingSommelier from './components/AiPairingSommelier';
import BrewerySection from './components/BrewerySection';
import SustainabilitySection from './components/SustainabilitySection';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeHeaderTab, setActiveHeaderTab] = useState<'home' | 'menu' | 'about' | 'chef' | 'contact'>('home');
  
  // Checkout form options
  const [pickupDay, setPickupDay] = useState<'2' | '3' | '4' | '5' | '6'>('2'); // default Tue (Tuesday)
  const [pickupHour, setPickupHour] = useState('12');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [allergyNotes, setAllergyNotes] = useState('');
  const [isDogAccompanying, setIsDogAccompanying] = useState(false);
  const [receiptCode, setReceiptCode] = useState<string | null>(null);

  // Scroll to menu section helper
  const handleScrollToMenu = () => {
    setActiveHeaderTab('menu');
    const element = document.getElementById('menu-anchor');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Cart operations
  const handleAddToCart = (item: BreadItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) => 
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    // Open cart modal drawer for high-fidelity interactive feedback
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.item.id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map((i) => 
          i.item.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
        );
      }
      return prev.filter((i) => i.item.id !== itemId);
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const getCartItemCount = (itemId: string): number => {
    const found = cart.find((i) => i.item.id === itemId);
    return found ? found.quantity : 0;
  };

  const getCartTotalItems = (): number => {
    return cart.reduce((tot, i) => tot + i.quantity, 0);
  };

  const getCartSubtotal = (): number => {
    return cart.reduce((tot, i) => tot + (i.item.price * i.quantity), 0);
  };

  // Filter items
  const filteredItems = BAKERY_ITEMS.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Submit Pre-order
  const handlePreorderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || cart.length === 0) return;

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const dayLabels: Record<string, string> = { '2': 'TUE', '3': 'WED', '4': 'THU', '5': 'FRI', '6': 'SAT' };
    const dayCode = dayLabels[pickupDay] || 'FS';
    const finalCode = `SAVORIA-FIRE-${dayCode}-${randomNum}`;
    
    setReceiptCode(finalCode);
  };

  const handleResetPreorder = () => {
    setReceiptCode(null);
    setCart([]);
    setCustomerName('');
    setCustomerEmail('');
    setAllergyNotes('');
    setIsDogAccompanying(false);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FCFAF2] text-gray-800 font-sans selection:bg-[#AC4F39]/25 selection:text-gray-900 flex flex-col justify-between" id="app-root">
      
      {/* Dynamic Header Bar from Screenshot */}
      <div className="bg-[#FAF5EB] text-[11px] text-[#6A4A3C] font-display border-b border-[#EBE3D5] py-2 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-1.5 md:gap-0">
          <div className="flex items-center gap-4">
            <span>Call Us: <strong className="font-semibold">+44 (0) 161 295 5000</strong></span>
            <span className="hidden sm:inline">|</span>
            <span>Email: <strong className="font-semibold">savoria@oldfirestationsalford.co.uk</strong></span>
          </div>
          <div className="text-right flex items-center gap-2">
            <span className="bg-[#AC4F39]/10 text-[#AC4F39] text-[9px] font-bold px-2 py-0.5 rounded-sm">SPECIAL OFFER</span>
            <span>Free Delivery on orders over £120 / Dog treats free on counters!</span>
          </div>
        </div>
      </div>

      {/* Main Beautiful Header Navigation */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-[#F0EAE1]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
          
          {/* Logo Brand Title */}
          <div className="flex flex-col">
            <h1 className="font-serif font-black text-xl md:text-2xl tracking-widest text-gray-900 uppercase">
              SAVORIA
            </h1>
            <span className="text-[9px] tracking-[0.3em] font-display uppercase font-bold text-[#AC4F39] mt-0.5">
              &mdash; KITCHEN &mdash;
            </span>
          </div>

          {/* Navigation Items (Middle) */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-display font-medium uppercase tracking-widest text-[#665E54]">
            <button 
              onClick={() => { setActiveHeaderTab('home'); setSelectedCategory('all'); }} 
              className={`pb-1 hover:text-gray-900 transition-all ${activeHeaderTab === 'home' ? 'border-b-2 border-[#AC4F39] text-[#AC4F39] font-bold' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => { setActiveHeaderTab('menu'); handleScrollToMenu(); }} 
              className={`pb-1 hover:text-gray-900 transition-all ${activeHeaderTab === 'menu' ? 'border-b-2 border-[#AC4F39] text-[#AC4F39] font-bold' : ''}`}
            >
              Menu
            </button>
            <button 
              onClick={() => setActiveHeaderTab('about')} 
              className={`pb-1 hover:text-gray-900 transition-all ${activeHeaderTab === 'about' ? 'border-b-2 border-[#AC4F39] text-[#AC4F39] font-bold' : ''}`}
            >
              About
            </button>
            <button 
              onClick={() => setActiveHeaderTab('chef')} 
              className={`pb-1 hover:text-gray-900 transition-all flex items-center gap-1.5 ${activeHeaderTab === 'chef' ? 'border-b-2 border-[#AC4F39] text-[#AC4F39] font-bold' : ''}`}
            >
              Chef AI Companion
              <span className="bg-[#AC4F39]/10 text-[#AC4F39] text-[8px] px-1 py-0.2 rounded-sm font-semibold">GEMINI</span>
            </button>
            <button 
              onClick={() => setActiveHeaderTab('contact')} 
              className={`pb-1 hover:text-gray-900 transition-all ${activeHeaderTab === 'contact' ? 'border-b-2 border-[#AC4F39] text-[#AC4F39] font-bold' : ''}`}
            >
              Contact
            </button>
          </nav>

          {/* Search, Cart Button Actions */}
          <div className="flex items-center gap-3">
            {/* Real Search bar inside Navbar wrapper */}
            <div className="relative hidden lg:block">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Search wood-fired, truffle..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveHeaderTab('menu');
                }}
                className="bg-[#FCFAF2] border border-[#F2ECE2] text-xs px-3 py-2 pl-9 rounded-full focus:outline-none focus:ring-1 focus:ring-[#AC4F39] w-48 text-gray-700"
              />
            </div>

            <button 
              onClick={() => {
                const queryPrompt = prompt("What are you craving? Search the Savoria menu:");
                if (queryPrompt !== null) {
                  setSearchQuery(queryPrompt);
                  setActiveHeaderTab('menu');
                  const targetElement = document.getElementById('menu-anchor');
                  if (targetElement) targetElement.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="p-2.5 hover:bg-gray-100 rounded-full transition-colors text-gray-600 lg:hidden"
              title="Search Menu"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Shopping Bag circle button colored exactly like screenshot (terracotta theme) */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="bg-[#AC4F39] text-white p-3 rounded-full hover:bg-[#8F3E2B] transition-colors relative shadow-md flex items-center justify-center"
              id="cart-trigger-btn"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {getCartTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-[#AC4F39] text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#AC4F39] shadow-xs">
                  {getCartTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Body Stage */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-12">
        <AnimatePresence mode="wait">
          
          {/* Active View: HOME VIEW (from exact screenshoot) */}
          {activeHeaderTab === 'home' && (
            <motion.div
              key="view-home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-12"
            >
              
              {/* Gorgeous Hero Banner Section */}
              <div className="bg-[#FAF5EB] rounded-[32px] overflow-hidden p-6 md:p-12 lg:p-16 border border-[#ECE2D0] shadow-2xs flex flex-col lg:flex-row items-center justify-between gap-10">
                
                {/* Space Left */}
                <div className="flex-1 space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="bg-[#AC4F39]/10 text-[#AC4F39] text-[10px] font-display font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-[#AC4F39]/20 inline-block">
                        HISTORIC CONVERTED BAY 5
                      </span>
                    </div>
                    
                    <h2 className="font-serif font-black text-4xl md:text-5xl lg:text-6xl text-gray-900 tracking-tight leading-tight">
                      Delicious Moments <br />
                      for Every Taste
                    </h2>
                  </div>

                  <p className="text-gray-600 text-xs md:text-sm max-w-lg leading-relaxed font-light">
                    Experience culinary excellence crafted with passion, slow-fermentation starters, and fresh, locally-sourced ingredients. Located inside the beautifully restored Old Fire Station Salford Bays.
                  </p>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <button 
                      onClick={handleScrollToMenu}
                      className="bg-[#AC4F39] hover:bg-[#8F3E2B] text-white text-xs font-display font-medium uppercase tracking-widest px-8 py-4 rounded-full transition-all hover:scale-[1.02] shadow-md flex items-center gap-2"
                    >
                      Order Now
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    
                    <button 
                      onClick={() => setActiveHeaderTab('about')}
                      className="bg-transparent border border-[#C5BDB0] hover:bg-white/50 text-gray-800 text-xs font-display font-medium uppercase tracking-widest px-8 py-4 rounded-full transition-all"
                    >
                      View Museum Ethos
                    </button>
                  </div>
                </div>

                {/* Chef Right Image Block (Exact layout like screenshot) */}
                <div className="flex-1 max-w-lg lg:max-w-xl w-full flex justify-center">
                  <div className="relative w-full aspect-[4/3] sm:aspect-video lg:aspect-square overflow-hidden rounded-[24px] shadow-lg border-2 border-white bg-amber-50">
                    <img 
                      src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=1200&auto=format&fit=crop&q=80" 
                      alt="Savoria Kitchen Master Chef Francois Plating Artisan Meal" 
                      className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Floating active label */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 text-[10px] font-display uppercase tracking-wider font-semibold rounded-lg shadow-md border border-[#F2ECE2] text-[#AC4F39]">
                      🧑‍🍳 Head Chef Plating Live
                    </div>
                  </div>
                </div>

              </div>

              {/* Browse By Category Section (Perfect screenshot replication) */}
              <div className="space-y-6 text-center">
                <div className="space-y-1.5">
                  <h3 className="font-serif font-black text-2xl md:text-3xl text-gray-900">
                    Browse By Category
                  </h3>
                  <div className="w-12 h-0.5 bg-[#AC4F39] mx-auto rounded-full"></div>
                </div>

                {/* Categories circles display row */}
                <div className="flex flex-wrap justify-center gap-4 sm:gap-6 pt-3">
                  {[
                    { key: 'pizza', name: 'Pizza', emoji: '🍕' },
                    { key: 'burger', name: 'Burgers', emoji: '🍔' },
                    { key: 'pasta', name: 'Pasta', emoji: '🍝' },
                    { key: 'dessert', name: 'Desserts', emoji: '🍰' },
                    { key: 'drink', name: 'Drinks', emoji: '🍹' },
                    { key: 'starter', name: 'Starters', emoji: '🥗' },
                  ].map((categoryItem) => {
                    const isActive = selectedCategory === categoryItem.key;
                    return (
                      <button
                        key={categoryItem.key}
                        onClick={() => {
                          setSelectedCategory(categoryItem.key);
                          const element = document.getElementById('menu-anchor');
                          if (element) element.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="group flex flex-col items-center space-y-2.5 transition-all text-center"
                      >
                        <div 
                          className={`w-[78px] h-[78px] rounded-full flex items-center justify-center transition-all border shadow-xs ${
                            isActive 
                              ? 'bg-[#AC4F39] text-white border-[#AC4F39] scale-105 shadow-md' 
                              : 'bg-[#FAF5EB] text-gray-700 border-[#EBE3D5] hover:border-[#AC4F39]/50 hover:bg-white'
                          }`}
                        >
                          <span className="text-3xl filter drop-shadow-xs group-hover:scale-110 transition-transform">
                            {categoryItem.emoji}
                          </span>
                        </div>
                        <span className={`text-[11px] font-display font-bold uppercase tracking-widest ${
                          isActive ? 'text-[#AC4F39] underline underline-offset-4' : 'text-gray-600 group-hover:text-gray-900'
                        }`}>
                          {categoryItem.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Popular Dishes Block (Perfect copy) */}
              <div className="space-y-8" id="menu-anchor">
                <div className="text-center space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-serif font-black text-2xl md:text-3xl text-gray-900">
                      Popular Dishes
                    </h3>
                    <p className="text-xs text-gray-500 font-light max-w-md mx-auto">
                      Taste our best-selling menu selections. Slow-fermented doughs and handmade recipes.
                    </p>
                  </div>

                  {/* Text Bracket Quick filters: [Pizza] [Pasta] [Drinks] [Show All] */}
                  <div className="flex flex-wrap justify-center items-center gap-3 text-xs font-display py-2">
                    {[
                      { key: 'pizza', label: '[Pizza]' },
                      { key: 'pasta', label: '[Pasta]' },
                      { key: 'drink', label: '[Drinks]' },
                      { key: 'all', label: '[Show All]' }
                    ].map((item) => {
                      const isActive = (item.key === 'all' && selectedCategory === 'all') || (selectedCategory === item.key);
                      return (
                        <button
                          key={item.key}
                          onClick={() => {
                            setSelectedCategory(isActive ? 'all' : item.key);
                          }}
                          className={`px-3 py-1 transition-all ${
                            isActive 
                              ? 'text-[#AC4F39] font-bold underline underline-offset-4 scale-105' 
                              : 'text-gray-500 hover:text-gray-900'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dish Grid Layout matching screenshot exactly */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
                  {filteredItems.slice(0, 8).map((meal) => {
                    const qty = getCartItemCount(meal.id);
                    return (
                      <div 
                        key={meal.id}
                        className="bg-white border border-[#EBE3D5] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#AC4F39]/30 transition-all flex flex-col justify-between"
                      >
                        <div className="relative aspect-[4/3] sm:aspect-[4/3] bg-[#FCFAF2] overflow-hidden group">
                          <img 
                            src={meal.imageUrl} 
                            alt={meal.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />

                          {/* Top-left Badges */}
                          <div className="absolute top-3 left-3 flex flex-col gap-1">
                            {meal.tags.includes('Best Seller') && (
                              <span className="bg-amber-500/90 text-white text-[9px] uppercase font-display tracking-widest px-2 py-0.5 rounded-md font-bold shadow-sm">
                                Best Seller
                              </span>
                            )}
                            {meal.tags.includes('Hot') && (
                              <span className="bg-[#AC4F39]/95 text-white text-[9px] uppercase font-display tracking-widest px-2 py-0.5 rounded-md font-bold shadow-sm flex items-center gap-0.5">
                                🌶️ Hot
                              </span>
                            )}
                          </div>

                          {/* Interactive Hover Add button */}
                          <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleAddToCart(meal)}
                              className="bg-[#AC4F39] text-white p-2.5 rounded-full hover:bg-white hover:text-[#AC4F39] transition-all font-display font-medium text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md"
                            >
                              <ShoppingBag className="w-4 h-4" />
                              <span>Add to Pre-Order</span>
                            </button>
                          </div>

                          {/* Standard dynamic counter badge */}
                          {qty > 0 && (
                            <div className="absolute top-3 right-3 bg-[#AC4F39] text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border border-white shadow-sm">
                              {qty}
                            </div>
                          )}
                        </div>

                        {/* Title & Details aligning EXACTLY with screenshot */}
                        <div className="p-4 space-y-3">
                          <div className="flex justify-between items-start gap-1">
                            <h4 className="font-serif font-black text-sm text-gray-900 tracking-tight capitalize">
                              {meal.name}
                            </h4>
                            
                            {/* Star rating precisely right aligned like screenshot */}
                            <div className="flex items-center gap-0.5 text-xs font-display font-semibold text-amber-500 shrink-0">
                              <Star className="w-3.5 h-3.5 fill-current" />
                              <span>{meal.rating ? meal.rating.toFixed(1) : '4.8'}</span>
                            </div>
                          </div>

                          <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">
                            {meal.description}
                          </p>

                          {/* Price & Add block */}
                          <div className="flex justify-between items-center pt-2 border-t border-[#F2ECE2]">
                            <span className="font-display font-extrabold text-[#AC4F39]">
                              £{meal.price.toFixed(2)}
                            </span>

                            <button
                              onClick={() => handleAddToCart(meal)}
                              className="text-[10px] font-display uppercase tracking-wider text-gray-600 hover:text-[#AC4F39] font-bold flex items-center gap-1 py-1"
                            >
                              <span>+ Add Basket</span>
                            </button>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>

                {filteredItems.length === 0 && (
                  <div className="bg-white border border-dashed border-[#C5BDB0] rounded-2xl py-12 text-center max-w-md mx-auto">
                    <p className="font-serif font-bold text-lg text-gray-800">No dishes located</p>
                    <p className="text-xs text-gray-400 mt-1">Please try clearing your filters or entering a different search term.</p>
                    <button 
                      onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                      className="mt-4 bg-[#AC4F39] text-white text-xs px-4 py-2 rounded-xl"
                    >
                      Reset Menu Filter
                    </button>
                  </div>
                )}
              </div>

            </motion.div>
          )}

          {/* Active View: FULL MENU TAB */}
          {activeHeaderTab === 'menu' && (
            <motion.div
              key="view-menu"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8"
            >
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="text-xs uppercase font-display font-bold tracking-widest text-[#AC4F39]">
                  Savoria Firehouse Gastronomy
                </span>
                <h3 className="font-serif font-black text-3xl md:text-4xl text-gray-900">
                  Daily Fresh Ovens Menu
                </h3>
                <p className="text-xs text-gray-600 font-light leading-relaxed">
                  Browse our range of 36-hour slow-fermented, wood-fired artisan pizzas, hand-pulled local pasta, freshly squeezed drinks, and sourdough pastries baked right here in Salford.
                </p>
              </div>

              {/* Real search bar in content */}
              <div className="bg-white border border-[#EBE3D5] rounded-2xl p-4 flex flex-col md:flex-row justify-between items-center gap-4 shadow-2xs max-w-3xl mx-auto">
                <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
                  {(['all', 'pizza', 'pasta', 'burger', 'drink', 'starter'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setSelectedCategory(tab)}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-display font-semibold uppercase tracking-wider transition-all ${
                        selectedCategory === tab 
                          ? 'bg-[#AC4F39] text-white' 
                          : 'bg-[#FAF5EB] text-gray-700 hover:bg-[#F2ECE2]'
                      }`}
                    >
                      {tab === 'all' ? 'All Classes' : tab}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-64">
                  <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search meals..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#FCFAF2] border border-[#EBE3D5] text-xs px-3 py-2 pl-9 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#AC4F39] text-gray-700"
                  />
                </div>
              </div>

              {/* Detailed Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-[#menu-anchor] gap-6">
                {filteredItems.map((meal) => {
                  const num = getCartItemCount(meal.id);
                  return (
                    <div 
                      key={meal.id}
                      className="bg-white border border-[#EBE3D5] rounded-2xl p-4 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-shadow"
                    >
                      <img 
                        src={meal.imageUrl} 
                        alt={meal.name}
                        className="w-full sm:w-32 h-32 object-cover rounded-xl shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 flex flex-col justify-between space-y-2">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-serif font-black text-base text-gray-900">{meal.name}</h4>
                            <span className="font-display font-extrabold text-[#AC4F39]">£{meal.price.toFixed(2)}</span>
                          </div>
                          <p className="text-xs text-gray-500 leading-relaxed font-light mt-1">{meal.description}</p>
                          
                          {meal.pairingNote && (
                            <p className="text-[10px] text-emerald-700 font-display italic mt-2 flex items-center gap-1">
                              <Sparkles className="w-3.5 h-3.5 text-[#AC4F39]" />
                              <span>Pairing: {meal.pairingNote}</span>
                            </p>
                          )}
                        </div>

                        <div className="flex justify-between items-center pt-2">
                          <span className="bg-[#FAF5EB] text-[#AC4F39] text-[9px] font-display font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-sm">
                            {meal.category}
                          </span>

                          <button
                            onClick={() => handleAddToCart(meal)}
                            className="bg-gray-950 text-white hover:bg-[#AC4F39] transition-colors px-3 py-1.5 rounded-lg text-xs font-display uppercase tracking-widest flex items-center gap-1"
                          >
                            <span>Add Basket</span>
                            {num > 0 && <span className="text-[10px] font-bold bg-white text-gray-900 px-1 rounded-sm">{num}</span>}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </motion.div>
          )}

          {/* Active View: ABOUT & HERITAGE VIEW */}
          {activeHeaderTab === 'about' && (
            <motion.div
              key="view-about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-12"
            >
              
              {/* Core Information Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Column: Opening schedule and Dogs program */}
                <div className="lg:col-span-4 bg-[#FAF5EB] border border-[#ECE2D0] rounded-2xl p-6 md:p-8 space-y-6 shadow-2xs">
                  <div className="space-y-1">
                    <span className="bg-[#AC4F39] text-white text-[9px] uppercase font-display tracking-widest px-2.5 py-1 rounded-md font-extrabold inline-block">
                      Old Fire Station Hub
                    </span>
                    <h2 className="font-serif font-black text-2xl text-gray-900 leading-tight pt-1">
                      Our Living Salford Legacy
                    </h2>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-light">
                    Savoria Sourdough Kitchen operates as an active community-asset model on the University of Salford campus. We rest in the fully converted historic hydraulic engine bays of the original 1903 Salford Central Firehouse Station.
                  </p>

                  {/* Operating Times */}
                  <div className="space-y-3 border-t border-[#EBE3D5] pt-5">
                    <h3 className="font-display font-bold text-xs uppercase tracking-wider text-gray-800 flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#AC4F39]" />
                      Bakehouse Running Hours
                    </h3>
                    
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between py-1 border-b border-gray-200">
                        <span className="text-gray-500 font-medium">Tue &ndash; Wed</span>
                        <span className="font-semibold text-right">8:00 AM &ndash; 4:00 PM</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-gray-200">
                        <span className="text-gray-500 font-medium">Thursday (Late Tap)</span>
                        <span className="font-semibold text-right">8:00 AM &ndash; 8:00 PM</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-gray-300">
                        <span className="text-gray-500 font-medium">Friday Weekend Fire</span>
                        <span className="font-semibold text-right text-[#AC4F39]">8:00 AM &ndash; 9:00 PM</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-gray-200">
                        <span className="text-gray-500 font-medium">Saturday</span>
                        <span className="font-semibold text-right">9:00 AM &ndash; 4:00 PM</span>
                      </div>
                      <div className="flex justify-between py-1 text-gray-400 italic">
                        <span>Sun &ndash; Mon</span>
                        <span>Pre-heating (Closed)</span>
                      </div>
                    </div>
                  </div>

                  {/* Dog program */}
                  <div className="bg-[#5A7E64]/10 border border-[#5A7E64]/20 p-4 rounded-xl text-center space-y-1.5 text-[#5A7E64]">
                    <p className="text-2xl">🐾</p>
                    <h4 className="font-serif font-extrabold text-xs">Dog Haven of Salford</h4>
                    <p className="text-[11px] text-gray-600 leading-normal font-light">
                      Bring your canines inside! We have custom bowls and free oat flour dog biscuits made daily from our rescued bakery surplus grains.
                    </p>
                  </div>

                </div>

                {/* Right Column: Sustainability & History Timelines */}
                <div className="lg:col-span-8 space-y-8">
                  <SustainabilitySection />
                </div>

              </div>

              {/* Integrated Brewery Section with Lark Hill Traditional Stout circular story */}
              <div className="pt-6">
                <div className="text-center max-w-xl mx-auto space-y-2 mb-8">
                  <span className="text-xs uppercase font-display font-extrabold tracking-widest text-[#AC4F39]">
                    Sourdough Circular brewing
                  </span>
                  <h3 className="font-serif font-black text-3xl text-gray-900">
                    Lark Hill Station Brewery
                  </h3>
                  <p className="text-xs text-gray-600 font-light leading-relaxed">
                    Our cooperative micro-brewery operates inside Fire Engine Bay 4. We use unsold sourdough loaves from Savoria to feed active mash fermentation, creating award-winning circular Stout.
                  </p>
                </div>
                
                <BrewerySection />
              </div>

            </motion.div>
          )}

          {/* Active View: CHEF AI COMPANION / VIRTUAL SOMMELIER */}
          {activeHeaderTab === 'chef' && (
            <motion.div
              key="view-chef"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              
              {/* AI Description Details */}
              <div className="lg:col-span-4 bg-white border border-[#EBE3D5] rounded-2xl p-6 md:p-8 space-y-6 shadow-2xs">
                <div className="space-y-1">
                  <span className="bg-[#AC4F39]/10 text-[#AC4F39] text-xs font-display font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm inline-block">
                    Chef AI Head Assistant
                  </span>
                  <h3 className="font-serif font-bold text-2xl text-gray-900">Virtual Sourdough Sommelier</h3>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed font-light">
                  Meet Francois, our digital Chef Sommelier. Powered by Gemini, he can suggest excellent craft beer pairings from Lark Hill Brewery for our wood-fired sourdough pizzas, or explain our 36-hour sourdough fermentation starter process!
                </p>

                <div className="bg-[#FAF5EB] p-4 rounded-xl border border-[#ECE2D0] space-y-1.5 text-xs text-gray-700">
                  <p className="font-bold text-[#AC4F39] flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Recommended Questions & Topics:
                  </p>
                  <ul className="space-y-1.5 list-disc pl-4 text-gray-600 mt-2">
                    <li>How do you convert waste sourdough loaves into Surplus Stout beer?</li>
                    <li>What is the optimal oven baking index for wood-fired neapolitan pizza?</li>
                    <li>Which cheese goes best with Truffle Mushroom Pasta?</li>
                    <li>How can I nurture an organic sourdough culture at home?</li>
                  </ul>
                </div>

                <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl border border-emerald-100 flex items-center gap-3">
                  <GraduationCap className="w-8 h-8 text-[#5A7E64] shrink-0" />
                  <div>
                    <h4 className="text-[11px] font-display uppercase tracking-wider font-extrabold text-[#5A7E64]">Salford Scholarly Project</h4>
                    <p className="text-[10px] text-gray-600 mt-0.5 leading-normal">
                      Developed under the supervision of the University of Salford Computer Science cohort.
                    </p>
                  </div>
                </div>
              </div>

              {/* Chat Interface Component */}
              <div className="lg:col-span-8">
                <AiPairingSommelier />
              </div>

            </motion.div>
          )}

          {/* Active View: CONTACT VIEW */}
          {activeHeaderTab === 'contact' && (
            <motion.div
              key="view-contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              
              <div className="bg-white border border-[#EBE3D5] rounded-2xl p-6 md:p-8 space-y-6">
                <h3 className="font-serif font-black text-2xl text-gray-900">Contact Savoria</h3>
                <p className="text-xs text-gray-500 font-light leading-relaxed">
                  Have a private booking inquiry, University association question, or hosting a community event in our historic converted engine bays? Drop us a prompt directly!
                </p>

                <div className="space-y-3.5 text-xs">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#AC4F39] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">The Old Fire Station</p>
                      <p className="text-gray-500">Albert Street, Salford, M5 4WT</p>
                      <p className="text-[10px] text-gray-400">Greater Manchester, United Kingdom</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#AC4F39] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Bakehouse & Brewery Service</p>
                      <p className="text-gray-500">Closes at 21:00 on Fridays for live music</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Activity className="w-5 h-5 text-[#5A7E64] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">100% Sustainable Circular Kitchen</p>
                      <p className="text-gray-500">University of Salford Student & Local Cooperative Partner</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#FAF5EB] p-4 rounded-xl border border-[#ECE2D0] text-[11px] text-[#6A4A3C]">
                  🐾 <strong>Dog Accommodations:</strong> Pre-order biscuits are baked overnight. Call ahead to book the historic Bay 5 fireplace table!
                </div>
              </div>

              {/* Simple inline Reservation form inside contact */}
              <div className="bg-white border border-[#EBE3D5] rounded-2xl p-6 md:p-8 space-y-4">
                <h4 className="font-serif font-bold text-lg text-gray-900">Quick Table Inquiry</h4>
                
                <form onSubmit={(e) => { e.preventDefault(); alert("Thank you! Savoria's Salford host will notify you shortly via email."); }} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-gray-500 mb-1">Your Full Name</label>
                    <input type="text" required placeholder="Samantha Brown" className="w-full bg-[#FCFAF2] border border-[#EBE3D5] rounded-xl p-2.5 outline-none focus:ring-1 focus:ring-[#AC4F39]" />
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-1">Email Address</label>
                    <input type="email" required placeholder="samantha@salford.ac.uk" className="w-full bg-[#FCFAF2] border border-[#EBE3D5] rounded-xl p-2.5 outline-none focus:ring-1 focus:ring-[#AC4F39]" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-gray-500 mb-1">Guests Count</label>
                      <select className="w-full bg-[#FCFAF2] border border-[#EBE3D5] rounded-xl p-2.5 outline-none">
                        <option>2 Associates</option>
                        <option>3 Associates</option>
                        <option>4 Associates</option>
                        <option>5+ Celebration</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-500 mb-1">Bringing a Dog?</label>
                      <select className="w-full bg-[#FCFAF2] border border-[#EBE3D5] rounded-xl p-2.5 outline-none">
                        <option>No Dogs Only Humans</option>
                        <option>Yes, 1 Dog Companion</option>
                        <option>Yes, Multitreat Pack</option>
                      </select>
                    </div>
                  </div>
                  
                  <button type="submit" className="w-full bg-[#AC4F39] text-white py-3 rounded-xl font-display font-bold uppercase tracking-widest mt-2 hover:bg-[#8F3E2B] transition-colors">
                    Log Booking inquiry
                  </button>
                </form>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Sustainable Bottom Order Banner (Screenshot replication) */}
      <div className="bg-[#FAF5EB] border-t border-b border-[#EBE3D5] py-10 px-4 md:px-8 text-center my-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <h3 className="font-serif font-black text-2xl md:text-3xl text-gray-900">
            Taste the Best, Order Now
          </h3>
          <button 
            onClick={() => {
              setActiveHeaderTab('menu');
              const el = document.getElementById('menu-anchor');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-gray-900 text-white rounded-full px-8 py-3 text-xs font-display font-bold uppercase tracking-widest hover:bg-[#AC4F39] transition-all hover:scale-[1.02] shadow-sm"
          >
            Order Online
          </button>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <footer className="bg-gray-950 text-white border-t border-[#AC4F39]/30 mt-12 py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-light">
          
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#AC4F39] tracking-wider uppercase">
              🚒 Savoria Firehouse Kitchen
            </h4>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              An award-winning collaboration inside the historic converted Central Fire Station Salford, sponsored by the University of Salford campus and local bakers.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-gray-100 tracking-wider">Heritage Location</h4>
            <p className="text-gray-400 leading-relaxed">
              The Old Fire Station Savoria Kitchen<br />
              Albert Street, Salford, M5 4WT<br />
              Greater Manchester, United Kingdom
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-serif font-bold text-sm text-gray-100 tracking-wider">Sustainable Milestones</h4>
            <p className="text-gray-400 leading-relaxed">
              100% organic sourdough dough, hand-pulled local artisan sauces, circular zero-waste stout mashing systems, and furry friend dog treatment policies.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-gray-500">
          <p>&copy; 2026 Savoria Kitchen / The Old Fire Station Salford. Operated in cooperative partnership with the University of Salford.</p>
          <span className="font-display uppercase tracking-widest text-[#AC4F39] font-bold">Rescued Ovens &bull; Savoria Salford Masterclass</span>
        </div>
      </footer>

      {/* Interactive Cart Sidebar Drawer Model */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-overlay">
            {/* Backdrop black overlay click to close */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
              >
                {/* Drawer Header */}
                <div className="p-6 border-b border-[#F2ECE2] flex justify-between items-center bg-[#FAF5EB]">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#AC4F39]" />
                    <h3 className="font-serif font-black text-lg text-gray-900 uppercase">Pre-order Basket</h3>
                  </div>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 hover:bg-gray-200 rounded-full text-gray-600 transition-colors"
                    id="close-cart-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {receiptCode ? (
                    // Print Voucher success ticket
                    <div className="text-center space-y-6 py-4">
                      <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 border border-emerald-300">
                        <Check className="w-7 h-7" />
                      </div>
                      <div>
                        <h4 className="font-serif font-black text-xl text-gray-900">Pre-Order Authenticated!</h4>
                        <p className="text-xs text-gray-500 mt-1">Show this ticket at Salford Engine Bay 5 to pick up your dishes.</p>
                      </div>

                      {/* Micro invoice layout */}
                      <div className="bg-amber-50/40 border-2 border-dashed border-[#C5BDB0] p-5 rounded-xl text-left font-mono text-xs space-y-4">
                        <div className="text-center border-b border-gray-300 pb-3">
                          <p className="font-bold text-[#AC4F39] text-sm tracking-widest">SAVORIA KITCHEN</p>
                          <p className="text-[10px] text-gray-500">Bay 5, Old Fire Station, M5 4WT</p>
                          <p className="text-[9px] text-gray-400">Order Ref: {receiptCode}</p>
                        </div>

                        <div className="space-y-1 text-[11px] text-gray-700">
                          <p><span className="text-gray-400">Guest:</span> {customerName}</p>
                          <p><span className="text-gray-400">Pickup Day:</span> Tuesday &bull; {pickupHour}:00 PM</p>
                          {isDogAccompanying && <p className="text-emerald-700 font-semibold">🐾 Dog treats reserved inside</p>}
                        </div>

                        <div className="border-t border-gray-300 my-2"></div>

                        {/* List items */}
                        <div className="space-y-1.5">
                          {cart.map((cartItem) => (
                            <div key={cartItem.item.id} className="flex justify-between text-[11px] text-gray-700">
                              <span>{cartItem.quantity}x {cartItem.item.name}</span>
                              <span>£{(cartItem.item.price * cartItem.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-gray-300 pt-2 flex justify-between font-bold text-gray-900">
                          <span>Total Paid (Pickup):</span>
                          <span className="text-[#AC4F39]">£{getCartSubtotal().toFixed(2)}</span>
                        </div>
                      </div>

                      <button 
                        onClick={handleResetPreorder}
                        className="w-full bg-[#AC4F39] font-display font-semibold uppercase tracking-widest text-[11px] text-white py-3 rounded-lg"
                      >
                        Start Fresh Selection
                      </button>
                    </div>
                  ) : (
                    // Select list
                    <div className="space-y-4">
                      {cart.length === 0 ? (
                        <div className="text-center py-12 space-y-4 font-light text-gray-400">
                          <ShoppingBag className="w-12 h-12 mx-auto stroke-[1.2] text-[#AC4F39]/40" />
                          <p className="text-sm font-serif font-semibold text-gray-800">Your basket is resting empty</p>
                          <p className="text-xs max-w-xs mx-auto">Explore Savoria Pizza or Truffle Mushrooms above and press &ldquo;Add Basket&rdquo;.</p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          <p className="text-[11px] text-[#AC4F39] uppercase font-display font-extrabold tracking-wider">
                            Selected delicacies ({getCartTotalItems()} items)
                          </p>
                          
                          <div className="space-y-3">
                            {cart.map((cartItem) => (
                              <div key={cartItem.item.id} className="flex items-center gap-3 bg-[#FCFAF2] p-3 rounded-xl border border-[#F2ECE2]">
                                <img src={cartItem.item.imageUrl} className="w-12 h-12 object-cover rounded-lg shrink-0" alt="Item preview" />
                                <div className="flex-1">
                                  <h5 className="font-serif font-bold text-xs text-gray-900">{cartItem.item.name}</h5>
                                  <p className="text-[10px] text-gray-400">Unit: £{cartItem.item.price.toFixed(2)}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button onClick={() => handleRemoveFromCart(cartItem.item.id)} className="w-6 h-6 bg-white border border-[#EBE3D5] text-[#AC4F39] rounded-lg text-xs hover:border-[#AC4F39] font-bold flex items-center justify-center">-</button>
                                  <span className="text-xs font-semibold text-gray-800">{cartItem.quantity}</span>
                                  <button onClick={() => handleAddToCart(cartItem.item)} className="w-6 h-6 bg-white border border-[#EBE3D5] text-green-700 rounded-lg text-xs hover:border-green-700 font-bold flex items-center justify-center">+</button>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Checkout pre-order scheduling details form */}
                          <form onSubmit={handlePreorderSubmit} className="space-y-4 border-t border-gray-100 pt-5 text-xs text-gray-700">
                            <p className="font-display font-extrabold text-[#AC4F39] uppercase tracking-wider text-[11px]">
                              Secure Pre-Order Details
                            </p>

                            <div className="space-y-3">
                              <div>
                                <label className="block text-gray-500 mb-1">Your Full Name</label>
                                <input 
                                  type="text" 
                                  required 
                                  placeholder="Dr. David Finch" 
                                  value={customerName}
                                  onChange={(e) => setCustomerName(e.target.value)}
                                  className="w-full bg-[#FCFAF2] border border-[#EBE3D5] rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-[#AC4F39]"
                                />
                              </div>

                              <div>
                                <label className="block text-gray-500 mb-1">Email Address</label>
                                <input 
                                  type="email" 
                                  required 
                                  placeholder="david.finch@salford.ac.uk" 
                                  value={customerEmail}
                                  onChange={(e) => setCustomerEmail(e.target.value)}
                                  className="w-full bg-[#FCFAF2] border border-[#EBE3D5] rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-[#AC4F39]"
                                />
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-gray-500 mb-1">Convening Day</label>
                                  <select 
                                    value={pickupDay}
                                    onChange={(e: any) => setPickupDay(e.target.value)}
                                    className="w-full bg-[#FCFAF2] border border-[#EBE3D5] rounded-xl p-2.5 focus:outline-none text-xs"
                                  >
                                    <option value="2">Tuesday</option>
                                    <option value="3">Wednesday</option>
                                    <option value="4">Thursday</option>
                                    <option value="5">Friday</option>
                                    <option value="6">Saturday</option>
                                  </select>
                                </div>

                                <div>
                                  <label className="block text-gray-500 mb-1">Approx Hour</label>
                                  <select 
                                    value={pickupHour}
                                    onChange={(e) => setPickupHour(e.target.value)}
                                    className="w-full bg-[#FCFAF2] border border-[#EBE3D5] rounded-xl p-2.5 focus:outline-none text-xs"
                                  >
                                    <option value="11">11:00 AM</option>
                                    <option value="12">12:00 PM</option>
                                    <option value="13">01:00 PM</option>
                                    <option value="14">02:00 PM</option>
                                    <option value="15">03:00 PM</option>
                                    <option value="17">05:00 PM</option>
                                    <option value="19">07:00 PM</option>
                                  </select>
                                </div>
                              </div>

                              {/* Dog and Allergies toggle */}
                              <div className="flex flex-col gap-2 bg-[#FAF5EB] p-3 rounded-xl border border-[#ECE2D0]">
                                <label className="flex items-center gap-2 cursor-pointer select-none">
                                  <input 
                                    type="checkbox"
                                    checked={isDogAccompanying}
                                    onChange={(e) => setIsDogAccompanying(e.target.checked)}
                                    className="accent-[#AC4F39] w-4 h-4 rounded"
                                  />
                                  <span className="text-[11px] font-semibold text-[#6A4A3C]">🐕 Dogs accompany me to Bay 5</span>
                                </label>
                                <p className="text-[9px] text-[#8C7662]">We will prepare complimentary fresh oat dog treats for your counter pickup!</p>
                              </div>

                              <div>
                                <label className="block text-gray-400 mb-1">Allergies / Special Instructions</label>
                                <textarea 
                                  placeholder="No garlic, gluten-free, extra basil..." 
                                  value={allergyNotes}
                                  onChange={(e) => setAllergyNotes(e.target.value)}
                                  className="w-full bg-[#FCFAF2] border border-[#EBE3D5] rounded-xl p-2.5 h-16 resize-none outline-none focus:ring-1 focus:ring-[#AC4F39]"
                                />
                              </div>
                            </div>
                            
                            <button 
                              type="submit"
                              className="w-full bg-[#AC4F39] hover:bg-[#8F3E2B] text-white text-xs font-display font-medium uppercase tracking-widest py-3.5 rounded-full transition-all flex items-center justify-center gap-2 shadow-sm"
                            >
                              <CalendarCheck className="w-4 h-4" />
                              Submit Pre-order (Total: £{getCartSubtotal().toFixed(2)})
                            </button>
                          </form>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Drawer Footer summary */}
                {!receiptCode && cart.length > 0 && (
                  <div className="p-6 border-t border-[#F2ECE2] bg-[#FAF5EB] space-y-3 text-xs">
                    <div className="flex justify-between font-bold text-gray-900 text-sm">
                      <span>Subtotal Expense:</span>
                      <span className="text-[#AC4F39]">£{getCartSubtotal().toFixed(2)}</span>
                    </div>
                    <p className="text-[9px] text-gray-500 font-light leading-snug">
                      *Pre-order ensures automatic reservation inside the Salford Firehouse ovens queue. No direct credit cards processed online.
                    </p>
                  </div>
                )}

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
