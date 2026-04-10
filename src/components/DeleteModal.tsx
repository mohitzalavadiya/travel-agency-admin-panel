"use client";

import React from "react";
import { AlertTriangle, X, Trash2, Loader2 } from "lucide-react";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  itemName: string;
  loading?: boolean;
}

export const DeleteModal = ({ isOpen, onClose, onConfirm, title, itemName, loading }: DeleteModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-secondary/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl relative animate-scale-in border border-white/10">
        <div className="p-8 pb-0 flex justify-end">
          <button onClick={onClose} className="p-1.5 hover:bg-accent rounded-lg transition-colors">
            <X size={16} className="text-gray-400" />
          </button>
        </div>

        <div className="p-8 pt-0 flex flex-col items-center text-center gap-6">
          <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 shadow-inner">
            <AlertTriangle size={32} />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-black text-secondary uppercase tracking-tight">{title}</h3>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
              Confirm deletion of <span className="text-secondary font-black">&quot;{itemName}&quot;</span>? This action is irreversible.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full mt-2">
            <button 
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-xl border border-gray-100 font-black text-[10px] text-gray-400 uppercase tracking-widest hover:bg-accent transition-all active:scale-95"
            >
              Cancel
            </button>
            <button 
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-xl bg-red-500 text-white font-black text-[10px] uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg shadow-red-500/20 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? <Loader2 className="animate-spin" size={14} /> : <Trash2 size={14} />}
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
