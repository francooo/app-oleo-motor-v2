/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, 
  Camera, 
  Droplets, 
  MessageSquare, 
  User, 
  Settings, 
  ChevronRight, 
  AlertTriangle, 
  CheckCircle2, 
  Plus, 
  Search, 
  LayoutDashboard,
  History,
  Headset,
  Send,
  PlayCircle,
  Thermometer,
  Disc,
  Fuel
} from 'lucide-react';

// --- Types ---
type View = 'garage' | 'scan' | 'fluids' | 'chat' | 'profile' | 'auth';

// --- Mock Data ---
const VEHICLES = [
  {
    id: '01',
    name: '2021 Porsche 911',
    sub: 'Carrera S • VIN: WP0AA299...',
    status: 'ATTENTION',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    engine: 'Low',
    chassis: 'OK',
    electronics: '98%',
    active: true
  },
  {
    id: '02',
    name: '2019 Audi RS5',
    sub: 'Sportback • VIN: WAUZZZF5...',
    status: 'OPTIMAL',
    image: 'https://images.unsplash.com/photo-1606148664002-09614f2421a2?auto=format&fit=crop&q=80&w=800',
    engine: 'OK',
    chassis: 'OK',
    electronics: '85%',
    active: false
  }
];

// --- Sub-components ---

const TopAppBar = ({ onProfile }: { onProfile: () => void }) => (
  <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface-dim/80 backdrop-blur-xl border-b border-white/5 md:pl-72">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden border border-outline-variant cursor-pointer hover:opacity-80 transition-opacity" onClick={onProfile}>
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User avatar" className="w-full h-full object-cover" />
      </div>
      <h1 className="font-display font-black text-secondary-container tracking-tighter text-xl">AUTO-SCAN AI</h1>
    </div>
    <button className="p-2 text-on-surface-variant hover:bg-white/5 rounded-full transition-colors">
      <Settings size={20} />
    </button>
  </header>
);

