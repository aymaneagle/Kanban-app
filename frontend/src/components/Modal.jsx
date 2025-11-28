import React from 'react';

export default function Modal({ open, onClose, children }) {
  if(!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded w-96">
        <button onClick={onClose} className="float-right font-bold text-red-500">X</button>
        {children}
      </div>
    </div>
  );
}
