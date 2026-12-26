import React, { useId } from "react";

const BrandMark = ({ size = 30 }) => {
  const gradientId = useId();
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#ee7cff" />
          <stop offset=".46" stopColor="#4e6fff" />
          <stop offset="1" stopColor="#559cff" />
        </linearGradient>
      </defs>
      <path fill={`url(#${gradientId})`} d="M2.5 7.5h6.2l4 12 3.3-9.1 3.4 9.1 4-12h6.1l-7.3 19h-5.1l-1.1-3.3-1.2 3.3H9.7z" />
    </svg>
  );
};

export default BrandMark;
