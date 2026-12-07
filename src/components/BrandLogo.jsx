import React from 'react';

export function BrandLogo({ color = '#FFFFFF', size = 26 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* House outline */}
      <path
        d="M5 15.5L18 5L31 15.5V30C31 30.8284 30.3284 31.5 29.5 31.5H6.5C5.67157 31.5 5 30.8284 5 30V15.5Z"
        stroke={color}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Leaf inside house */}
      <path
        d="M18 12.5C14.2 15.5 13 19.5 14.5 23.2C15.5 25.4 17.6 26.5 18 26.5C18.4 26.5 20.5 25.4 21.5 23.2C23 19.5 21.8 15.5 18 12.5Z"
        fill={color}
      />
      <path
        d="M18 16.5V26.5M18 21.5L20.4 19.3"
        stroke={color === '#FFFFFF' ? '#234230' : '#F7F5F0'}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
