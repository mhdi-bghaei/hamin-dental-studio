"use client";

import { useState, useRef, useCallback } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  alt: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  alt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setPosition(percent);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <div
      ref={containerRef}
      dir="ltr"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="slider"
      aria-label="مقایسه قبل و بعد درمان"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 4));
        if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 4));
      }}
      className="relative w-full aspect-square rounded-[28px] overflow-hidden select-none touch-none cursor-ew-resize shadow-xl border border-blue-100 bg-slate-100"
    >
      {/* لایه زیرین: تصویر بعد از درمان (سمت راست) */}
      <img
        src={afterImage}
        alt={`بعد از درمان - ${alt}`}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* لایه رویی: تصویر قبل از درمان (سمت چپ با برش داینامیک) */}
      <img
        src={beforeImage}
        alt={`قبل از درمان - ${alt}`}
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* برچسب‌های قبل و بعد */}
      <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md text-white text-xs font-bold pointer-events-none">
        قبل
      </span>
      <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[#1652B8]/85 backdrop-blur-md text-white text-xs font-bold pointer-events-none">
        بعد
      </span>

      {/* خط عمودی جداکننده و دستگیره شیشه‌ای وسط */}
      <div
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 -translate-x-1/2 z-20 flex items-center justify-center pointer-events-none"
      >
        <div className="w-[2.5px] h-full bg-[#2B7FFF] shadow-[0_0_12px_rgba(43,127,255,0.9)]" />
        <div
          className={`absolute w-16 h-16 rounded-full bg-white/30 backdrop-blur-md border border-white/80 shadow-lg flex flex-col items-center justify-center text-white transition-transform duration-150 ${
            isDragging ? "scale-110 bg-white/40" : ""
          }`}
        >
          <span className="text-[11px] font-extrabold drop-shadow">کشیدن</span>
          <MoveHorizontal className="w-4 h-4 drop-shadow mt-0.5" />
        </div>
      </div>
    </div>
  );
}