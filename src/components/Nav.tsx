import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, User, Code2, Mail, Terminal } from 'lucide-react';

const LINKS = [
  { label: 'Home',     path: '/',         icon: Home  },
  { label: 'About',   path: '/about',    icon: User  },
  { label: 'Projects',path: '/projects', icon: Code2 },
  { label: 'Contact', path: '/contact',  icon: Mail  },
];

const Nav: React.FC = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const active = (p: string) => location.pathname === p;

  const navBg = scrolled
    ? 'rgba(6,9,18,0.92)'
    : 'rgba(6,9,18,0.6)';

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: navBg,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid rgba(139,92,246,0.12)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>

          {/* Logo */}
          <button onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'none', border: 'none', cursor: 'pointer' }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'linear-gradient(135deg, #7C3AED, #4F46E5)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 12px rgba(124,58,237,0.4)',
            }}>
              <Terminal size={15} color="#fff" />
            </div>
            <span style={{
              fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
              fontSize: 15, letterSpacing: '-0.02em', color: '#F8FAFC',
            }}>
              SHERVIN<span style={{ color: '#8B5CF6' }}>_J</span>

            </span>
          </button>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden md:flex">
            {LINKS.map(link => {
              const isActive = active(link.path);
              return (
                <button key={link.path} onClick={() => navigate(link.path)} style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '6px 14px', borderRadius: 8,
                  fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: 13,
                  color: isActive ? '#A78BFA' : 'rgba(248,250,252,0.55)',
                  background: isActive ? 'rgba(139,92,246,0.12)' : 'transparent',
                  border: isActive ? '1px solid rgba(139,92,246,0.25)' : '1px solid transparent',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}>
                  <link.icon size={13} />
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right: status + mobile toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '4px 10px', borderRadius: 20,
              background: 'rgba(16,185,129,0.08)',
              border: '1px solid rgba(16,185,129,0.2)',
              fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#10B981',
            }} className="hidden md:flex">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', animation: 'blink 2s ease-in-out infinite' }} />
              ONLINE
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(o => !o)}
              className="flex md:hidden"
              style={{
                width: 36, height: 36, borderRadius: 8, background: 'rgba(139,92,246,0.1)',
                border: '1px solid rgba(139,92,246,0.2)', cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5,
              }}
            >
              {[0,1,2].map(i => (
                <span key={i} style={{
                  display: 'block', width: 18, height: 1.5, background: '#8B5CF6', borderRadius: 1,
                  transition: 'all 0.2s',
                  transform: menuOpen && i===0 ? 'rotate(45deg) translate(4.5px,4.5px)' : menuOpen && i===2 ? 'rotate(-45deg) translate(4.5px,-4.5px)' : 'none',
                  opacity: menuOpen && i===1 ? 0 : 1,
                }} />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div style={{
            borderTop: '1px solid rgba(139,92,246,0.1)',
            background: 'rgba(6,9,18,0.98)',
            padding: '0.75rem 1.5rem',
          }} className="md:hidden">
            {LINKS.map(link => {
              const isActive = active(link.path);
              return (
                <button key={link.path} onClick={() => navigate(link.path)} style={{
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                  padding: '10px 12px', borderRadius: 8, marginBottom: 4,
                  fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: 14,
                  color: isActive ? '#A78BFA' : 'rgba(248,250,252,0.6)',
                  background: isActive ? 'rgba(139,92,246,0.1)' : 'transparent',
                  border: 'none', cursor: 'pointer', textAlign: 'left',
                }}>
                  <link.icon size={15} />
                  {link.label}
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
};

export default Nav;
