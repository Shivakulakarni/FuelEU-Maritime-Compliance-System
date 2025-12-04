// src/components/ContactPage.tsx
import React from "react";
import { motion } from "framer-motion";

const offices = [
  {
    country: "Netherlands - Head Office",
    flag: "🇳🇱",
    visitingAddress:
      "Varuna Marine Services B.V., H.J.E. Wenckebachweg 58, 1114 AD, Amsterdam-Duivendrecht, The Netherlands",
    postalAddress:
      "Varuna Marine Services B.V., Kraaipanstraat 46, 1091 PM Amsterdam, The Netherlands",
    email: "info@varunamarine.eu",
    phone: "+31 107 640 935",
    chamberNumber: "77988728",
    vatNumber: "NL861224139B01",
  },
  {
    country: "United States Office",
    flag: "🇺🇸",
    visitingAddress: "3015 Massengale Lane Webster, Texas - 77598",
    email: "houston@varunamarine.eu",
    phone: "+1 (409) 543-2725",
  },
  {
    country: "Australia Office",
    flag: "🇦🇺",
    visitingAddress: "6 Cania Place, Wandi Kwinana, Perth West, Australia - 6156",
    email: "australia@varunamarine.eu",
    phone: "+61 4705 66153",
  },
  {
    country: "Singapore Office",
    flag: "🇸🇬",
    visitingAddress: "#06-01 Vision Exchange 2, Venture Drive, Singapore - 608526",
    email: "singapore@varunamarine.eu",
    phone: "+65 82688858",
  },
  {
    country: "Malaysia Office",
    flag: "🇲🇾",
    visitingAddress: "S2-06-12, Vista Alam, 40000 Selangor, Malaysia",
    email: "malaysia@varunamarine.eu",
    phone: "+60 143305826",
  },
];

const ContactPage: React.FC = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Contact Our Offices
      </h1>

      {/* Map placeholder */}
      <div className="w-full h-64 bg-teal-50 rounded-lg mb-10 flex items-center justify-center">
        <p className="text-teal-800 font-medium">
          [Interactive World Map with Office Pins Here]
        </p>
      </div>

      {/* Office Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offices.map((office, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-shadow"
          >
            <div className="text-2xl mb-2">{office.flag} {office.country}</div>
            <p className="mb-1 font-semibold">Address:</p>
            <p className="mb-2 text-gray-600">{office.visitingAddress}</p>
            {office.postalAddress && (
              <>
                <p className="mb-1 font-semibold">Postal Address:</p>
                <p className="mb-2 text-gray-600">{office.postalAddress}</p>
              </>
            )}
            <p className="mb-1 font-semibold">Email:</p>
            <p className="mb-2 text-blue-600">{office.email}</p>
            <p className="mb-1 font-semibold">Phone:</p>
            <p className="mb-2 text-gray-700">{office.phone}</p>
            {office.chamberNumber && (
              <>
                <p className="mb-1 font-semibold">Chamber of Commerce:</p>
                <p className="mb-2 text-gray-700">{office.chamberNumber}</p>
              </>
            )}
            {office.vatNumber && (
              <>
                <p className="mb-1 font-semibold">VAT Number:</p>
                <p className="text-gray-700">{office.vatNumber}</p>
              </>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ContactPage;
