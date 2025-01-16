"use client";

import { useEffect, useRef } from "react";
import useCss from "@/utils/useCss";

import Close from "@/icons/close";

function Dialog({ children, className, Title = "", isOpen, setClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [isOpen]);

  return <dialog
    ref={dialogRef}
    className={useCss("w-96 p-2 border-2 border-gray-800 rounded-md backdrop:backdrop-blur-sm", className)}
  >
    <div className={`flex items-center ${Title ? "justify-between" : "justify-end"}  mb-1`}>
      {Title && <h2 className="font-black text-2xl">{Title}</h2>}
      <button
        type="button"
        onClick={event => setClose(prev => !prev)}
        className="bg-rose-400 p-1 border-2 border-gray-800 rounded-md"
      ><Close />
      </button>
    </div>
    {children}
  </dialog>
}

export default Dialog;