const Sidebar = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => {
  const menuItems = [
    { id: 'garage', label: 'Garage', icon: Car },
    { id: 'health', label: 'Vehicle Health', icon: LayoutDashboard },
    { id: 'history', label: 'Maintenance Logs', icon: History },
    { id: 'diagnostic', label: 'Diagnostic History', icon: Search },
    { id: 'support', label: 'Expert Support', icon: Headset },
  ];

  return (
    <aside className="hidden md:flex fixed top-0 left-0 h-full w-72 flex-col p-6 bg-surface-container border-r border-white/5 z-50">
      <div className="mb-8 pt-4">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-full overflow-hidden border border-outline-variant bg-surface-container-highest">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User avatar" className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="font-display font-bold text-secondary-container leading-tight">Diagnostic Technician</h3>
            <p className="text-xs text-on-surface-variant font-display tracking-wider">GARAGE ID: 8829-X</p>
          </div>
        </div>
        <h2 className="text-xl font-display font-black text-on-surface tracking-tight uppercase">AUTO-SCAN AI</h2>
      </div>
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as View)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-display text-sm ${
              currentView === item.id 
                ? 'bg-secondary-container/20 text-secondary-container font-bold' 
                : 'text-on-surface-variant hover:bg-white/5 hover:text-on-surface'
            }`}
          >
            <item.icon size={18} />
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
};

const BottomNav = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => {
  const tabs: { id: View; label: string; icon: any }[] = [
    { id: 'garage', label: 'Garage', icon: Car },
    { id: 'scan', label: 'Scan', icon: Camera },
    { id: 'fluids', label: 'Fluids', icon: Droplets },
    { id: 'chat', label: 'AI Chat', icon: MessageSquare },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-surface-container/90 backdrop-blur-2xl border-t border-white/10">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setView(tab.id)}
          className={`flex flex-col items-center gap-1 transition-all border-none bg-none p-0 ${
            currentView === tab.id ? 'text-secondary-container' : 'text-on-surface-variant'
          }`}
        >
          <div className={`p-1 rounded-md transition-colors ${currentView === tab.id ? 'bg-secondary-container/10' : ''}`}>
            <tab.icon size={20} strokeWidth={currentView === tab.id ? 2.5 : 2} />
          </div>
          <span className="text-[10px] font-display font-bold uppercase tracking-wider">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

// --- Views ---

const GarageView = () => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="max-w-7xl mx-auto"
  >
    <header className="mb-8 flex justify-between items-end">
      <div>
        <h2 className="text-3xl font-display font-bold text-on-surface mb-2">My Garage</h2>
        <p className="text-on-surface-variant">Manage your registered vehicles and run diagnostics.</p>
      </div>
      <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-surface-container-high border border-outline-variant rounded-lg hover:bg-surface-container-highest transition-colors font-display text-xs font-bold tracking-widest text-on-surface">
        <History size={14} /> FILTER
      </button>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {VEHICLES.map((v) => (
        <motion.article 
          key={v.id}
          whileHover={{ y: -4 }}
          className={`glass-panel rounded-2xl overflow-hidden relative group transition-all duration-300 ${v.active ? 'border-secondary-container/30 ring-1 ring-secondary-container/10' : ''}`}
        >
          <div className="absolute top-4 right-4 z-10">
            <span className={`px-2 py-1 rounded-full text-[10px] font-display font-black tracking-widest backdrop-blur-md flex items-center gap-1 border ${
              v.status === 'ATTENTION' ? 'bg-error/20 text-error border-error/30' : 'bg-primary/20 text-primary border-primary/30'
            }`}>
              {v.status === 'ATTENTION' && <AlertTriangle size={10} className="animate-pulse" />}
              {v.status === 'OPTIMAL' && <CheckCircle2 size={10} />}
              {v.status}
            </span>
          </div>
          
          <div className="h-48 relative overflow-hidden bg-surface-container-lowest">
            <div className="absolute inset-0 bg-gradient-to-t from-surface-dim to-transparent z-10" />
            <img src={v.image} alt={v.name} className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
          </div>

          <div className="p-6 pt-0 relative z-20 -mt-10">
            <div className="bg-surface-dim/90 backdrop-blur-md rounded-xl p-4 border border-outline-variant shadow-xl mb-4 group-hover:border-secondary-container/30 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-display font-bold text-on-surface group-hover:text-secondary-container transition-colors">{v.name}</h3>
                  <p className="text-xs text-on-surface-variant font-medium mt-1">{v.sub}</p>
                </div>
                <span className="font-display font-black text-3xl text-outline-variant opacity-30 group-hover:opacity-100 transition-opacity">{v.id}</span>
              </div>
              
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-outline-variant/30">
                <div>
                  <p className="text-[10px] font-display font-black text-on-surface-variant mb-1 uppercase tracking-widest">ENGINE</p>
                  <div className={`flex items-center gap-1 text-sm font-bold ${v.engine === 'Low' ? 'text-error' : 'text-primary'}`}>
                    <Droplets size={12} fill="currentColor" /> {v.engine}
                  </div>
                </div>
                <div className="border-l border-outline-variant/30 pl-2">
                  <p className="text-[10px] font-display font-black text-on-surface-variant mb-1 uppercase tracking-widest">CHASSIS</p>
                  <div className="flex items-center gap-1 text-sm font-bold text-primary">
                    <Disc size={12} /> {v.chassis}
                  </div>
                </div>
                <div className="border-l border-outline-variant/30 pl-2">
                  <p className="text-[10px] font-display font-black text-on-surface-variant mb-1 uppercase tracking-widest">ELECTRONICS</p>
                  <div className="flex items-center gap-1 text-sm font-bold text-primary">
                    <History size={12} /> {v.electronics}
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full py-3 bg-secondary-container hover:bg-blue-600 text-on-secondary-container rounded-lg font-display font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/40">
              <Camera size={16} /> QUICK SCAN
            </button>
          </div>
        </motion.article>
      ))}

      <button className="glass-panel border-dashed border-2 border-outline-variant/50 rounded-2xl flex flex-col items-center justify-center py-12 hover:border-secondary-container/50 hover:bg-secondary-container/5 transition-all group min-h-[400px]">
        <div className="w-16 h-16 rounded-full bg-surface-container hov:bg-secondary-container/20 flex items-center justify-center text-on-surface-variant group-hover:text-secondary-container transition-colors mb-4">
          <Plus size={32} />
        </div>
        <h3 className="font-display font-bold text-lg text-on-surface">Add New Vehicle</h3>
        <p className="text-sm text-on-surface-variant text-center max-w-[200px] mt-2">Connect via OBD2 or enter VIN manually.</p>
      </button>
    </div>
  </motion.div>
);

const ScanView = () => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }}
    className="h-full flex flex-col relative"
  >
    <div className="absolute inset-0 bg-surface-dim z-0">
      <img src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&q=80&w=1200" alt="Engine Scan" className="w-full h-full object-cover grayscale opacity-40 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
      <motion.div 
        animate={{ y: [0, 400, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        className="absolute top-0 left-0 w-full h-[1px] bg-secondary-container shadow-[0_0_15px_3px_rgba(74,142,255,0.8)] z-10"
      />
    </div>

    <div className="relative z-20 flex-1 flex flex-col p-6 pt-12">
      <div className="mx-auto bg-surface-container-high/80 backdrop-blur-md border border-outline-variant/50 rounded-full px-6 py-3 flex items-center gap-3 shadow-2xl">
        <Camera size={20} className="text-secondary-container animate-pulse" />
        <span className="font-display font-bold text-on-surface tracking-tight">ANALYZING ENGINE COMPONENTS...</span>
      </div>

      <div className="flex-1 relative">
        <motion.div 
          animate={{ x: [0, 5, 0], y: [0, 3, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-[25%] left-[20%] w-24 h-24 border-2 border-secondary-container bg-secondary-container/10 rounded-lg flex flex-col justify-end p-2"
        >
          <span className="text-[8px] font-display font-black bg-secondary-container px-1 py-0.5 rounded w-fit text-on-secondary-container">OIL CAP 98%</span>
        </motion.div>

        <motion.div 
          animate={{ x: [0, -4, 0], y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-[45%] right-[15%] w-32 h-24 border-2 border-primary bg-primary/10 rounded-lg flex flex-col justify-end p-2"
        >
          <span className="text-[8px] font-display font-black bg-primary px-1 py-0.5 rounded w-fit text-on-primary">COOLANT RES 92%</span>
        </motion.div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-64 h-64 border border-on-surface-variant/20 rounded-full flex items-center justify-center">
            <div className="w-1 h-8 bg-on-surface/30 absolute top-0" />
            <div className="w-1 h-8 bg-on-surface/30 absolute bottom-0" />
            <div className="w-8 h-1 bg-on-surface/30 absolute left-0" />
            <div className="w-8 h-1 bg-on-surface/30 absolute right-0" />
            <div className="w-3 h-3 bg-secondary-container rounded-full" />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-6 pb-24 md:pb-8">
        <div className="flex gap-4">
          <div className="glass-panel border-white/5 rounded-xl px-6 py-2 flex flex-col items-center min-w-[100px]">
            <span className="text-[10px] font-display font-black text-on-surface-variant/60 tracking-widest uppercase">temp</span>
            <span className="text-2xl font-display font-bold text-secondary-container tracking-tighter">84°C</span>
          </div>
          <div className="glass-panel border-white/5 rounded-xl px-6 py-2 flex flex-col items-center min-w-[100px]">
            <span className="text-[10px] font-display font-black text-on-surface-variant/60 tracking-widest uppercase">illum</span>
            <span className="text-2xl font-display font-bold text-secondary-container tracking-tighter">420lx</span>
          </div>
        </div>

        <motion.button 
          whileTap={{ scale: 0.9 }}
          className="w-20 h-20 rounded-full bg-surface-container-high border-2 border-secondary-container p-2 shadow-2xl relative group"
        >
          <div className="absolute inset-0 rounded-full bg-secondary-container blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
          <div className="w-full h-full rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container relative z-10">
            <Camera size={32} fill="currentColor" />
          </div>
        </motion.button>
      </div>
    </div>
  </motion.div>
);

const FluidView = () => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto"
  >
    <div className="flex-1 bg-surface-container rounded-2xl border border-outline-variant overflow-hidden relative min-h-[500px]">
      <header className="p-6 border-b border-white/5 flex justify-between items-center absolute top-0 w-full z-10 bg-surface-container/60 backdrop-blur-md">
        <div>
          <h2 className="text-2xl font-display font-bold text-on-surface">Fluid Guide</h2>
          <p className="text-sm text-on-surface-variant">Interactive Engine Bay - V8 Twin Turbo</p>
        </div>
        <div className="bg-surface-dim rounded-full p-1 border border-outline-variant flex gap-1">
          <button className="px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-display font-black tracking-widest uppercase">Top View</button>
          <button className="px-4 py-1 rounded-full text-on-surface-variant text-xs font-display font-black tracking-widest uppercase border-none bg-none">Isometric</button>
        </div>
      </header>

      <div className="h-full relative bg-[#0a1118]">
        <img src="https://images.unsplash.com/photo-1541899481282-d53b66928e4?auto=format&fit=crop&q=80&w=1200" alt="Engine Bay Map" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity grayscale" />
        
        {/* Hotspots */}
        <div className="absolute top-[45%] left-[55%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 group">
          <div className="w-12 h-12 rounded-full border-2 border-secondary-container bg-secondary-container/20 group-hover:bg-secondary-container/40 transition-colors flex items-center justify-center hotspot-pulse backdrop-blur-md text-secondary-container shadow-2xl">
            <Droplets size={24} fill="currentColor" />
          </div>
          <span className="bg-surface-container-high px-4 py-1 rounded-full border border-outline-variant text-[10px] font-display font-black uppercase text-on-surface tracking-widest shadow-lg">Engine Oil</span>
        </div>

        <div className="absolute top-[25%] left-[30%] -translate-x-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity">
          <div className="w-10 h-10 rounded-full border border-outline-variant bg-surface-dim/80 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:border-primary hover:text-primary transition-colors">
            <Thermometer size={18} />
          </div>
        </div>

        <div className="absolute top-[70%] left-[25%] -translate-x-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity">
          <div className="w-10 h-10 rounded-full border border-outline-variant bg-surface-dim/80 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:border-error hover:text-error transition-colors">
            <AlertTriangle size={18} />
          </div>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-surface-dim/40 pointer-events-none" />
      </div>
    </div>

    <aside className="w-full lg:w-96 flex flex-col gap-6">
      <div className="glass-panel-active rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary-container to-transparent opacity-60" />
        <div className="flex items-center gap-5 mb-8">
          <div className="w-16 h-16 rounded-xl bg-secondary-container/10 border border-secondary-container flex items-center justify-center text-secondary-container shadow-2xl shadow-blue-500/10">
            <Droplets size={32} fill="currentColor" />
          </div>
          <div>
            <h3 className="text-2xl font-display font-bold text-on-surface">Engine Oil</h3>
            <span className="mt-1 inline-block px-2 py-0.5 bg-primary-container text-on-primary-container text-[10px] font-display font-black uppercase tracking-widest rounded transition-all">low level</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-surface-dim/50 p-4 rounded-xl border border-outline-variant/30 flex flex-col gap-1">
            <span className="text-[10px] font-display font-black text-on-surface-variant uppercase tracking-widest">type</span>
            <span className="font-bold text-on-surface">5W-30 Synth</span>
          </div>
          <div className="bg-surface-dim/50 p-4 rounded-xl border border-outline-variant/30 flex flex-col gap-1">
            <span className="text-[10px] font-display font-black text-on-surface-variant uppercase tracking-widest">capacity</span>
            <span className="font-bold text-on-surface">4.2L Total</span>
          </div>
        </div>

        <div className="mb-0">
          <div className="flex justify-between items-end mb-3">
            <span className="text-[10px] font-display font-black text-on-surface-variant uppercase tracking-widest">current volume</span>
            <span className="text-4xl font-display font-black text-secondary-container tracking-tighter">1.8L</span>
          </div>
          <div className="h-4 bg-surface-dim rounded-full overflow-hidden border border-outline-variant/30 relative">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '40%' }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-error relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(0,0,0,0.5) 5px, rgba(0,0,0,0.5) 10px)' }} />
            </motion.div>
          </div>
          <div className="flex items-center gap-2 mt-4 text-error text-[12px] font-medium p-3 bg-error/5 rounded-lg border border-error/10">
            <AlertTriangle size={14} />
            Action Required: Add 2.4L to reach optimal level.
          </div>
        </div>

        <motion.button 
          whileTap={{ scale: 0.98 }}
          className="w-full bg-secondary-container hover:bg-blue-600 text-on-secondary-container font-display font-bold py-4 rounded-xl mt-8 flex items-center justify-center gap-3 shadow-xl shadow-blue-900/20 transition-all border-none"
        >
          <PlayCircle size={20} /> PLAY ANIMATION
        </motion.button>
      </div>

      <div className="bg-surface-container rounded-2xl border border-outline-variant p-6 shadow-xl">
        <h4 className="font-display font-bold text-lg text-on-surface mb-6 flex items-center gap-3">
          <Fuel size={18} className="text-on-surface-variant" /> Refill Instructions
        </h4>
        <ul className="space-y-6 border-l border-outline-variant/30 pl-4 ml-2">
          {[
            'Ensure engine is cool before opening the cap.',
            'Locate the yellow cap labeled \'Engine Oil\' as indicated on the map.',
            'Pour fluid slowly, checking dipstick periodically.'
          ].map((step, i) => (
            <li key={i} className="relative text-sm text-on-surface-variant font-medium leading-relaxed">
              <div className={`absolute -left-[21px] top-1.5 w-2 h-2 rounded-full ${i === 0 ? 'bg-secondary-container shadow-[0_0_8px_rgba(74,142,255,0.6)]' : 'bg-outline-variant'}`} />
              {step}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  </motion.div>
);

const ChatView = () => {
  const [messages, setMessages] = useState([
    { type: 'user', content: 'What type of oil does my 2021 Porsche 911 take, and how much?' },
    { 
      type: 'ai', 
      content: 'For your 2021 Porsche 911, the oil reservoir needs exactly 4.2 liters of 5W-30 full synthetic.',
      suggestion: { title: 'Oil Replacement Guide', desc: 'Step-by-step procedure', icon: Droplets }
    }
  ]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto h-full flex flex-col h-[calc(100vh-10rem)] md:h-[calc(100vh-8rem)]"
    >
      <div className="flex-1 overflow-y-auto px-4 pb-8 space-y-6 hide-scrollbar">
        <div className="flex justify-center mb-10 mt-4">
          <span className="font-display font-black text-[10px] tracking-widest text-on-surface-variant bg-surface-container-high px-4 py-1 rounded-full border border-outline-variant/30 uppercase">Today, 10:42 am</span>
        </div>

        {messages.map((msg, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: msg.type === 'user' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex gap-3 max-w-[85%] ${msg.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border ${
                msg.type === 'user' ? 'bg-surface-container-high border-outline-variant' : 'bg-secondary-container/20 border-secondary-container text-secondary-container'
              }`}>
                {msg.type === 'user' ? <User size={20} /> : <MessageSquare size={20} fill="currentColor" />}
              </div>
              <div className={`p-5 rounded-2xl shadow-xl relative overflow-hidden ${
                msg.type === 'user' 
                  ? 'bg-surface-container-highest border border-outline-variant/50 rounded-tr-none' 
                  : 'bg-surface-container border border-outline-variant/30 rounded-tl-none'
              }`}>
                {msg.type === 'ai' && (
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-display font-black text-[10px] tracking-widest text-secondary-container transition-colors uppercase">master mechanic ai</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary-container animate-pulse" />
                  </div>
                )}
                <p className="text-on-surface leading-relaxed">{msg.content}</p>
                
                {msg.suggestion && (
                  <div className="mt-4 p-4 bg-surface-dim border border-outline-variant/50 rounded-xl flex items-center justify-between group cursor-pointer hover:border-secondary-container/50 transition-all shadow-lg active:scale-[0.98]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-surface-container-high border border-outline-variant/30 flex items-center justify-center text-primary group-hover:bg-secondary-container/10 group-hover:text-secondary-container transition-colors">
                        <msg.suggestion.icon size={20} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-on-surface group-hover:text-secondary-container transition-colors">{msg.suggestion.title}</span>
                        <span className="text-xs text-on-surface-variant font-medium">{msg.suggestion.desc}</span>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-on-surface-variant group-hover:text-secondary-container transition-colors" />
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6">
        <div className="flex gap-2 mb-6 overflow-x-auto hide-scrollbar whitespace-nowrap min-h-[46px]">
          {['Check Coolant', 'Maintenance History', 'Speak to Human'].map(chip => (
            <button key={chip} className="px-4 py-2 bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/30 rounded-lg text-sm text-on-surface transition-all active:scale-95 border-none">
              {chip}
            </button>
          ))}
        </div>
        <div className="relative group">
          <input 
            type="text" 
            placeholder="Describe issue or ask a question..." 
            className="w-full bg-surface-container border border-outline-variant/50 rounded-full py-4 pl-12 pr-14 text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-secondary-container ring-0 transition-all shadow-inner"
          />
          <button className="absolute left-3 top-1/2 -translate-y-1/2 p-2 text-on-surface-variant/60 hover:text-on-surface border-none bg-none">
            <Plus size={20} />
          </button>
          <button className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shadow-lg hover:bg-blue-600 active:scale-90 transition-all border-none">
            <Send size={18} fill="currentColor" />
          </button>
        </div>
        <p className="text-center text-[10px] text-on-surface-variant/50 font-medium mt-3 px-8">MASTER MECHANIC AI CAN MAKE MISTAKES. VERIFY CRITICAL SPECS.</p>
      </div>
    </motion.div>
  );
};

