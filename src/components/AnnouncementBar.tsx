import React from 'react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="w-full bg-[#3b82f6] text-white py-2.5 px-4 text-center text-sm md:text-base font-semibold tracking-wide shadow-sm select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
        <span>Our Best Offer Ever: 40% Off + FREE Ship + FREE Gift</span>
      </div>
    </div>
  );
};
