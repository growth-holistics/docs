import React from 'react';

type Props = {
  className?: string;
  size?: number;
};

export default function ChevronIcon({className, size = 14}: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true">
      <path
        fill="currentColor"
        d="M15.707 11.293a1 1 0 0 1 0 1.414l-5.657 5.657a1 1 0 1 1-1.414-1.414l4.95-4.95l-4.95-4.95a1 1 0 0 1 1.414-1.414z"
      />
    </svg>
  );
}
