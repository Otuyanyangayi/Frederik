
import React from 'react';

export const Heading: React.FC<{ children: React.ReactNode, level?: 1 | 2 | 3 }> = ({ children, level = 2 }) => {
  const baseClasses = "text-[#121212] font-semibold tracking-tight leading-snug mb-4";
  switch (level) {
    case 1:
      return <h1 className={`text-3xl md:text-4xl ${baseClasses}`}>{children}</h1>;
    case 2:
      return <h2 className={`text-2xl md:text-2xl mt-16 ${baseClasses}`}>{children}</h2>;
    case 3:
      return <h3 className={`text-lg md:text-xl mt-12 ${baseClasses}`}>{children}</h3>;
    default:
      return <h2 className={baseClasses}>{children}</h2>;
  }
};

export const Text: React.FC<{ children: React.ReactNode, secondary?: boolean }> = ({ children, secondary }) => {
  return (
    <p className={`text-[17px] md:text-[18px] leading-[1.6] mb-6 ${secondary ? 'text-[#707070]' : 'text-[#222222]'}`}>
      {children}
    </p>
  );
};

export const List: React.FC<{ items: string[] }> = ({ items }) => {
  return (
    <ul className="space-y-4 mb-8">
      {items.map((item, index) => (
        <li key={index} className="flex items-start">
          <span className="text-[#2c4e80] mr-4 mt-1.5 shrink-0">•</span>
          <span className="text-[17px] md:text-[18px] leading-[1.6] text-[#222222]">{item}</span>
        </li>
      ))}
    </ul>
  );
};

export const LinkText: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => {
  return (
    <a 
      href={href} 
      className="text-[#2c4e80] underline underline-offset-4 decoration-1 hover:decoration-2 transition-all"
    >
      {children}
    </a>
  );
};
