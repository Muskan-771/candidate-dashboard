import React from 'react';

const LogsCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-md mb-6">
      {/* --- Top Header with Blue-Green Background --- */}
      <div className="grid grid-cols-2 bg-[#007070] text-white rounded-t-lg">
        {/* Logs Header */}
        <div className="p-4 font-semibold text-lg">Logs</div>
        {/* Notes Header with Add Note button */}
        <div className="p-4 flex justify-between items-center border-l border-teal-500">
          <span className="font-semibold text-lg">Notes</span>
          <button className="bg-green-500 hover:bg-green-600 text-white font-bold py-1 px-3 rounded-[8px] text-sm">ADD NOTE</button>
        </div>
      </div>

      {/* --- Main 2-Column Content Area --- */}  
      <div className="grid grid-cols-2 border-t border-gray-200 divide-x divide-gray-200">
        
        {/* --- Left Column: Logs Content --- */}
        <div className="p-6 space-y-4">
          <div className="flex flex-col">
            <div className="font-medium text-gray-800">Load Manifest: was generated.</div>
            <div className="text-xs text-gray-500 mt-1">by You • Partner Admin • Tue, Apr 2, 2024 @ 04:34 GMT+5</div>
          </div>
          
          <div className="flex flex-col">
            <div className="font-medium text-gray-800">LastCheckCall changed from 3/30/2024 6:43:28 PM +00:00 to 4/1/2024 7:16:54 PM +00:00 for trip 1000024</div>
            <div className="text-sm font-light text-gray-600 mt-1">Reason: Last Check Call Date Changed</div>
            <div className="text-xs text-gray-500 mt-1">by Amrit Dispatcher • Tue, Apr 2, 2024 @ 00:46 GMT+5</div>
          </div>
          
          <div className="flex flex-col">
            <div className="font-medium text-gray-800">Status changed from In Transit to Delivered for load 1000024</div>
            <div className="text-sm font-light text-gray-600 mt-1">Reason: Last Check Call Date Changed</div>
            <div className="text-xs text-gray-500 mt-1">by Amrit Dispatcher • Tue, Apr 2, 2024 @ 00:46 GMT+5</div>
          </div>

          <div className="flex flex-col">
            <div className="font-medium text-gray-800">Status changed from In Transit to Delivered for load 1000024</div>
            <div className="text-sm font-light text-gray-600 mt-1">Reason: Last Check Call Date Changed</div>
            <div className="text-xs text-gray-500 mt-1">by Amrit Dispatcher • Tue, Apr 2, 2024 @ 00:46 GMT+5</div>
          </div>
        </div>
        
        {/* --- Right Column: Notes Content --- */}
        <div className="p-6 space-y-4">
          <div className="flex flex-col">
            <div className="font-medium text-gray-800">On Location</div>
            <div className="text-sm text-gray-600">1905 Mchenry Ave, Escalon, CA</div>
            <div className="font-medium text-sm text-gray-800 mt-1">Note: Driver has dropped off commodity</div>
            <div className="text-sm text-gray-600 mt-1">Driver: SIDDHARTH SHARMA</div>
            <div className="text-sm text-gray-600 mt-1">Trip Number: 1000024</div>
            <div className="text-xs text-gray-500 mt-1">by Amrit Dispatcher • Tue, Apr 2, 2024 @ 00:46 GMT+5</div>
          </div>

          <div className="flex flex-col">
            <div className="font-medium text-gray-800">On Location</div>
            <div className="text-sm text-gray-600">4601 Pylon Street, Fort Worth, TX</div>
            <div className="font-medium text-sm text-gray-800 mt-1">Note: Driver has picked up</div>
            <div className="text-sm text-gray-600 mt-1">Driver: SIDDHARTH SHARMA</div>
            <div className="text-sm text-gray-600 mt-1">Trip Number: 1000024</div>
             <div className="text-xs text-gray-500 mt-1">by Amrit Dispatcher • Tue, Apr 2, 2024 @ 00:46 GMT+5</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogsCard;






