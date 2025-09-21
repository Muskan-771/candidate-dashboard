// src/components/Dashboard/Dashboard.js
import React from 'react';
import Header from './Header';
import CandidateDetailCard from '../Cards/CandidateDetailCard';
import FleetCard from '../Cards/FleetCard';
import CarrierHistoryCard from '../Cards/CarrierHistoryCard';
import LogsCard from '../Cards/LogsCard';

const Dashboard = () => {
  return (
    <>
      <Header />
      <main className="p-6 overflow-y-auto">
        <div className="space-y-6">
          <CandidateDetailCard />
          <FleetCard />
          <CarrierHistoryCard />
          <LogsCard />
        </div>
      </main>
    </>
  );
};

export default Dashboard;