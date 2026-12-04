'use client';

import React, { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, description, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      dialog.showModal();
      // autoFocus React berjalan sebelum dialog tampil, jadi fokus field pertama dilakukan di sini.
      dialog.querySelector<HTMLElement>('input, select')?.focus();
    } else {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm overscroll-contain rounded-xl border border-gray-200 bg-white shadow-xl backdrop:overflow-hidden backdrop:overscroll-contain backdrop:bg-black/40 backdrop:backdrop-blur-[2px]"
    >
      {isOpen && (
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-gray-100">
            <div>
              <h3 id={titleId} className="text-[15px] font-bold text-gray-900 flex items-center gap-2">
                {title}
              </h3>
              {description && (
                <p className="mt-1 text-[13px] text-gray-500 leading-relaxed">{description}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors -mr-1 -mt-0.5"
              aria-label="Tutup Modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="pt-4">{children}</div>
        </div>
      )}
    </dialog>
  );
}
