
import React from 'react';
import { NavLink, Link } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col items-center selection:bg-gray-200">
      <header className="w-full max-w-3xl px-8 pt-12 pb-24 md:pt-20 md:pb-32">
        <nav className="flex justify-between items-baseline">
          <Link to="/" className="text-xl font-bold text-[#121212] tracking-tight hover:opacity-70 transition-opacity">
            Frederik Eijkman
          </Link>
          <div className="space-x-8 text-[15px] font-medium uppercase tracking-widest text-[#707070]">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? "text-[#121212] border-b border-[#121212] pb-1" : "hover:text-[#121212] transition-colors"
              }
            >
              Overview
            </NavLink>
            <NavLink 
              to="/work" 
              className={({ isActive }) => 
                isActive ? "text-[#121212] border-b border-[#121212] pb-1" : "hover:text-[#121212] transition-colors"
              }
            >
              Engagements
            </NavLink>
          </div>
        </nav>
      </header>
      
      <main className="w-full max-w-3xl px-8 flex-grow">
        {children}
      </main>

      <footer className="w-full max-w-3xl px-8 pt-32 pb-16 text-[#707070] text-[14px]">
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p>© {new Date().getFullYear()} Frederik Eijkman. All rights reserved.</p>
          <p className="italic">Confidentiality and discretion assured.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
