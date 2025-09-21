import React from 'react';
import { Edit, File, Download, XCircle, PlusCircle } from 'lucide-react';

// Reusable Mini-Card component for the Office section
const OfficeMiniCard = ({ title, bgColor, hasLabel, labelText, hasEditIcon = true, content }) => (
  <div className="relative rounded-lg shadow-sm overflow-hidden mb-4 border border-gray-200">
    <div className={`p-2 flex justify-between items-center ${bgColor}`}>
      <span className="text-sm font-semibold text-white">{title}</span>
      {hasEditIcon && <Edit size={16} className="text-white opacity-80" />}
    </div>
    {hasLabel && (
      <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gray-300 text-gray-700 text-xs px-2 py-1 rounded-full z-10">{labelText}</span>
    )}
    <div className="bg-white p-3 text-xs space-y-1">
      {content}
    </div>
  </div>
);

const InformationCard = () => {
  const malwaInsuranceContent = (
    <>
      <div className="flex justify-between items-center text-sm">
        <div className="font-semibold text-gray-800">963541587</div>
        <Edit size={12} className="text-gray-400" />
      </div>
      <div>Malwa Insurance</div>
      <div>Nankiana Road, Sangrur 148001</div>
      <div>Steve Smith</div>
      <a href="#" className="text-blue-600">+91 (947) 953 5647</a>
      <a href="#" className="text-blue-600">admin@outlook.com</a>
      <div className="text-[10px] text-gray-700 font-medium pt-1">DATE ISSUED: 3/12/2024 DATE EXP: 3/12/2024</div>
      
    </>
  );

  return (
    <div className="bg-white rounded-lg shadow-md mb-6">
      {/* Top Header */}
      <div className="flex items-center p-4">
        <h2 className="text-xl font-semibold">Information</h2>
      </div>

      {/* Two-part Teal Header for 'Office' and 'Documents' */}
      <div className="grid grid-cols-2 bg-[#007070] text-white font-semibold">
        <div className="p-2 border-r border-teal-500">Office</div>
        <div className="p-2">Documents</div>
      </div>

      {/* Main 2-Column Content */}
      <div className="grid grid-cols-2 gap-6 mt-2 p-6 pt-0">

        {/* --- Column 1: Office Sub-Cards --- */}
        <div className="grid grid-cols-2 gap-4">
          <OfficeMiniCard 
            title="Audio"
            bgColor="bg-blue-500"
            content={malwaInsuranceContent}
            hasLabel={true}
            // labelText="Auto"
          />
          <OfficeMiniCard 
            title="Physical"
            bgColor="bg-cyan-600"
            content={malwaInsuranceContent}
            hasLabel={true}
            // labelText="Interchange"
          />
          <OfficeMiniCard 
            title="General"
            bgColor="bg-orange-400"
            content={malwaInsuranceContent}
            hasLabel={false}
          />
          <OfficeMiniCard 
            title="Cargo"
            bgColor="bg-cyan-800"
            content={malwaInsuranceContent}
            hasLabel={true}
            // labelText="Computer"
          />
        </div>

        {/* --- Column 2: Documents List --- */}
        <div className="border-l border-gray-200 pl-6 space-y-4">
          <div className="flex justify-between items-center text-sm">
            <h3 className="text-lg font-semibold text-gray-800">Documents</h3>
            <button className="text-orange-400 hover:text-orange-500 flex items-center text-sm">
              <PlusCircle size={14} className="mr-1" /> Add More
            </button>
          </div>
          
          <div className="space-y-4">
            {/* Document Item */}
            <div className="flex justify-between items-center text-sm text-gray-700">
              <div className="flex items-center">
                <File size={16} className="text-gray-500 mr-2" />
                <div>
                  <div className=" text-red-600 font-bold">Onboarding Packet</div>
                  <div className="text-xs text-gray-500">Setup 01/15/2025 </div>
                  <div className="text-xs text-red-400"> Expired 01/25/2025</div>
                </div>
              </div>
              <div className="flex space-x-2 text-gray-400">
                <Download size={16} />
                <XCircle size={16} />
              </div>
            </div>
            {/* Other Document Items... */}
            <div className="flex justify-between items-center text-sm text-gray-700">
              <div className="flex items-center">
                <File size={16} className="text-gray-500 mr-2" />
                <div>
                  <div className="text-green-800 font-bold">Study Certificate</div>
                  <div className="text-xs text-gray-500">Setup 01/15/2025 • Expired 01/25/2025</div>
                  
                </div>
              </div>
              <div className="flex space-x-2 text-gray-400">
                <Download size={16} />
                <XCircle size={16} />
              </div>
            </div>
            <div className="flex justify-between items-center text-sm text-gray-700">
              <div className="flex items-center">
                <File size={16} className="text-gray-500 mr-2" />
                <div>
                  <div className="text-green-800 font-bold">Computer Certificate</div>
                  <div className="text-xs text-gray-500">Issue 01/15/2025 • Expiry 01/25/2026</div>
                  {/* <div className="text-xs text-red-400"> Expiry 01/25/2026</div> */}
                </div>
              </div>
              <div className="flex space-x-2 text-gray-400">
                <Download size={16} />
                <XCircle size={16} />
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default InformationCard;























// import React from 'react';
// import { Edit, FileText, Download, XCircle, PlusCircle } from 'lucide-react';

// // Reusable component for the sections with a colored background
// const ColoredSection = ({ title, bgColor, content, subtitle = null }) => (
//   <div className="relative rounded-lg overflow-hidden mb-4 border border-gray-200">
//     <div className={`p-2 flex justify-between items-center bg-teal-600`}>
//       <span className="text-sm text-white font-semibold">{title}</span>
//       {subtitle && <span className="absolute left-1/2 -translate-x-1/2 -top-1/2 transform translate-y-full text-xs px-2 py-1 rounded-full bg-white text-gray-700">{subtitle}</span>}
//       <Edit size={16} className="text-white opacity-80" />
//     </div>
//     <div className={`p-3 text-xs space-y-1 ${bgColor}`}>
//       {content}
//     </div>
//   </div>
// );

// const InformationCard = () => {

//   const cardContent = (
//     <>
//       <div className="flex justify-between items-center">
//         <div className="font-semibold text-gray-800">963541587</div>
//         <Edit size={12} className="text-gray-400" />
//       </div>
//       <div>Malwa Insurance</div>
//       <div>Nankiana Road, Sangrur 148001</div>
//       <div>Steve Smith</div>
//       <a href="#" className="text-blue-600">+91 (947) 953 5647</a>
//       <a href="#" className="text-blue-600">admin@outlook.com</a>
//       <div className="text-[10px] text-gray-500 font-medium pt-1">DATE ISSUED: 3/12/2024 DATE EXP: 3/12/2024</div>
//     </>
//   );

//   return (
//     <div className="bg-white rounded-lg shadow-md mb-6">
//       <div className="flex items-center p-4">
//         <h2 className="text-xl font-semibold">Information</h2>
//       </div>

//       <div className="grid grid-cols-2 gap-6 p-6 pt-0">

//         {/* --- Column 1: Office and General --- */}
//         <div className="flex flex-col">
//           {/* Office Section (Unique Styling) */}
//           <div className="rounded-lg shadow-sm overflow-hidden mb-4 border border-gray-200">
//             <div className="p-2 flex justify-between items-center bg-teal-600">
//               <span className="text-sm text-white font-semibold">Office</span>
//               <span className="text-xs text-white font-medium">Auto</span>
//             </div>
//             <div className="bg-white p-3 text-xs space-y-1">
//               <div className="flex justify-between items-center">
//                 <div className="font-semibold text-gray-800">963541587</div>
//                 <Edit size={12} className="text-gray-400" />
//               </div>
//               <div>Malwa Insurance</div>
//               <div>Nankiana Road, Sangrur 148001</div>
//               <div>Steve Smith</div>
//               <a href="#" className="text-blue-600">+91 (947) 953 5647</a>
//               <a href="#" className="text-blue-600">admin@outlook.com</a>
//               <div className="text-[10px] text-gray-500 font-medium pt-1">DATE ISSUED: 3/12/2024 DATE EXP: 3/12/2024</div>
//             </div>
//           </div>

//           {/* General Section */}
//           <div className="rounded-lg shadow-sm overflow-hidden mb-4 border border-gray-200">
//             <div className="p-2 flex justify-between items-center bg-teal-600">
//               <span className="text-sm text-white font-semibold">General</span>
//               <Edit size={16} className="text-white opacity-80" />
//             </div>
//             <div className="bg-white p-3 text-xs space-y-1">
//               {cardContent}
//             </div>
//           </div>
//         </div>

//         {/* --- Column 2: Physical, Cargo, and Documents --- */}
//         <div className="flex flex-col border-l border-gray-200 pl-6">
//           <div className="flex-1">
//             <ColoredSection title="Physical" bgColor="bg-sky-100" content={cardContent} subtitle="Interchange" />
//             <ColoredSection title="Cargo" bgColor="bg-green-100" content={cardContent} subtitle="Computer" />
//           </div>

//           {/* Documents Section */}
//           <div className="pt-4 space-y-4">
//             <div className="flex justify-between items-center">
//               <h3 className="text-lg font-semibold text-gray-800">Documents</h3>
//               <button className="text-blue-500 hover:text-blue-600 flex items-center text-sm">
//                 <PlusCircle size={14} className="mr-1" /> Add More
//               </button>
//             </div>
            
//             <div className="space-y-4">
//               {/* Document Item */}
//               <div className="flex justify-between items-center text-sm text-gray-700">
//                 <div className="flex items-center">
//                   <FileText size={16} className="text-gray-500 mr-2" />
//                   <div>
//                     <div className="font-medium">Onboarding Packet</div>
//                     <div className="text-xs text-gray-500">Setup 01/15/2025 • Expired 01/25/2025</div>
//                   </div>
//                 </div>
//                 <div className="flex space-x-2 text-gray-400">
//                   <Download size={16} />
//                   <Edit size={16} />
//                   <XCircle size={16} />
//                 </div>
//               </div>
//               <div className="flex justify-between items-center text-sm text-gray-700">
//                 <div className="flex items-center">
//                   <FileText size={16} className="text-gray-500 mr-2" />
//                   <div>
//                     <div className="font-medium">Study Certificate</div>
//                     <div className="text-xs text-gray-500">Setup 01/15/2025 • Expired 01/25/2025</div>
//                   </div>
//                 </div>
//                 <div className="flex space-x-2 text-gray-400">
//                   <Download size={16} />
//                   <Edit size={16} />
//                   <XCircle size={16} />
//                 </div>
//               </div>
//               <div className="flex justify-between items-center text-sm text-gray-700">
//                 <div className="flex items-center">
//                   <FileText size={16} className="text-gray-500 mr-2" />
//                   <div>
//                     <div className="font-medium">Computer Certificate</div>
//                     <div className="text-xs text-gray-500">Issue 01/15/2025 • Expiry 01/25/2026</div>
//                   </div>
//                 </div>
//                 <div className="flex space-x-2 text-gray-400">
//                   <Download size={16} />
//                   <Edit size={16} />
//                   <XCircle size={16} />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
        
//       </div>
//     </div>
//   );
// };

// export default InformationCard;















// import React from 'react';
// import { Edit, PlusCircle, FileText, Download } from 'lucide-react';

// // Reusable Mini-Card Component
// const MiniCard = ({ title, bgColor, children }) => (
//   <div className="rounded-lg shadow-sm overflow-hidden mb-4">
//     <div className={`text-sm text-white font-semibold p-2 ${bgColor}`}>
//       {title}
//     </div>
//     <div className="bg-white p-3 text-xs space-y-1">
//       {children}
//     </div>
//   </div>
// );

// const InformationCard = () => {
//   return (
//     <div className="bg-white rounded-lg shadow-md mb-6">
//       {/* Card Header */}
//       <div className="flex items-center p-4">
//         <h2 className="text-xl font-semibold">Information</h2>
//       </div>

//       {/* Main 2-Column Content */}
//       <div className="grid grid-cols-2 gap-6 p-6 pt-0">

//         {/* --- Column 1: Office, General, Cargo, Computer --- */}
//         <div className="grid grid-cols-2 gap-4">
//           <MiniCard title="Office" bgColor="bg-blue-400">
//             <div><span className="font-semibold">963541587</span></div>
//             <div>Malwa Insurance</div>
//             <div>Nankiana Road, Sangrur 148001</div>
//             <div>Steve Smith</div>
//             <a href="#" className="text-blue-600">+91 (947) 953 5647</a>
//             <a href="#" className="text-blue-600">admin@outlook.com</a>
//             <div><span className="font-bold">DATE ISSUED: </span>3/12/2024 <span className="font-bold">DATE EXP: </span>3/12/2024</div>
//           </MiniCard>
//           <MiniCard title="Physical" bgColor="bg-cyan-400">
//             <div><span className="font-semibold">963541587</span></div>
//             <div>Malwa Insurance</div>
//             <div>Nankiana Road, Sangrur 148001</div>
//             <div>Steve Smith</div>
//             <a href="#" className="text-blue-600">+91 (947) 953 5647</a>
//             <a href="#" className="text-blue-600">admin@outlook.com</a>
//             <div><span className="font-bold">DATE ISSUED: </span>3/12/2024 <span className="font-bold">DATE EXP: </span>3/12/2024</div>
//           </MiniCard>
//           <MiniCard title="General" bgColor="bg-green-400">
//             <div><span className="font-semibold">963541587</span></div>
//             <div>Malwa Insurance</div>
//             <div>Nankiana Road, Sangrur 148001</div>
//             <div>Steve Smith</div>
//             <a href="#" className="text-blue-600">+91 (947) 953 5647</a>
//             <a href="#" className="text-blue-600">admin@outlook.com</a>
//             <div><span className="font-bold">DATE ISSUED: </span>3/12/2024 <span className="font-bold">DATE EXP: </span>3/12/2024</div>
//           </MiniCard>
//           <MiniCard title="Cargo" bgColor="bg-orange-400">
//             <div><span className="font-semibold">963541587</span></div>
//             <div>Malwa Insurance</div>
//             <div>Nankiana Road, Sangrur 148001</div>
//             <div>Steve Smith</div>
//             <a href="#" className="text-blue-600">+91 (947) 953 5647</a>
//             <a href="#" className="text-blue-600">admin@outlook.com</a>
//             <div><span className="font-bold">DATE ISSUED: </span>3/12/2024 <span className="font-bold">DATE EXP: </span>3/12/2024</div>
//           </MiniCard>
//         </div>

//         {/* --- Column 2: Documents --- */}
//         <div className="border-l border-gray-200 pl-6 space-y-4">
//           <div className="flex justify-between items-center">
//             <h3 className="text-lg font-semibold text-gray-800">Documents</h3>
//             <button className="text-blue-500 hover:text-blue-600 flex items-center text-sm">
//               <PlusCircle size={14} className="mr-1" /> Add More
//             </button>
//           </div>
          
//           <div className="space-y-4">
//             {/* Document Item */}
//             <div className="flex justify-between items-center text-sm text-gray-700">
//               <div className="flex items-center">
//                 <FileText size={16} className="text-gray-500 mr-2" />
//                 <div>
//                   <div className="font-medium">Onboarding Packet</div>
//                   <div className="text-xs text-gray-500">Setup 01/15/2025 • Expired 01/25/2025</div>
//                 </div>
//               </div>
//               <div className="flex space-x-2 text-gray-400">
//                 <Download size={16} />
//                 <Edit size={16} />
//               </div>
//             </div>
//             {/* Other Document Items... */}
//             <div className="flex justify-between items-center text-sm text-gray-700">
//               <div className="flex items-center">
//                 <FileText size={16} className="text-gray-500 mr-2" />
//                 <div>
//                   <div className="font-medium">Study Certificate</div>
//                   <div className="text-xs text-gray-500">Setup 01/15/2025 • Expired 01/25/2025</div>
//                 </div>
//               </div>
//               <div className="flex space-x-2 text-gray-400">
//                 <Download size={16} />
//                 <Edit size={16} />
//               </div>
//             </div>
//             <div className="flex justify-between items-center text-sm text-gray-700">
//               <div className="flex items-center">
//                 <FileText size={16} className="text-gray-500 mr-2" />
//                 <div>
//                   <div className="font-medium">Computer Certificate</div>
//                   <div className="text-xs text-gray-500">Setup 01/15/2025 • Expired 01/25/2025</div>
//                 </div>
//               </div>
//               <div className="flex space-x-2 text-gray-400">
//                 <Download size={16} />
//                 <Edit size={16} />
//               </div>
//             </div>
//           </div>
//         </div>
        
//       </div>
//     </div>
//   );
// };

// export default InformationCard;