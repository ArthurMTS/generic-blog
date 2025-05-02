import React, { MouseEvent, useEffect } from "react";

import CloseIcon from "@/assets/x.svg";

interface PopUpWrapperProps {
  open: boolean;
  closePopUp: () => void;
  children: React.ReactNode;
  className?: string;
}

export function PopUpWrapper({
  open,
  closePopUp,
  children,
  className,
}: PopUpWrapperProps) {
  const onPopUpClick = (e: MouseEvent) => {
    e.stopPropagation();
  };

  useEffect(() => {
    const handleScrollInBody = () => {
      const body = document.querySelector("body");

      open
        ? body?.classList.add("no-scroll")
        : body?.classList.remove("no-scroll");
    };

    handleScrollInBody();
  }, [open]);

  return (
    <section
      className={`bg-transparent w-full h-full fixed top-0 left-0 items-center justify-center cursor-pointer ${
        open ? "flex" : "hidden"
      }`}
      onClick={closePopUp}
    >
      <div
        className={`bg-slate-900 w-4/5 h-9/10 relative rounded-xl px-10 border-1 border-slate-400 cursor-default py-5 flex gap-2 z-10 ${className}`}
        onClick={onPopUpClick}
      >
        {children}

        <button
          className="absolute top-3 right-3 cursor-pointer"
          onClick={closePopUp}
        >
          <img src={CloseIcon} width={30} alt="Close icon" />
        </button>
      </div>
    </section>
  );
}
