"use client";

import React, { useState, useEffect } from "react";

interface SeatMapProps {
  aircraftModel: string;
  classType: string;
  passengers: number;
  onSeatSelect: (seats: string[]) => void;
}

const SeatMap: React.FC<SeatMapProps> = ({ aircraftModel, classType, passengers, onSeatSelect }) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  // Generate a mock seat configuration based on aircraft
  // Simplified: 2-2 for Business, 3-3 for Economy
  const rows = classType === "Business" ? 5 : 20;
  const seatsPerRow = classType === "Business" ? 4 : 6;
  const aisleIndex = classType === "Business" ? 2 : 3; // Index after which aisle appears

  const handleSeatClick = (seatId: string) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(id => id !== seatId));
    } else {
      if (selectedSeats.length < passengers) {
        setSelectedSeats(prev => [...prev, seatId]);
      } else {
        // If max passengers reached, maybe replace the last one or show warning
        // For better UX, let's remove the first selected and add the new one
        if (passengers === 1) {
            setSelectedSeats([seatId]);
        } else {
            alert(`You can only select ${passengers} seats.`);
        }
      }
    }
  };

  useEffect(() => {
    onSeatSelect(selectedSeats);
  }, [selectedSeats, onSeatSelect]);

  const renderSeat = (row: number, col: number) => {
    // Convert col index to letter (0->A, 1->B, etc.)
    // For 3-3 layout: 0,1,2 -> A,B,C | 3,4,5 -> D,E,F
    // For 2-2 layout: 0,1 -> A,C | 2,3 -> D,F (Skip B and E for business usually, but simple A,B - C,D works too)
    
    let letter;
    if (classType === "Business") {
        letter = String.fromCharCode(65 + col); // A, B, C, D
    } else {
        letter = String.fromCharCode(65 + col); // A, B, C, D, E, F
    }

    const seatId = `${row}${letter}`;
    const isSelected = selectedSeats.includes(seatId);
    
    // Random occupied seats for realism (deterministic based on seatId)
    const seed = seatId.charCodeAt(0) + seatId.charCodeAt(1);
    const isOccupied = !isSelected && (seed % 7 === 0); 

    return (
      <button
        key={seatId}
        disabled={isOccupied}
        onClick={() => handleSeatClick(seatId)}
        className={`
          w-8 h-8 md:w-10 md:h-10 rounded-t-lg md:rounded-t-xl mb-1 text-xs font-bold flex items-center justify-center transition
          ${isSelected 
            ? "bg-green-500 text-white border-green-600 shadow-md transform scale-105" 
            : isOccupied 
              ? "bg-gray-300 text-gray-500 cursor-not-allowed" 
              : "bg-blue-100 text-blue-800 hover:bg-blue-200 border border-blue-200"}
        `}
        title={isOccupied ? "Occupied" : `Seat ${seatId}`}
      >
        {seatId}
      </button>
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
      <h3 className="text-xl font-bold text-gray-800 mb-2">Select Seats</h3>
      <p className="text-sm text-gray-500 mb-6 flex items-center gap-4">
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded-full"></span> Selected</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-100 border border-blue-200 rounded-full"></span> Available ({classType})</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 bg-gray-300 rounded-full"></span> Occupied</span>
      </p>

      <div className="flex justify-center overflow-x-auto pb-4">
          <div className="flex flex-col gap-2 relative min-w-[300px]">
             {/* Front of plane indicator */}
             <div className="w-full text-center text-gray-300 text-xs font-bold uppercase tracking-widest mb-4 border-b pb-2">Cockpit</div>

              {Array.from({ length: rows }).map((_, rowIndex) => {
                  const rowNum = rowIndex + 1; // 1-based row number
                  // Add gap for exit rows or sections? keeping simple
                  return (
                      <div key={rowIndex} className="flex items-center justify-center gap-8 md:gap-12">
                          {/* Left Side */}
                          <div className="flex gap-1">
                              {Array.from({ length: seatsPerRow / 2 }).map((_, colIndex) => renderSeat(rowNum, colIndex))}
                          </div>

                          {/* Aisle - Row Number */}
                          <div className="text-xs text-gray-400 font-mono w-4 text-center">{rowNum}</div>

                          {/* Right Side */}
                          <div className="flex gap-1">
                              {Array.from({ length: seatsPerRow / 2 }).map((_, colIndex) => renderSeat(rowNum, colIndex + (seatsPerRow / 2)))}
                          </div>
                      </div>
                  )
              })}
          </div>
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg flex justify-between items-center">
        <div>
            <p className="text-sm text-gray-600">Selected Seats:</p>
            <p className="font-bold text-lg text-[#0A1F44]">{selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</p>
        </div>
        {selectedSeats.length < passengers && (
            <div className="text-red-500 text-xs font-bold animate-pulse">
                Select {passengers - selectedSeats.length} more seat(s)
            </div>
        )}
      </div>
    </div>
  );
};

export default SeatMap;
