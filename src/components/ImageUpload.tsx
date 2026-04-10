"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import Image from "next/image";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

export default function ImageUpload({ value, onChange, label = "Upload Image" }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        onChange(data.url);
      } else {
        setError(data.message || "Upload failed");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred during upload");
    } finally {
      setUploading(false);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUpload(e.dataTransfer.files[0]);
    }
  };

  const clearImage = () => {
    onChange("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
          {label}
        </label>
        {value && !error && !uploading && (
          <div className="flex items-center gap-1.5 text-emerald-500 text-[10px] font-black uppercase tracking-widest animate-fade-in">
            <CheckCircle size={12} /> Ready
          </div>
        )}
      </div>

      <div 
        className={`relative group h-48 rounded-2xl border-2 border-dashed transition-all duration-300 overflow-hidden flex flex-col items-center justify-center gap-4 cursor-pointer
          ${dragActive ? "border-primary bg-primary/5" : "border-gray-100 bg-accent hover:bg-gray-50 hover:border-gray-200"}
          ${value ? "border-solid border-emerald-100 bg-white" : ""}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !value && fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={onFileChange}
          className="hidden" 
          accept="image/*"
        />

        {value ? (
          <>
            <Image src={value} alt="Preview" fill className="object-cover" />
            <div className="absolute inset-0 bg-secondary/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button 
                type="button"
                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-all border border-white/20 backdrop-blur-md"
              >
                <Upload size={18} />
              </button>
              <button 
                type="button"
                onClick={(e) => { e.stopPropagation(); clearImage(); }}
                className="w-10 h-10 bg-red-500 hover:bg-red-600 rounded-xl flex items-center justify-center text-white transition-all shadow-lg shadow-red-500/20"
              >
                <X size={18} />
              </button>
            </div>
          </>
        ) : uploading ? (
          <div className="flex flex-col items-center gap-3 text-secondary animate-pulse">
            <div className="relative">
              <Loader2 className="animate-spin text-primary" size={32} />
              <div className="absolute inset-0 blur-lg bg-primary/20 animate-pulse"></div>
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Processing Visual</p>
          </div>
        ) : (
          <div className="text-center p-6 space-y-4">
            <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-300 group-hover:text-primary group-hover:scale-110 transition-all duration-500 mx-auto">
              <Upload size={20} />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-secondary uppercase tracking-widest">Select Image</p>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">Drag-n-drop or browse</p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-500 text-[10px] font-black uppercase tracking-widest p-3 bg-red-50 rounded-xl border border-red-100 animate-fade-in">
          <AlertCircle size={14} /> {error}
        </div>
      )}
    </div>
  );
}
