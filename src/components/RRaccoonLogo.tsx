import React from "react";
import { RRACCOON_SCOUT_IMG } from "../assets/mascot";

interface LogoProps {
  className?: string;
  size?: number | string;
  showMascotImage?: boolean;
}

export function RRaccoonLogo({ className = "", size = 42, showMascotImage = true }: LogoProps) {
  if (showMascotImage) {
    return (
      <div 
        className={`relative inline-flex items-center justify-center rounded-2xl overflow-hidden ring-2 ring-indigo-500/30 shadow-md ${className}`}
        style={{ width: size, height: size }}
      >
        <img 
          src={RRACCOON_SCOUT_IMG} 
          alt="RRaccoon Mascot" 
          className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute -bottom-1 -right-1 bg-amber-400 text-[8px] font-mono font-black text-slate-950 px-1 rounded-full border border-slate-900 leading-tight">
          AI
        </div>
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="raccoonGrad" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>

      {/* Outer Glow Shield */}
      <rect x="15" y="15" width="170" height="170" rx="42" fill="url(#raccoonGrad)" />
      
      {/* Raccoon Face Shape */}
      <path d="M 60 70 L 40 45 L 75 55 Z" fill="#334155" />
      <path d="M 140 70 L 160 45 L 125 55 Z" fill="#334155" />
      <path d="M 62 68 L 48 50 L 72 58 Z" fill="#F1F5F9" />
      <path d="M 138 68 L 152 50 L 128 58 Z" fill="#F1F5F9" />

      {/* Head */}
      <ellipse cx="100" cy="105" rx="55" ry="45" fill="#E2E8F0" />
      {/* Bandit Mask */}
      <path d="M 52 100 Q 100 120 148 100 Q 155 85 145 80 Q 100 95 55 80 Q 45 85 52 100 Z" fill="#1E293B" />
      {/* Eyes */}
      <circle cx="78" cy="95" r="7" fill="#FFFFFF" />
      <circle cx="122" cy="95" r="7" fill="#FFFFFF" />
      <circle cx="80" cy="95" r="4" fill="#0F172A" />
      <circle cx="124" cy="95" r="4" fill="#0F172A" />
      {/* White catchlight */}
      <circle cx="81" cy="93" r="1.5" fill="#FFFFFF" />
      <circle cx="125" cy="93" r="1.5" fill="#FFFFFF" />

      {/* Academic Glasses */}
      <circle cx="78" cy="95" r="14" stroke="#F59E0B" strokeWidth="3" fill="none" />
      <circle cx="122" cy="95" r="14" stroke="#F59E0B" strokeWidth="3" fill="none" />
      <line x1="92" y1="95" x2="108" y2="95" stroke="#F59E0B" strokeWidth="3" />

      {/* Snout & Nose */}
      <ellipse cx="100" cy="120" rx="18" ry="12" fill="#FFFFFF" />
      <polygon points="94,116 106,116 100,122" fill="#0F172A" />
      <path d="M 100 122 Q 100 128 96 128" stroke="#0F172A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M 100 122 Q 100 128 104 128" stroke="#0F172A" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* Graduation Cap */}
      <polygon points="100,45 150,60 100,72 50,60" fill="#0F172A" />
      <rect x="85" y="65" width="30" height="10" rx="2" fill="#0F172A" />
      {/* Gold Tassel */}
      <circle cx="100" cy="58" r="3" fill="#F59E0B" />
      <path d="M 100 58 Q 130 65 135 80" stroke="#F59E0B" strokeWidth="2" fill="none" />
      <rect x="133" y="78" width="5" height="10" rx="1" fill="#F59E0B" />
    </svg>
  );
}

// Keep backward compatibility export
export { RRaccoonLogo as ResearchBuddyLogo };
