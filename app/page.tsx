"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const storesData = [
    {
      name: "NY Gratitude",
      feedback: "99.4%",
      sold: "17K",
      followers: "908",
      link: "https://www.ebay.com/str/nygratitude",
    },
   
    {
      name: "Empire Ship",
      feedback: "100%",
      sold: "21K",
      followers: "1.2K",
      link: "https://www.ebay.com/str/empireship?_trksid=p2334524.m570.l113337",
    },
    {
      name: "AZ Store",
      feedback: "100%",
      sold: "40",
      followers: "6",
      link: "https://www.ebay.com/str/azmarketstore",
    },
    {
      name: "Matiullah Store",
      feedback: "96.5%",
      sold: "14K",
      followers: "720",
      link: "#",
    },
     {
      name: "Othy Store",
      feedback: "98.1%",
      sold: "12K",
      followers: "540",
      link: "#",
    },
  ];

  const [selected, setSelected] = useState(storesData[0]);
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredStores = storesData.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-gray-900 to-black text-white">

      {/* NAVBAR */}
      <div className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-6 py-4 bg-black/70 backdrop-blur-lg border-b border-gray-800">
        <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
          Store Hub
        </h1>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search store..."
          className="hidden md:block w-1/2 px-4 py-2 rounded-xl bg-gray-800 text-white outline-none"
        />

        {/* Mobile menu */}
        <button
          className="md:hidden px-3 py-1 bg-gray-800 rounded-lg"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          ☰
        </button>

        <div className="hidden md:block text-sm text-gray-400">Rameez Rajpoot</div>
      </div>

      {/* MOBILE SEARCH */}
      {mobileMenu && (
        <div className="md:hidden p-3 bg-black border-b border-gray-800">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search store..."
            className="w-full px-4 py-2 rounded-xl bg-gray-800 text-white outline-none"
          />
        </div>
      )}

      {/* BODY */}
      <div className="flex flex-col md:flex-row flex-1 ">

        {/* SIDEBAR */}
        <div className="w-full md:w-1/4 p-3 md:p-4 border-b md:border-b-0 md:border-r border-gray-800">
          <h2 className="text-base md:text-lg font-semibold mb-3">My Stores</h2>

          <div className="flex md:block gap-2 overflow-x-auto md:overflow-visible md:space-y-3 ">
            {filteredStores.map((store, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelected(store)}
                className={`min-w-[140px] md:min-w-full p-3 rounded-xl cursor-pointer transition ${selected.name === store.name ? "bg-purple-600" : "bg-gray-800"}`}
              >
                {store.name}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CENTER */}
        <div className="flex-1 flex items-center justify-center p-4 md:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-md p-5 md:p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-gray-700 shadow-2xl"
            >
              <h2 className="text-xl md:text-2xl font-bold mb-5">
                {selected.name}
              </h2>

              <div className="space-y-3 text-gray-300 text-sm md:text-base">
                <p>⭐ Positive Feedback: <span className="text-white font-semibold">{selected.feedback}</span></p>
                <p>📦 Items Sold: <span className="text-white font-semibold">{selected.sold}</span></p>
                <p>👥 Followers: <span className="text-white font-semibold">{selected.followers}</span></p>
              </div>

              <button
                onClick={() => window.open(selected.link, "_blank")}
                className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:opacity-90"
              >
                Visit Store
              </button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-full md:w-1/4 p-3 md:p-4 border-t md:border-t-0 md:border-l border-gray-800">
          <h2 className="text-base md:text-lg font-semibold mb-3">Summary</h2>

          <div className="space-y-2 text-sm text-gray-300">
            <p>Total Stores: {storesData.length}</p>
            <p>Best Store: Empire Ship</p>
            <p>System Status: Active</p>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="text-center p-4 border-t border-gray-800 text-gray-400 text-xs md:text-sm">
        © 2026 Store Hub • Rameez Rajpoot • +92-XXX-XXXXXXX • your@email.com
      </div>

    </div>
  );
}
