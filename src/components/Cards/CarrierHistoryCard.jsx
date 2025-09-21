// src/components/Cards/CarrierHistoryCard.js
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const mockCarrierData = [
  { load: 1000044305, status: 'Delivered', amount: '$2,400.00', pickup: 'Austin, TX', pickupDate: '1/19/2024', delivery: 'Austin, TX', deliveryDate: '1/17/2024', result: 'On Time' },
  { load: 1000030965, status: 'Canceled', amount: '$2,400.00', pickup: 'Austin, TX', pickupDate: '1/19/2024', delivery: 'Austin, TX', deliveryDate: '1/17/2024', result: 'Canceled' },
  { load: 1000030965, status: 'Pending', amount: '$2,400.00', pickup: 'Austin, TX', pickupDate: '1/19/2024', delivery: 'Austin, TX', deliveryDate: '1/17/2024', result: 'On Ti e Delivery' },
  { load: 1000030965, status: 'In-Transit', amount: '$2,400.00', pickup: 'Austin, TX', pickupDate: '1/19/2024', delivery: 'Austin, TX', deliveryDate: '1/17/2024', result: 'Canceled' },
  { load: 1000030965, status: 'Canceled', amount: '$2,400.00', pickup: 'Austin, TX', pickupDate: '1/19/2024', delivery: 'Austin, TX', deliveryDate: '1/17/2024', result: 'Canceled' },
];

const getStatusStyles = (status) => {
  switch (status) {
    case 'Delivered': return 'bg-green-600 text-gray-50';
    case 'Canceled': return 'bg-red-600 text-gray-50';
    case 'In-Transit': return 'bg-blue-700 text-gray-50';
    case 'Pending': return 'bg-orange-500 text-gray-50';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const CarrierHistoryCard = () => {
  return (
    <div className="bg-white rounded-lg shadow-md mb-6">
        <div className='flex justify-between items-center p-4 bg-gray-100'>
            <h2 className="text-lg font-bold">Carrier History</h2>
            </div>
             <div className='flex items-center justify-between p-2'>
                <div className='flex items-center justify-between'>
                    <h3 className='text-gray-500'>Load Details</h3>
                </div>
                <div className="flex items-center text-sm space-x-4">
          <p className="text-gray-500">On Time: <span className="text-green-600 font-semibold">5</span></p>
          <p className="text-gray-500">Corrected: <span className="text-yellow-600 font-semibold">2</span></p>
          <p className="text-gray-500">Total Revenue: <span className="text-green-600 font-semibold">$56,222.50</span></p>
        </div>
             </div>
        
      {/* <div className="bg-[#007070] flex items-center justify-between mb-4 p-4 rounded-t-lg">
        
       
      </div> */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className=" bg-[#007070] text-gray-50  mb-4 p-4 rounded-t-lg">
            <tr>
              {['Load ID', 'Status', 'Amount', 'Pick-up City', 'Pick-up Date', 'Delivery City', 'Delivery Date', 'Result'].map((header) => (
                <th key={header} className="px-6 py-3 text-left text-xs font-medium text-gray-50 uppercase tracking-wider">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {mockCarrierData.map((row, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 underline">{row.load}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-[8px] ${getStatusStyles(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.amount}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.pickup}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.pickupDate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.delivery}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.deliveryDate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CarrierHistoryCard;