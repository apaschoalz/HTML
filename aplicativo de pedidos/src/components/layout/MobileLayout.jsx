import React from 'react';
import BottomNav from '../ui/BottomNav';
import Header from '../ui/Header';

const MobileLayout = ({ children, showHeader = true, showNav = true }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-md mx-auto shadow-2xl relative">
      {showHeader && <Header />}

      <main className={`flex-1 overflow-y-auto ${showNav ? 'pb-20' : ''}`}>
        {children}
      </main>

      {showNav && <BottomNav />}
    </div>
  );
};

export default MobileLayout;
