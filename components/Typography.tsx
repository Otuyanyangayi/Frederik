
import React from 'react';

export const Heading: React.FC<{ children: React.ReactNode, level?: 1 | 2 | 3 }> = ({ children, level = 2 }) => {
  const baseClasses = "text-[#121212] font-bold tracking-tight leading-[1.1] mb-6";
  switch (level) {
    case 1:
      return <h1 className={`fluid-h1 ${baseClasses}`}>{children}</h1>;
    case 2:
      return <h2 className={`fluid-h2 mt-12 md:mt-16 mb-10 ${baseClasses}`}>{children}</h2>;
    case 3:
      return <h3 className={`text-lg md:text-xl mt-10 mb-6 font-bold ${baseClasses}`}>{children}</h3>;
    default:
      return <h2 className={baseClasses}>{children}</h2>;
  }
};

export const Text: React.FC<{ children: React.ReactNode, secondary?: boolean }> = ({ children, secondary }) => {
  return (
    <p className={`leading-[1.75] mb-8 ${secondary ? 'text-[#707070] text-[0.95em]' : 'text-[#333333]'}`}>
      {children}
    </p>
  );
};

export const List: React.FC<{ items: string[] }> = ({ items }) => {
  return (
    <ul className="space-y-6 mb-12">
      {items.map((item, index) => (
        <li key={index} className="flex items-start group">
          <span className="text-[#121212] opacity-30 mr-5 mt-1.5 shrink-0 text-sm font-bold">0{index + 1}</span>
          <span className="leading-[1.75] text-[#333333] font-medium">{item}</span>
        </li>
      ))}
    </ul>
  );
};

export const LinkText: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => {
  return (
    <a 
      href={href} 
      className="text-[#121212] font-bold text-xl md:text-2xl underline underline-offset-8 decoration-1 hover:decoration-2 transition-all"
    >
      {children}
    </a>
  );
};
