import React from 'react';
import { PlusCircle, Edit, ChevronDown } from 'lucide-react';

const CandidateDetailsCard = () => {
  return (
    <div className="bg-white rounded-t-lg shadow-md mb-6">
        {/* Top section: Candidate name and button */}
        <div className="flex justify-between items-center p-4 bg-gray-100">
          <h2 className="text-[15px] text-gray-900 font-semibold">Candidate <span className='text-blue-600'>Sample Singh</span></h2>
          <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg text-sm">Active</button>
        </div>
      {/* --- Top Header with Blue Background and Two Sections --- */}
      <div className="bg-[#007070] text-white rounded-t-lg">
        
        {/* Bottom section: Column Titles */}
        <div className="grid  grid-cols-1 md:grid-cols-4 gap-6 p-4 border-t border-teal-600">
          <div className="font-semibold text-sm">Student Entity</div>
          <div className="font-semibold text-sm">Information</div>
          <div className="font-semibold text-sm">Accounting</div>
          <div className="font-semibold text-sm">On Board</div>
        </div>
      </div>

      {/* --- Main 4-Column Content Area --- */}
      <div className="p-6">
        <div className="grid grid-cols-4 gap-6">
        

          {/* --- Column 1: Student Entity Content --- */}
          <div className="flex flex-col space-y-4">
            {/* <div className="flex justify-end items-center text-sm font-semibold text-gray-700">
              <Edit size={16} className="text-gray-500" />
            </div> */}
            <div className="grid grid-cols-2 gap-x-2 text-sm text-gray-600">
              <div>S NO.</div><div className='flex gap-3 items-center '>ADMISSION <Edit size={16} className="text-gray-500" /></div> 
              <div className="font-semibold text-gray-800">123454</div><div className="font-semibold text-gray-800">342343</div>
                
            </div>
            <div className="text-xs text-gray-500">ADMISSION DATE</div>
            <div className="font-medium text-sm text-gray-800">3/12/2022</div>
            <div className="pt-4 flex flex-col space-y-1 text-sm">
              <div className="font-semibold text-gray-800">Alfa Dispatch</div>
              <div className="text-xs text-gray-500">DBA: Stark</div>
              <div className="text-gray-600">Nankiana Road, Sangrur 148001</div>
              <div className="text-xs text-gray-500 pt-2">CONTACT</div>
              <a href="#" className="text-blue-600">+91 (203) 432 5975 </a>
              <p>ext 2</p>
              <a href="#" className="text-blue-600">+91 (203) 264 9245 </a>
              <p>• Fax</p>
              <a href="#" className="text-blue-600">admin@outlook.com</a>
              <a href="#" className="text-orange-400 flex items-center pt-2">
                <PlusCircle size={14} className="mr-1" />
                Add More
              </a>
            </div>
          </div>

          {/* --- Column 2: Information Content --- */}
          <div className="border-l border-gray-200 pl-6 flex flex-col space-y-4">
            
            <div className="text-xs text-gray-500 flex gap-3 items-center ">MANAGER NAME <Edit size={16} className="text-gray-500" /></div>
            <div className="text-sm font-medium text-gray-800">
              Harry Singh • <a href="#" className="text-blue-600 underline">+91 (446) 235 6484</a>
            </div>
            <a href="#" className="text-blue-600 text-sm underline">admin@outlook.com</a>
            <div className="text-xs text-gray-500 pt-2">DISPATCHER</div>
            <div className="text-sm font-medium text-gray-800">
              Harry • <a href="#" className="text-blue-600 underline">+91 (535) 647 2159</a>
            </div>
            <a href="#" className="text-orange-400 flex items-center pt-2">
              <PlusCircle size={14} className="mr-1" />
              Add More
            </a>
            <div className="text-xs text-gray-500 pt-2">OFFICE COMPLIANCE REQUIRED</div>
            <div className="flex items-center space-x-4">
              <label className="flex items-center text-sm text-gray-700">
                <input type="checkbox" className="mr-2" />
                Yes
              </label>
              <label className="flex items-center text-sm text-gray-700">
                <input type="checkbox" className="mr-2" />
                No
              </label>
            </div>
          </div>

          {/* --- Column 3: Accounting Content --- */}
          <div className="border-l border-gray-200 pl-6 flex flex-col space-y-4">
            
            <div className="text-xs text-gray-500 flex gap-3 items-center ">PAYMENT METHOD <Edit size={16} className="text-gray-500" /></div>
            <div className="flex items-center space-x-4">
              <label className="flex items-center text-sm text-gray-700">
                <input type="radio" name="payment" className="mr-2" />
                Factoring
              </label>
              <label className="flex items-center text-sm text-gray-700">
                <input type="radio" name="payment" className="mr-2" />
                Direct
              </label>
            </div>
            <div className="text-xs text-gray-500 pt-2">Bank Name</div>
            <div className="relative">
              <select className="block w-full text-sm py-2 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none">
                <option>Select</option>
              </select>
              <ChevronDown size={18} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* --- Column 4: On Board Content --- */}
          <div className="border-l border-gray-200 pl-6 flex flex-col space-y-4">
            
            <div className="text-xs text-gray-500 flex gap-3 items-center ">Manager <Edit size={16} className="text-gray-500" /></div>
            <div className="text-sm font-medium text-gray-800">Navjot Kaur</div>
            <div className="text-sm text-gray-600">07/01/2024 &nbsp; 11:38 AM</div>
            <div className="text-xs text-gray-500 pt-2">Cordinator</div>
            <div className="text-sm font-medium text-gray-800">Harwin</div>
            <div className="text-xs text-gray-500 pt-2">SPECIAL INSTRUCTIONS</div>
            <textarea className="w-full h-12 text-sm p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500" placeholder="Enter"></textarea>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDetailsCard;







