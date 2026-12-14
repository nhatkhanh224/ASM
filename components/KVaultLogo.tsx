import React, { useId } from "react";

type KVaultLogoProps = {
  size?: number;
  showWordmark?: boolean;
  className?: string;
};

export default function KVaultLogo({ size = 40, showWordmark = false, className = "" }: KVaultLogoProps) {
  const gradientId = useId().replace(/:/g, "");

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`} aria-label="KVault">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id={gradientId} x1="5" y1="4" x2="43" y2="45" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4F46E5" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${gradientId})`} />
        <rect x="3" y="3" width="42" height="42" rx="12" stroke="white" strokeOpacity="0.16" strokeWidth="2" />
        <path d="M15 12.5V35.5" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <path d="M32 12.5L16.5 24.6L32.5 35.5" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="12.5" r="2.8" fill="#FBBF24" />
      </svg>
      {showWordmark && (
        <span className="text-[1.05em] font-extrabold tracking-[-0.035em] text-slate-800">
          K<span className="text-indigo-600">Vault</span>
        </span>
      )}
    </div>
  );
}
