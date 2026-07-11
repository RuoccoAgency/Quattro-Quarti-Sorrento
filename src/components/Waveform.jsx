import React from 'react';

export default function Waveform() {
  return (
    <div className="flex items-end gap-[4px] h-[20px]" aria-hidden="true">
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-1 h-[60%]"></span>
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-2 h-[80%]"></span>
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-3 h-[40%]"></span>
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-4 h-[90%]"></span>
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-5 h-[50%]"></span>
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-6 h-[75%]"></span>
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-1 h-[30%]"></span>
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-2 h-[85%]"></span>
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-3 h-[45%]"></span>
      <span className="w-[1.5px] bg-gold rounded-full animate-eq-4 h-[65%]"></span>
    </div>
  );
}
