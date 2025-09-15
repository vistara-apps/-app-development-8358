import React from 'react';

export default function Card({ children, className = '', variant = 'default', ...props }) {
  const baseClasses = 'bg-surface rounded-lg shadow-card border border-border';
  
  const variants = {
    default: '',
    featured: 'ring-2 ring-primary shadow-modal',
    transaction: 'hover:shadow-modal transition-shadow duration-250'
  };
  
  const classes = `${baseClasses} ${variants[variant]} ${className}`;
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}