import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../hooks/useAuth';
import { Sun, Moon, LayoutDashboard, X, Home, Sparkles, Layers, Star, CreditCard, ShieldCheck, ArrowRight } from 'lucide-react';
import { buildSignInUrl, buildRegisterUrl } from '../../utils/authSession';

export default function Navbar({ onOpenAuth }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isLight, toggleTheme } = useTheme();
  const { session, role, getRoleLanding, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleSignIn = () => {
    navigate(buildSignInUrl({ ref: 'navbar', mode: 'enterprise' }));
  };

  const handleRegister = () => {
    navigate(buildRegisterUrl({ ref: 'navbar', mode: 'new-company' }));
  };

  const handleDashboardClick = () => {
    const landing = getRoleLanding ? getRoleLanding(role) : '/dashboard';
    navigate(landing);
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const NAV_SECTIONS = [
    { id: 'top', label: 'Overview', icon: Home },
    { id: 'automation-hub', label: 'Automation', icon: Sparkles },
    { id: 'product-suite', label: 'Product Suite', icon: Layers },
    { id: 'customer-stories', label: 'Customer Stories', icon: Star },
    { id: 'pricing', label: 'Pricing', icon: CreditCard },
    { id: 'trusted-leaders', label: 'Trusted By', icon: ShieldCheck },
  ];

  return (
    <header id="main-nav" className="hero-nav fixed top-0 left-0 right-0 z-50 h-[56px] sm:h-[68px] glass-nav will-change-transform transition-colors duration-300">
      <div className="max-w-[1340px] h-full mx-auto px-3 sm:px-10 flex items-center justify-between relative">

        {/* Left Side Navigation Links (hidden on mobile, visible on tablet/desktop) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          <a
            href="#automation-hub"
            onClick={(e) => { e.preventDefault(); scrollToSection('automation-hub'); }}
            className={`text-[13px] md:text-[14px] font-light transition-colors duration-200 tracking-wide ${isLight ? 'text-gray-700 hover:text-black' : 'text-white/85 hover:text-white'
              }`}
          >
            Automation
          </a>
          <a
            href="#product-suite"
            onClick={(e) => { e.preventDefault(); scrollToSection('product-suite'); }}
            className={`text-[13px] md:text-[14px] font-light transition-colors duration-200 tracking-wide ${isLight ? 'text-gray-700 hover:text-black' : 'text-white/85 hover:text-white'
              }`}
          >
            Product Suite
          </a>
          <a
            href="#customer-stories"
            onClick={(e) => { e.preventDefault(); scrollToSection('customer-stories'); }}
            className={`text-[13px] md:text-[14px] font-light transition-colors duration-200 tracking-wide ${isLight ? 'text-gray-700 hover:text-black' : 'text-white/85 hover:text-white'
              }`}
          >
            Stories
          </a>
          <a
            href="#pricing"
            onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}
            className={`text-[13px] md:text-[14px] font-light transition-colors duration-200 tracking-wide ${isLight ? 'text-gray-700 hover:text-black' : 'text-white/85 hover:text-white'
              }`}
          >
            Pricing
          </a>
        </nav>

        {/* Center: Senti Logo & Brand (Left on mobile, Centered on desktop) */}
        <div
          onClick={handleLogoClick}
          className="md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 flex items-center gap-1.5 sm:gap-2 select-none pointer-events-auto cursor-pointer group shrink-0"
          title="Back to Top"
        >
          <div className="relative w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
            {/* Elegant geometric logo mark */}
            <svg
              className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors duration-300 ${isLight ? 'text-gray-950 group-hover:text-[#FF7A18]' : 'text-white group-hover:text-[#FF7A18]'
                }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L3 7v9l9 6 9-6V7l-9-5z" />
              <path d="M12 22V12" />
              <path d="M12 12L3 7" />
              <path d="M12 12l9-5" />
            </svg>
            <div className="absolute inset-0 bg-[#FF7A18]/20 blur-md rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className={`text-[16px] sm:text-[19px] tracking-[0.06em] font-light transition-colors ${isLight ? 'text-gray-950 group-hover:text-black' : 'text-white group-hover:text-white/90'
            }`}>
            Senti
          </span>
        </div>

        {/* Right Side: Theme Toggle, Dashboard / Sign In / Register Buttons & Minimal Hamburger Icon */}
        <div className="flex items-center gap-2 sm:gap-5">
          {/* Light / Dark Mode Toggle Button (hidden on mobile, available in mobile drawer) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className={`hidden sm:flex w-9 h-9 rounded-full items-center justify-center transition-all duration-300 border active:scale-90 cursor-pointer ${isLight
                ? 'bg-orange-50 border-orange-200 text-[#FF6B00] hover:bg-orange-100 shadow-sm'
                : 'bg-white/10 border-white/20 text-yellow-300 hover:bg-white/20 hover:text-yellow-200'
              }`}
          >
            {isLight ? (
              <Moon className="w-4 h-4 fill-current transition-transform duration-300" />
            ) : (
              <Sun className="w-4 h-4 fill-current transition-transform duration-300" />
            )}
          </button>

          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleDashboardClick}
              className="inline-flex items-center gap-1 sm:gap-2 text-[9.5px] sm:text-xs font-semibold px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-[#FF6B00] hover:bg-[#FF7B18] text-[#0A0505] shadow-[0_2px_12px_rgba(255,107,0,0.35)] transition-all cursor-pointer whitespace-nowrap"
            >
              <LayoutDashboard className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>Go to Dashboard</span>
            </button>
          ) : (
            <>
              {/* Sign In Button */}
              <button
                type="button"
                onClick={handleSignIn}
                className={`inline-flex items-center text-[10px] sm:text-xs font-semibold tracking-wide px-2.5 py-1 sm:px-0 sm:py-0 rounded-full sm:rounded-none border sm:border-0 transition-all duration-200 cursor-pointer whitespace-nowrap ${isLight
                    ? 'border-gray-300 bg-white/80 text-gray-800 hover:text-black sm:bg-transparent sm:text-gray-700'
                    : 'border-white/25 bg-white/10 text-white hover:bg-white/20 sm:bg-transparent sm:text-white/85 sm:hover:text-white'
                  }`}
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={handleRegister}
                className={`hidden sm:inline-flex items-center justify-center text-[11px] font-medium tracking-[0.14em] uppercase px-5 py-1.5 rounded-full border active:scale-95 transition-all duration-200 cursor-pointer ${isLight
                    ? 'text-gray-900 border-gray-300 hover:border-gray-500 hover:bg-black/[0.04]'
                    : 'text-white/95 border-white/25 hover:border-white/60 hover:bg-white/10'
                  }`}
              >
                REGISTER
              </button>
            </>
          )}

          {/* Minimal 2-bar hamburger menu icon */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="p-1.5 flex flex-col justify-center items-end gap-[5px] transition-colors cursor-pointer"
          >
            <span className={`w-5 h-[1.5px] rounded-full transition-transform ${isLight ? 'bg-gray-900' : 'bg-white'}`} />
            <span className={`w-3.5 h-[1.5px] rounded-full transition-transform ${isLight ? 'bg-gray-900' : 'bg-white'}`} />
          </button>
        </div>
      </div>

      {/* Website Sidebar Drawer (Linked to all Website Sections) */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity"
          />

          {/* Slide-over Sidebar */}
          <aside
            className={`fixed top-0 right-0 z-50 h-screen w-[270px] sm:w-[310px] border-l p-5 flex flex-col justify-between shadow-2xl transition-transform duration-200 ${isLight
                ? 'bg-white/95 border-gray-200 text-gray-900'
                : 'bg-[#140605]/95 border-white/10 text-white'
              } backdrop-blur-xl`}
          >
            <div className="space-y-5 overflow-y-auto no-scrollbar">
              {/* Sidebar Header */}
              <div className={`flex items-center justify-between pb-3.5 border-b ${isLight ? 'border-gray-200' : 'border-white/10'}`}>
                <span className="text-sm font-semibold tracking-wide">Navigation</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close sidebar"
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${isLight ? 'hover:bg-gray-100 text-gray-600' : 'hover:bg-white/10 text-gray-300'}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Theme Switcher */}
              <div className={`flex items-center justify-between pb-3.5 border-b ${isLight ? 'border-gray-200' : 'border-white/10'}`}>
                <span className="text-xs font-medium opacity-80">Theme</span>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-medium cursor-pointer ${isLight ? 'bg-orange-50 border-orange-200 text-[#FF6B00]' : 'bg-white/10 border-white/20 text-yellow-300'
                    }`}
                >
                  {isLight ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  <span>{isLight ? 'Dark Mode' : 'Light Mode'}</span>
                </button>
              </div>

              {/* Linked Website Sections */}
              <div className="space-y-1">
                <span className={`text-[10px] font-bold tracking-widest uppercase block px-2 mb-2 ${isLight ? 'text-gray-400' : 'text-gray-500'}`}>
                  Explore Website
                </span>
                {NAV_SECTIONS.map((section) => {
                  const Icon = section.icon;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(section.id);
                      }}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isLight
                          ? 'text-gray-800 hover:bg-orange-50 hover:text-[#FF6B00]'
                          : 'text-white/90 hover:bg-white/10 hover:text-[#FF6B00]'
                        }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[#FF6B00] shrink-0" />
                        <span>{section.label}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 opacity-40" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Bottom Auth Actions */}
            <div className={`pt-4 border-t flex flex-col gap-2 ${isLight ? 'border-gray-200' : 'border-white/10'}`}>
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleDashboardClick();
                  }}
                  className="w-full text-xs uppercase tracking-widest text-center py-2.5 rounded-full bg-[#FF6B00] text-[#0A0505] font-semibold cursor-pointer"
                >
                  Go to Dashboard
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleSignIn();
                    }}
                    className="w-full text-xs uppercase tracking-widest text-center py-2.5 rounded-full bg-[#FF6B00] text-[#0A0505] font-semibold cursor-pointer"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleRegister();
                    }}
                    className={`w-full text-xs uppercase tracking-widest text-center py-2.5 rounded-full border font-medium cursor-pointer ${isLight
                        ? 'border-gray-300 text-gray-900 hover:bg-black/5'
                        : 'border-white/25 text-white hover:bg-white/10'
                      }`}
                  >
                    REGISTER
                  </button>
                </>
              )}
            </div>
          </aside>
        </>
      )}
    </header>
  );
}
