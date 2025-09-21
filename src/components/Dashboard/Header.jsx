// src/components/Dashboard/Header.js
import React from 'react';
import { Search, Bell, User, ChevronRight } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white p-4 border-b border-gray-200 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center ">
        <h1 className='text-blue-500 text-[13px] underline'>Office</h1>
        <h1 className="text-[13px] font-semibold text-gray-500 flex items-center"><ChevronRight /> Candidate Detail</h1>
      </div>
      
    </header>
  );
};

export default Header;