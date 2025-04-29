import React from "react";

interface ButtonProp {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export function Button({
  className,
  children,
  onClick,
  type = "button",
}: ButtonProp) {
  return (
    <button
      className={`p-2 rounded bg-indigo-500 text-lg font-bold text-white cursor-pointer hover:bg-indigo-700 ${className}`}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}
