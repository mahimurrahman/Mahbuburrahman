import React from "react";

export function BrandLogo({
  className = "w-[20px] h-[20px]",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={`mr-monogram ${className}`}
    >
      <path
        className="mr-letters"
        fill={color}
        d="M6 40V9H12L21 21L30 9H36V40H30V18.5L21 30.2L12 18.5V40H6Z"
      />
      <path
        className="mr-letters"
        fill={color}
        fillRule="evenodd"
        d="M30 9H36.8C41.8 9 44.5 12.2 44.5 16.8C44.5 20.8 41.8 23.6 37.8 24.3L44.5 40H38.2L31.8 24.8H30V9ZM36 14V19.6H36.8C38.6 19.6 39.5 18.5 39.5 16.8C39.5 15.1 38.6 14 36.8 14H36Z"
      />
      <path
        className="mr-nib"
        fill={color}
        d="M21 4.5L24.6 10L21 14.8L17.4 10L21 4.5Z"
      />
    </svg>
  );
}
