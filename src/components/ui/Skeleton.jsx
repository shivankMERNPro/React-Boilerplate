import React from "react";

export default function Skeleton({ className = "", variant = "rectangular", width, height }) {
  const style = { width, height };
  
  const variantClasses = {
    text: "rounded-md",
    circular: "rounded-full",
    rectangular: "rounded-lg",
  };

  return (
    <div
      className={`animate-pulse bg-gray-200 ${variantClasses[variant]} ${className}`}
      style={style}
    ></div>
  );
}
