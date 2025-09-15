import React from 'react';

export default function Input({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  className = '', 
  icon,
  disabled = false,
  ...props 
}) {
  const baseClasses = 'w-full px-3 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors';
  const classes = `${baseClasses} ${icon ? 'pl-10' : ''} ${className}`;
  
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary">
          {icon}
        </div>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={classes}
        disabled={disabled}
        {...props}
      />
    </div>
  );
}