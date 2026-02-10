import React from 'react';
import { NavLink, Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col items-center selection:bg-gray-200 selection:text-black">
      <header className="w-full max-w-6xl px-6 sm:px-10 lg:px-16 pt-10 pb-12 md:pt-16 md:pb-24">
        <nav className="flex flex-col sm:flex-row justify-between items-center sm:items-baseline gap-8 sm:gap-0">
          <Link to="/" className="text-xl font-bold text-[#121212] tracking-tighter hover:opacity-70 transition-opacity">
            Frederik Eijkman
          </Link>
          <div className="flex space-x-10 text-[11px] md:text-[12px] font-semibold uppercase tracking-[0.25em] text-[#707070]">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? "text-[#121212] border-b-2 border-[#121212] pb-1" : "hover:text-[#121212] transition-colors border-b-2 border-transparent pb-1"
              }
            >
              Why Call Me
            </NavLink>
            <NavLink 
              to="/work" 
              className={({ isActive }) => 
                isActive ? "text-[#121212] border-b-2 border-[#121212] pb-1" : "hover:text-[#121212] transition-colors border-b-2 border-transparent pb-1"
              }
            >
              Proof & Validation
            </NavLink>
          </div>
        </nav>
      </header>
      
      <main className="w-full max-w-6xl px-6 sm:px-10 lg:px-16 flex-grow">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {children}
        </div>
      </main>

      <footer className="w-full max-w-6xl px-6 sm:px-10 lg:px-16 pt-32 pb-16 text-[#707070] text-[13px]">
        <div className="border-t border-gray-100 pt-12 flex flex-col md:flex-row justify-between items-center md:items-start gap-10 text-center md:text-left">
          <div className="space-y-2">
            <p className="font-bold text-[#121212] text-sm">Frederik Eijkman</p>
            <p>Senior Operator, Advisor & Board Member</p>
            <p className="opacity-60 max-w-xs">Mobile Money, Bank Agent & Cash-in / Cash-out Networks</p>
          </div>
          <div className="flex flex-col md:items-end gap-2 italic opacity-80">
            <p>Confidentiality and discretion assured.</p>
            <p>© {new Date().getFullYear()}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;