import React from 'react';
import { FiArrowRight } from 'react-icons/fi';


const CustomButton = ({
  children,
  variant = 'primary',
  size = 'medium',
  icon = false,
  fullWidth = false,
  className = '',
  ...props
}) => {
  // Variant styles
  const variants = {
    primary: 'bg-[#5B30A6] hover:bg-[#4A2599] text-white shadow-lg hover:shadow-[#5B30A6]/30',
    secondary: 'bg-white text-[#5B30A6] border-2 border-[#5B30A6] hover:bg-[#F5F3FF]',
    ghost: 'bg-transparent text-[#5B30A6] hover:bg-[#F5F3FF]',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  };

  // Size styles
  const sizes = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-5 py-2.5 text-base',
    large: 'px-7 py-3.5 text-lg',
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center
        rounded-lg font-medium
        transition-all duration-300
        transform hover:scale-[1.02] active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-[#5B30A6] focus:ring-offset-2
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
      {icon && (
        <FiArrowRight className={`ml-2 ${size === 'small' ? 'w-4 h-4' : 'w-5 h-5'}`} />
      )}
    </button>
  );
};

export default CustomButton;