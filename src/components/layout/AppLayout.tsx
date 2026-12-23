import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  Cpu,
  GitPullRequest,
  HelpCircle,
  History,
  Info,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
} from 'lucide-react';
import { useSimulation } from '../../context/SimulationContext';

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPrefix?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Learn the Algorithm', to: '/learn', icon: BookOpen },
  {
    label: 'Interactive Simulator',
    to: '/simulator',
    icon: Cpu,
    matchPrefix: '/simulator',
  },
  { label: 'Resource Request', to: '/request', icon: GitPullRequest },
  { label: 'Practice & Quiz', to: '/quiz', icon: HelpCircle },
  { label: 'Simulation History', to: '/history', icon: History },
  { label: 'About Project', to: '/about', icon: Info },
];

export const AppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeConfig, isConfiguredByUser } = useSimulation();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const renderNavLinks = (isMobile = false) => (
    <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto" aria-label="Main navigation">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.matchPrefix
          ? location.pathname.startsWith(item.matchPrefix)
          : location.pathname === item.to;

        return (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => isMobile && setMobileOpen(false)}
            title={collapsed && !isMobile ? item.label : undefined}
            aria-label={collapsed && !isMobile ? item.label : undefined}
            className={`group flex items-center gap-3 px-3.5 py-2.5 text-sm rounded-full transition-all duration-150 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] active:scale-95 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#1F2937] focus-visible:outline-offset-2 ${
              isActive
                ? 'button--primary font-bold text-[#1F2937]'
                : 'text-[#4B5563] font-semibold hover:bg-[#FFF5F5] hover:text-[#1F2937] hover:shadow-[0_4px_12px_rgba(255,107,107,0.16),inset_0_-2px_0_rgba(31,41,55,0.05)]'
            } ${collapsed && !isMobile ? 'justify-center px-0' : ''}`}
          >
            <Icon
              className={`w-4 h-4 shrink-0 transition-transform duration-150 group-hover:scale-110 ${
                isActive
                  ? 'text-[#1F2937]'
                  : 'text-[#4B5563] group-hover:text-[#C81E1E]'
              }`}
            />
            {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex bg-transparent text-[#1F2937]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-white/95 backdrop-blur-sm transition-all duration-200 shrink-0 sticky top-4 h-[calc(100vh-2rem)] my-4 ml-4 rounded-3xl shadow-[0_10px_30px_rgba(31,41,55,0.08),inset_0_-4px_0_rgba(31,41,55,0.06)] ${
          collapsed ? 'w-[76px]' : 'w-64'
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100">
          {!collapsed && (
            <NavLink
              to="/"
              className="flex items-center gap-3 min-w-0 rounded-2xl focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#1F2937] focus-visible:outline-offset-2"
            >
              <div
                className="w-9 h-9 rounded-2xl flex items-center justify-center text-[#1F2937] shrink-0 shadow-[0_4px_12px_rgba(255,107,107,0.35),inset_0_4px_6px_rgba(255,255,255,0.6),inset_0_-3px_0_rgba(0,0,0,0.08)]"
                style={{
                  background:
                    'radial-gradient(ellipse 60% 45% at 35% 20%, rgba(255, 255, 255, 0.65), transparent 70%), linear-gradient(135deg, #FF6B6B, #FFE66D)',
                }}
              >
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1F2937] truncate">
                  Banker&apos;s Lab
                </p>
                <p className="text-[11px] font-medium text-[#4B5563] truncate">
                  Deadlock Avoidance
                </p>
              </div>
            </NavLink>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-2 rounded-full bg-white text-[#4B5563] hover:text-[#C81E1E] shadow-[0_3px_8px_rgba(31,41,55,0.08),inset_0_-2px_0_rgba(31,41,55,0.06)] transition-transform duration-150 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)] active:scale-90 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#1F2937] focus-visible:outline-offset-2 mx-auto lg:mx-0"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {renderNavLinks(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#1F2937]/35 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white rounded-r-3xl shadow-[0_14px_40px_rgba(31,41,55,0.18),inset_0_-4px_0_rgba(31,41,55,0.06)] flex flex-col h-full z-10">
            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-2xl flex items-center justify-center text-[#1F2937] shadow-[0_4px_12px_rgba(255,107,107,0.35),inset_0_4px_6px_rgba(255,255,255,0.6),inset_0_-3px_0_rgba(0,0,0,0.08)]"
                  style={{
                    background:
                      'radial-gradient(ellipse 60% 45% at 35% 20%, rgba(255, 255, 255, 0.65), transparent 70%), linear-gradient(135deg, #FF6B6B, #FFE66D)',
                  }}
                >
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1F2937]">
                  Banker&apos;s Lab
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-full bg-white text-[#4B5563] hover:text-[#C81E1E] shadow-[0_3px_8px_rgba(31,41,55,0.08),inset_0_-2px_0_rgba(31,41,55,0.06)] active:scale-90 transition-transform focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#1F2937] focus-visible:outline-offset-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderNavLinks(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 mx-4 sm:mx-6 lg:mx-8 mt-4 px-4 sm:px-6 rounded-3xl bg-white/95 backdrop-blur-sm shadow-[0_10px_30px_rgba(31,41,55,0.08),inset_0_-4px_0_rgba(31,41,55,0.06)] sticky top-4 z-30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-full bg-white text-[#1F2937] shadow-[0_3px_8px_rgba(31,41,55,0.08),inset_0_-2px_0_rgba(31,41,55,0.06)] active:scale-90 transition-transform focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#1F2937] focus-visible:outline-offset-2"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-[0.08em] bg-[#FFE66D]/60 text-[#1F2937]">
                  OS Deadlock Avoidance
                </span>
                <span className="hidden sm:inline text-slate-300">/</span>
                <span className="hidden sm:inline text-xs font-semibold text-[#4B5563] truncate">
                  Banker&apos;s Algorithm Interactive Simulator
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <NavLink
              to="/simulator/configure"
              className="button hidden sm:inline-flex items-center gap-2.5 !px-4 !py-1.5 text-xs !text-[#1F2937] hover:!text-[#C81E1E]"
              title="Active system configuration"
            >
              <span
                className={`w-2.5 h-2.5 rounded-full shadow-inner ${
                  isConfiguredByUser ? 'bg-[#4ECDC4]' : 'bg-[#87CEEB]'
                }`}
              />
              <span className="max-w-[180px] truncate font-semibold">{activeConfig.name}</span>
              <span className="font-mono text-[11px] text-[#4B5563]">
                ({activeConfig.processNames.length}P × {activeConfig.resourceNames.length}R)
              </span>
            </NavLink>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-10 max-w-[1400px] w-full mx-auto">
          <motion.div
            key={location.pathname}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: [0.68, -0.55, 0.265, 1.55] }
            }
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};
