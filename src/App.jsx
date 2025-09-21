import React, { useState } from "react"
import Sidebar from "./components/Dashboard/Sidebar"
import OfficeInfoModal from "./components/Cards/OfficeInfoModal";
import MainLayout from "./components/Dashboard/MainLayout";
function App() {


  return (

   
    <div className="grid grid-cols-[250px_1fr_400px] h-screen bg-gray-100 overflow-hidden">
      
      {/* Column 1: The fixed Sidebar on the left */}
      <Sidebar />
      
      {/* Column 2: The scrollable main content area in the middle */}
      <div className="min-w-0 overflow-y-auto">
        <MainLayout />
      </div>
      
      {/* Column 3: The fixed Office Info Panel on the right */}
      <OfficeInfoModal />
      
    </div>

  )
}

export default App
