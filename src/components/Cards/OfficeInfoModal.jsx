import React from 'react';
import { X } from 'lucide-react';

const OfficeInfoModal = () => {
  return (
    <div className="bg-white w-full h-[70%] overflow-y-auto shadow-2xl rounded-[8px]">
      
      {/* Panel Header */}
      <div className="bg-[#007070] text-white p-4 flex justify-between items-center">
        <h3 className="text-lg font-semibold">Office Info</h3>
        <button className="text-white hover:text-gray-200">
          <X size={20} />
        </button>
      </div>

      {/* Panel Body with Form */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col space-y-3">
            <label className="text-xs font-medium text-gray-600">POLICY NUMBER</label>
            <input type="text" placeholder="Policy Number" className="p-2 border border-gray-300 rounded-md text-sm" />
            
            <label className="text-xs font-medium text-gray-600">COMPANY NAME</label>
            <input type="text" placeholder="Company Name" className="p-2 border border-gray-300 rounded-md text-sm" />
            
            <label className="text-xs font-medium text-gray-600">COMPANY ADDRESS</label>
            <input type="text" placeholder="Company Address" className="p-2 border border-gray-300 rounded-md text-sm" />
            
            <label className="text-xs font-medium text-gray-600">PHONE NO.</label>
            <input type="text" placeholder="Phone No." className="p-2 border border-gray-300 rounded-md text-sm" />
          </div>

          <div className="flex flex-col space-y-3">
            <label className="text-xs font-medium text-gray-600">AGENT NAME</label>
            <input type="text" placeholder="Agent Information" className="p-2 border border-gray-300 rounded-md text-sm" />
            <label className="text-xs font-medium text-gray-600">AGENT PHONE NO.</label>
            <input type="text" placeholder="Agent Phone No." className="p-2 border border-gray-300 rounded-md text-sm" />
            <label className="text-xs font-medium text-gray-600">AGENT EMAIL</label>
            <input type="text" placeholder="Agent Email" className="p-2 border border-gray-300 rounded-md text-sm" />
            <div className="grid grid-cols-2 gap-2 mt-auto">
                <div className="flex flex-col">
                    <label className="text-xs font-medium text-gray-600">DATE ISSUED</label>
                    <input type="text" defaultValue="3/12/2024" className="p-2 border border-gray-300 rounded-md text-sm" />
                </div>
                <div className="flex flex-col">
                    <label className="text-xs font-medium text-gray-600">EXPIRATION DATE</label>
                    <input type="text" defaultValue="3/12/2024" className="p-2 border border-gray-300 rounded-md text-sm" />
                </div>
            </div>
          </div>
        </div>
          
        <div className="mt-4 text-sm font-semibold text-orange-400 cursor-pointer">
            Trailer Interchange
        </div>

        <div className="flex justify-end mt-0">
          <button className="bg-[#FFA100] hover:bg-orange-400 text-white font-bold py-2 px-7 rounded-[8px]">
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfficeInfoModal;















