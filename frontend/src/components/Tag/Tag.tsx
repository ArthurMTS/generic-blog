import React from "react";

interface TagProps {
  children: React.ReactNode;
}

export function Tag({ children }: TagProps) {
  return (
    <li className="text-slate-100 bg-indigo-500 px-1 rounded">{children}</li>
  );
}
