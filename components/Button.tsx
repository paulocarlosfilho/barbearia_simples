import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-8 py-3 font-bold uppercase tracking-wider rounded transition-all duration-300 transform active:scale-95";
  
  const variants = {
    primary: "bg-gold-500 hover:bg-gold-600 text-white shadow-lg hover:shadow-gold-500/50",
    outline: "border-2 border-white text-white hover:bg-white hover:text-black"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};