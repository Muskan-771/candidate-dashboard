import React from 'react';
import Sidebar from './Sidebar'; // Assume you have this component
import CandidateDetailsCard from '../Cards/CandidateDetailCard';
import FleetCard from '../Cards/FleetCard';
import LogsCard from '../Cards/LogsCard';
import CarrierHistoryCard from '../Cards/CarrierHistoryCard';
import InformationCard from '../Cards/InformationCard';


const MainLayout = () => {
  return (

  <div className="relative p-8">
      {/* --- Vertical Timeline with Numbers --- */}
      <div className="absolute left-0 top-0  h-full flex flex-col items-center pl-[20px]">
        <div className="h-full w-[5px] bg-gray-300"></div>

        <div className="absolute top-[85px] w-8 h-8 rounded-full bg-green-700  border-2 border-gray-400 flex items-center justify-center font-bold text-lg text-gray-50 shadow-md">1</div>
        <div className="absolute top-[670px] w-8 h-8 rounded-full bg-green-700  border-2 border-gray-400 flex items-center justify-center font-bold text-lg text-gray-50 shadow-md">2</div>
        <div className="absolute top-[1320px] w-8 h-8 rounded-full bg-green-700  border-2 border-gray-400 flex items-center justify-center font-bold text-lg text-gray-50 shadow-md">3</div>
        <div className="absolute top-[1735px] w-8 h-8 rounded-full bg-green-700  border-2 border-gray-400 flex items-center justify-center font-bold text-lg text-gray-50 shadow-md">4</div>
      </div>

      {/* --- Cards area --- */}
      <div className="p-8 space-y-6 ml-10">
        <CandidateDetailsCard />
        <InformationCard />
        <FleetCard />
        <CarrierHistoryCard />
        <LogsCard/>
      </div>
    </div>
    
  );
};

export default MainLayout;