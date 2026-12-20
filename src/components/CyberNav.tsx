import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, User, Code, BookOpen, MessageSquare, Terminal } from 'lucide-react';

interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  shortcode: string;
}

const navItems: NavItem[] = [
  { label: 'Home',     path: '/',         icon: Home,          shortcode: '~/'       },
  { label: 'About',   path: '/about',    icon: User,          shortcode: 'about'    },
  { label: 'Projects',path: '/projects', icon: Code,          shortcode: 'projects' },
  { label: 'Blog',    path: '/blog',     icon: BookOpen,      shortcode: 'blog'     },
  { label: 'Contact', path: '/contact',  icon: MessageSquare, shortcode: 'contact'  },
];

const CyberNav: React.FC = () => {
  const navigate   = useNavigate();
  const location   = useLocation();
  const [scrolled, setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 ${
          scrolled
            ? 'bg-[#05050c]/95 backdrop-blur-xl border-b border-[#00ff41]/10 shadow-[0_4px_24px_rgba(0,255,65,0.05)]'
            : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-14">

            {/* Logo */}
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 group"
              aria-label="Go to home"
            >
              <div className="w-7 h-7 border border-[#00ff41]/40 bg-[#00ff41]/5 flex items-center justify-center rounded text-[#00ff41] group-hover:bg-[#00ff41]/12 group-hover:shadow-[0_0_10px_rgba(0,255,65,0.25)] transition-all duration-200">
                <Terminal size={13} />
              </div>
              <span className="font-orbitron text-xs font-bold tracking-widest text-[#00ff41] hidden sm:block">
                SHERVIN<span className="text-[#00e5ff]">_J</span>
              </span>
            </button>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const Icon   = item.icon;
                const active = isActive(item.path);
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-terminal tracking-wider transition-all duration-200 ${
                      active
                        ? 'text-[#00ff41] bg-[#00ff41]/8 border border-[#00ff41]/25'
                        : 'text-white/40 hover:text-[#00ff41]/80 hover:bg-[#00ff41]/5 border border-transparent hover:border-[#00ff41]/15'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {active && <span className="absolute left-0 top-0 bottom-0 w-px bg-[#00ff41] rounded-l" />}
                    <Icon size={11} />
                    <span>{item.label}</span>
                    {active && <span className="absolute -bottom-px left-2 right-2 h-px bg-[#00ff41]/35" />}
                  </button>
                );
              })}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-1.5 text-[10px] font-terminal text-[#00ff41]/40 border border-[#00ff41]/8 px-2 py-1 rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse" />
                ONLINE
              </div>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1 rounded border border-[#00ff41]/15 bg-[#00ff41]/4 hover:bg-[#00ff41]/10 transition-all"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
              >
                <span className={`w-4 h-px bg-[#00ff41] transition-all ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                <span className={`w-4 h-px bg-[#00ff41] transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
                <span className={`w-4 h-px bg-[#00ff41] transition-all ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden bg-[#05050c]/98 backdrop-blur-xl border-t border-[#00ff41]/10">
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => {
                const Icon   = item.icon;
                const active = isActive(item.path);
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm font-terminal tracking-wide transition-all ${
                      active
                        ? 'text-[#00ff41] bg-[#00ff41]/8 border border-[#00ff41]/20'
                        : 'text-white/40 hover:text-[#00ff41] hover:bg-[#00ff41]/5'
                    }`}
                  >
                    <Icon size={13} />
                    <span>{item.label}</span>
                    <span className="ml-auto text-[10px] text-[#00ff41]/25">/{item.shortcode}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default CyberNav;
