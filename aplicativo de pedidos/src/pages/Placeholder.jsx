import React from 'react';
import MobileLayout from '../components/layout/MobileLayout';

const Placeholder = ({ title }) => {
  return (
    <MobileLayout>
      <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
        <p className="text-gray-500">Em desenvolvimento</p>
      </div>
    </MobileLayout>
  );
};

export default Placeholder;
