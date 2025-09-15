import React from 'react';

export default function ProgressBar({ progress = 0, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-primary',
    accent: 'bg-accent'
  };
  
  return (
    <div className={`w-full bg-border rounded-full h-2 ${className}`}>
      <div
        className={`h-2 rounded-full transition-all duration-500 ${variants[variant]}`}
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      ></div>
    </div>
  );
}