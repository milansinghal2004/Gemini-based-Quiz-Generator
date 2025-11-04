import React from 'react';

interface LoadingSpinnerProps {
    text: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ text }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
      <svg className="w-16 h-16 animate-spin text-purple-500" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle 
          cx="50" 
          cy="50" 
          r="45" 
          stroke="currentColor" 
          strokeWidth="10" 
          fill="none" 
          strokeDasharray="283" 
          strokeDashoffset="212"
          strokeLinecap="round"
          className="opacity-20"
        />
        <circle 
          cx="50" 
          cy="50" 
          r="45" 
          stroke="currentColor" 
          strokeWidth="10" 
          fill="none" 
          strokeDasharray="283" 
          strokeDashoffset="70"
          strokeLinecap="round"
        />
      </svg>
      <p className="text-xl text-gray-300 animate-pulse">{text}</p>
    </div>
  );
};

export default LoadingSpinner;