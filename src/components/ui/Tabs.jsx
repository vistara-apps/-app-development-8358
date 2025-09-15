import React from 'react';

export default function Tabs({ options, value, onChange, variant = 'default' }) {
  const baseTabClasses = 'px-4 py-2 text-sm font-medium transition-colors rounded-lg';
  
  const variants = {
    default: {
      active: 'bg-primary text-white',
      inactive: 'text-textSecondary hover:text-textPrimary hover:bg-primary/10'
    },
    pill: {
      active: 'bg-accent text-white',
      inactive: 'text-textSecondary hover:text-textPrimary hover:bg-accent/10'
    }
  };
  
  return (
    <div className="flex space-x-1 bg-surface border border-border rounded-lg p-1">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`${baseTabClasses} ${
            value === option.value 
              ? variants[variant].active 
              : variants[variant].inactive
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}