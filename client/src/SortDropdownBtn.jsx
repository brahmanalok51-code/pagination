import { useState } from "react";

export default function SortDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [sortedData, setSortedData] = useState([5, 2, 9, 1, 7]);

  const sortAscending = () => {
    setSortedData([...sortedData].sort((a, b) => a - b));
    setIsOpen(false);
  };

  const sortDescending = () => {
    setSortedData([...sortedData].sort((a, b) => b - a));
    setIsOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center pt-10 bg-gray-100">
      
      
      <div className="relative">
        
       
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-10 py-4 text-lg font-semibold text-white
                     bg-gradient-to-r from-indigo-500 to-purple-600
                     rounded-full shadow-lg
                     hover:scale-105 hover:shadow-xl
                     transition-all duration-300"
        >
          Sort Data
        </button>

       
        {isOpen && (
          <div className="absolute left-1/2 -translate-x-1/2 mt-4 w-52
                          bg-white rounded-xl shadow-xl overflow-hidden">
            <button
              onClick={sortAscending}
              className="w-full px-6 py-3 text-left text-gray-700
                         hover:bg-indigo-50 transition"
            >
              Ascending ↑
            </button>
            <button
              onClick={sortDescending}
              className="w-full px-6 py-3 text-left text-gray-700
                         hover:bg-indigo-50 transition"
            >
              Descending ↓
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 text-lg text-gray-800">
        <span className="font-semibold">Sorted Data:</span>{" "}
        {sortedData.join(", ")}
      </div>
    </div>
  );
}
