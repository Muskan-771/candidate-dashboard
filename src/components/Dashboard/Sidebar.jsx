// src/components/Dashboard/Sidebar.js
import React from 'react';
import { LayoutDashboard, Users, Truck, Wallet, FileText, BarChart2, BellRing, Settings, LogOut, CheckCircle } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Supply', icon: Users },
    { name: 'Asset', icon: Truck },
    { name: 'Student', icon: Wallet },
    { name: 'Accounting', icon: FileText },
    { name: 'Partners', icon: BarChart2 },
    { name: 'Reports', icon: BellRing },
    { name: 'Office', icon: CheckCircle, active: true },
    { name: 'Data', icon: Settings },
    { name: 'Media', icon: LogOut },
  ];

  return (
    <aside className="   w-64  bg-gray-900 shadow-xl flex flex-col p-4 border-r border-gray-200 min-h-screen">
      <div className="flex items-center space-x-2 p-2">
        
        <h1 className="text-xl font-bold text-gray-50">Sales</h1>
      </div>
      <div className="flex-1 mt-6">
        <ul>
          {navItems.map((item, index) => (
            <li key={index} className={`flex items-center p-3 rounded-lg cursor-pointer ${item.active ? 'bg-[#FFA100] text-orange-500font-semibold' : 'text-gray-600 '}`}>
              <item.icon className="mr-3" size={20} />
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
      
    </aside>
  );
};

export default Sidebar;