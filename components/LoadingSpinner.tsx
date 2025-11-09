
import React from 'react';

interface LoadingSpinnerProps {
  message: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message }) => {
  return (
    <div className="text-center p-8" role="status">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-[#283618] mx-auto"></div>
      <p className="mt-4 text-lg font-semibold text-[#3a2e24]">
        {message}
      </p>
    </div>
  );
};

export default LoadingSpinner;
