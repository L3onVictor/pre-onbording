import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 40 }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src="https://cdn.brandfetch.io/idi6DjAwtF/w/180/h/180/theme/dark/logo.png?c=1dxbfHSJFAPEGdCLU4o5B"
        alt="Brasil TecPar Logo"
        style={{ height: size, width: 'auto' }}
        className="object-contain"
      />
    </div>
  );
};

export default Logo;