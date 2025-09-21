// src/components/Cards/FleetCard.js
import React from 'react';
import { PlusCircle, Search } from 'lucide-react';

const mockFleetData = [
  { unit: 9343, vin: '1234ghj12345435', make: 'Freightliner', driver1: 'Rad Singh', driver2: 'Steve', phone1: '+91 356 658 9874', phone2: '+91 356 658 8585', callCard: 'N/A' },
  { unit: 9343, vin: '1234ghj12345435', make: 'Freightliner', driver1: 'Karan Singh', driver2: 'Rahul', phone1: '+91 356 658 8764', phone2: '+91 356 658 9237', callCard: 'N/A' },
  { unit: 9343, vin: '1234ghj12345435', make: 'Freightliner', driver1: 'Monh Singh', driver2: 'Kuldeep', phone1: '+91 356 658 4339', phone2: '+91 356 658 1276', callCard: 'N/A' },
  { unit: 9343, vin: '1234ghj12345435', make: 'Freightliner', driver1: 'Love Singh', driver2: 'Harman', phone1: '+91 356 658 4330', phone2: '+91 356 658 9736', callCard: 'N/A' },
  { unit: 9343, vin: '1234ghj12345435', make: 'Freightliner', driver1: 'Anny Singh', driver2: 'Sanjeev', phone1: '+91 356 658 3457', phone2: '+91 356 658 2266', callCard: 'N/A' },
];

const FleetCard = () => {
  return (
    <div className="bg-white rounded-t-lg shadow-md  mb-6">
        <div className='flex justify-between items-center p-4 bg-gray-100'>
            <h2 className="text-lg font-bold">Fleet Information</h2>
        <button className="flex items-center text-orange-400 hover:text-blue-800 text-sm">
          <PlusCircle size={16} className="mr-1" /> Add Fleet
        </button>
        </div>
      {/* <div className="flex items-center justify-between mb-4 bg-teal-600 p-4 rounded-t-lg">
        
      </div> */}
      <div className=" overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-[#007070] p-4 rounded-t-lg mb-4 shadow-md border-t">
            <tr>
              {['Unit Number', 'VIN Number', 'Make Model', 'Driver 1',  'Phone Number 1','Driver 2', 'Phone Number 2', 'Call Card'].map((header) => (
                <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-50 uppercase tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y min-w-0 divide-gray-200">
            {mockFleetData.map((row, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 underline">{row.unit}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.vin}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.make}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.driver1}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 underline">{row.phone1}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.driver2}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 underline">{row.phone2}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.callCard}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FleetCard;