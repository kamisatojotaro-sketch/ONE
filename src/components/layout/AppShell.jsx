import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { 
  Home, Gamepad2, Film, Music, Tv, BookOpen, Settings, Sun, Moon, Menu, X 
} from 'lucide-react';
import TimerAlarmOverlay from '../timer/TimerAlarmOverlay';
import { FloatingMiniPlayer } from '../music/FloatingMiniPlayer';

export default function AppShell({ children }) {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/games', label: 'Games', icon: Gamepad2 },
    { to: '/movies', label: 'Movies', icon: Film },
    { to: '/anime', label: 'Anime', icon: Tv },
    { to: '/music', label: 'Music', icon: Music },
    { to: '/notes', label: 'Notes', icon: BookOpen },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-dvh bg-[var(--bg-base)] text-[var(--text-primary)] overflow-hidden">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 border-r border-[var(--border-default)] bg-[var(--bg-surface)] pt-8 pb-4 px-4 h-full z-10 shrink-0">
        <div className="mb-10 px-4">
          <Link to="/" className="inline-block group cursor-pointer" title="Go to Home">
            <h1 data-one-brand-logo className="font-serif text-3xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors inline-block leading-none">
              ONE<span className="text-[var(--text-accent)] font-cursive text-4xl leading-none">.</span>
            </h1>
            <p className="font-cursive text-[var(--text-muted)] mt-1 text-lg">softly tracked</p>
          </Link>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              data-sidebar-nav-item
              data-nav-to={item.to}
              className={({ isActive }) => `
                flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer
                ${isActive 
                  ? 'bg-[var(--accent-primary)] text-white font-medium shadow-sm' 
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]'}
              `}
            >
              <item.icon size={20} strokeWidth={2} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-4 border-t border-[var(--border-subtle)]">
          <button
            onClick={toggleTheme}
            className="flex w-full items-center space-x-3 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-all duration-200 cursor-pointer"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
            <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative h-full overflow-y-auto flex flex-col">
        {/* Mobile Top Header */}
        <header className="md:hidden sticky top-0 z-40 flex items-center justify-between px-3 py-2.5 bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border-default)]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 -ml-1 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer touch-manipulation"
            >
              <Menu size={20} />
            </button>
            <Link to="/" className="flex items-center gap-1.5 cursor-pointer touch-manipulation" title="Go to Home">
              <h1 data-one-brand-logo className="font-serif text-2xl font-bold text-[var(--text-primary)] inline-block leading-none">
                ONE<span className="text-[var(--text-accent)] font-cursive text-3xl leading-none">.</span>
              </h1>
              <span className="font-cursive text-xs text-[var(--text-muted)] mt-1">softly tracked</span>
            </Link>
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-colors cursor-pointer touch-manipulation"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        {/* Background Decorative Gradient */}
        <div 
          className="absolute top-0 left-0 right-0 h-[40vh] z-0 opacity-40 pointer-events-none"
          style={{ background: 'var(--bg-hero-gradient)' }}
        />
        
        <div className="relative z-10 flex-1 p-3.5 sm:p-6 md:p-10 max-w-7xl w-full mx-auto pb-8 md:pb-10">
          {children}
        </div>
        {/* Guaranteed clearance spacer for fixed mobile bottom navigation */}
        <div className="h-20 md:hidden shrink-0" aria-hidden="true" />
      </main>

      {/* Mobile Slide-Out Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-[70] flex bg-black/50 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="w-64 max-w-[80vw] h-full bg-[var(--bg-surface)] border-r border-[var(--border-default)] p-5 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between mb-8">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-block cursor-pointer"
              >
                <div className="font-serif text-3xl font-bold text-[var(--text-primary)] leading-none">
                  ONE<span className="text-[var(--text-accent)] font-cursive text-4xl leading-none">.</span>
                </div>
                <p className="font-cursive text-[var(--text-muted)] mt-1 text-base">softly tracked</p>
              </Link>
              <button
                type="button"
                data-sfx="close"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] cursor-pointer touch-manipulation"
              >
                <X size={20} />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) => `
                    flex items-center space-x-3 px-4 py-3 rounded-xl transition-all cursor-pointer touch-manipulation
                    ${isActive
                      ? 'bg-[var(--accent-primary)] text-white font-medium shadow-sm'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]'}
                  `}
                >
                  <item.icon size={20} strokeWidth={2} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div className="mt-auto pt-4 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center space-x-3 px-4 py-3 rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] cursor-pointer touch-manipulation"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
                <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 min-h-14 pb-[env(safe-area-inset-bottom)] bg-[var(--bg-surface)]/95 backdrop-blur-md border-t border-[var(--border-default)] z-40 shadow-lg pointer-events-auto">
        <div className="flex justify-around items-center h-14 px-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              data-sidebar-nav-item
              data-nav-to={item.to}
              className={({ isActive }) => `
                flex flex-col items-center justify-center flex-1 py-1.5 px-0.5 rounded-lg transition-all touch-manipulation cursor-pointer
                ${isActive ? 'text-[var(--accent-primary)] font-bold' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}
              `}
            >
              {({ isActive }) => (
                <>
                  <item.icon size={19} strokeWidth={isActive ? 2.5 : 2} />
                  <span className="text-[9px] sm:text-[10px] tracking-tight mt-0.5 font-medium leading-none">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Global Floating Bottom-Left Mini Music Player */}
      <FloatingMiniPlayer />

      {/* Global Full-Screen Alarm Overlay */}
      <TimerAlarmOverlay />
    </div>
  );
}
