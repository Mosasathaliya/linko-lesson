
import type { FC } from 'react';
import Link from 'next/link';

const AppHeader: FC = () => {
  return (
    <header className="bg-card border-b shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex items-center p-4 max-w-5xl">
        <Link href="/lessons" className="flex items-center hover:no-underline">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="text-primary mr-3 h-8 w-8"
            aria-hidden="true"
          >
            <path d="M10 12.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"/>
            <path d="M17 12.5a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0Z"/>
            <path d="M2 12c0-2.585 1.601-4.856 3.86-5.69"/>
            <path d="M20.14 6.31A6.002 6.002 0 0 1 22 12c0 .693-.118 1.36-.331 1.992"/>
            <path d="M17.132 17.69A6.002 6.002 0 0 1 14 18.5c-2.128 0-3.99-.95-5.132-2.81"/>
            <path d="M8.868 6.31A6.002 6.002 0 0 1 12 5.5c.45 0 .887.052 1.307.15"/>
          </svg>
          <h1 className="text-2xl font-bold text-foreground">Lingo Lessons</h1>
        </Link>
      </div>
    </header>
  );
};

export default AppHeader;