const ProfileView = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="max-w-md mx-auto"
  >
    <div className="glass-panel-active rounded-2xl p-10 flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-40" />
      <div className="w-32 h-32 rounded-full border-4 border-secondary-container p-1 shadow-2xl relative mb-8">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full rounded-full bg-surface-container-high" />
        <div className="absolute bottom-1 right-1 w-8 h-8 bg-secondary-container rounded-full border-4 border-surface-container flex items-center justify-center text-on-secondary-container shadow-xl">
          <Settings size={14} />
        </div>
      </div>
      <h2 className="text-2xl font-display font-black text-on-surface tracking-tight uppercase">Diagnostic Technician</h2>
      <p className="font-display font-medium text-xs text-secondary-container tracking-widest mt-1 opacity-80 uppercase">Garage-ID: 8829-X</p>
      
      <div className="w-full space-y-3 mt-12 pb-6 border-b border-white/5">
        {[
          { label: 'Name', val: 'Andrews Franco' },
          { label: 'Link', val: 'operator@garage.net' },
          { label: 'Access', val: 'Level 4 Administrator' }
        ].map(item => (
          <div key={item.label} className="flex justify-between items-center py-1">
            <span className="text-[10px] font-display font-black text-on-surface-variant uppercase tracking-widest">{item.label}</span>
            <span className="text-sm font-medium text-on-surface">{item.val}</span>
          </div>
        ))}
      </div>

      <div className="w-full grid grid-cols-2 gap-4 mt-8">
        <button className="py-3 px-4 bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/30 rounded-xl text-xs font-display font-black tracking-widest uppercase transition-all border-none">Preferences</button>
        <button className="py-3 px-4 bg-error/10 hover:bg-error/20 border border-error/20 rounded-xl text-xs font-display font-black tracking-widest uppercase text-error transition-all border-none">Kill Session</button>
      </div>
    </div>
  </motion.div>
);

// --- Main App Component ---

export default function App() {
  const [currentView, setView] = useState<View>('garage');

  const renderView = () => {
    switch(currentView) {
      case 'garage': return <GarageView />;
      case 'scan': return <ScanView />;
      case 'fluids': return <FluidView />;
      case 'chat': return <ChatView />;
      case 'profile': return <ProfileView />;
      default: return <GarageView />;
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0 md:pl-72 flex flex-col font-sans">
      <TopAppBar onProfile={() => setView('profile')} />
      <Sidebar currentView={currentView} setView={setView} />
      
      <main className="flex-1 px-6 pt-24 md:pt-12 pb-6 w-full max-w-7xl mx-auto overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav currentView={currentView} setView={setView} />
    </div>
  );
}
