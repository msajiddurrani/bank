/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface LuminaLogoProps {
  className?: string;
  size?: number | string;
  glow?: boolean;
}

export const LuminaLogo: React.FC<LuminaLogoProps> = React.memo(({ 
  className = "", 
  size = "100%", 
  glow = true 
}) => {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size }}>
      {/* Soft ambient branding glow behind logo */}
      {glow && (
        <motion.div 
          animate={{ 
            opacity: [0.15, 0.35, 0.15],
            scale: [0.95, 1.15, 0.95]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-gradient-to-tr from-indigo-500 via-purple-500 to-emerald-400 blur-md rounded-xl"
        />
      )}

      {/* Main Vector Logo Container */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full select-none"
      >
        <defs>
          {/* Main Luminescent Gradient */}
          <linearGradient id="luminaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" /> {/* Indigo-600 */}
            <stop offset="50%" stopColor="#8B5CF6" /> {/* Purple-500 */}
            <stop offset="100%" stopColor="#10B981" /> {/* Emerald-550 */}
          </linearGradient>

          {/* Golden/Silver Luxury Metallic Accent */}
          <linearGradient id="goldAccent" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" /> {/* Amber */}
            <stop offset="50%" stopColor="#818CF8" /> {/* Indigo-400 */}
            <stop offset="100%" stopColor="#34D399" /> {/* Emerald-400 */}
          </linearGradient>

          {/* Inner crystal glass glow shadow */}
          <radialGradient id="crystalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="80%" stopColor="#4F46E5" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer Hexasection Ring (Light Trails) */}
        <motion.path
          d="M50 8L86 29V71L50 92L14 71V29L50 8Z"
          stroke="url(#luminaGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.1 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
        />

        {/* Rotated Crystal Square (Diamond Vault representation) */}
        <motion.rect
          x="26"
          y="26"
          width="48"
          height="48"
          rx="10"
          transform="rotate(45 50 50)"
          stroke="url(#goldAccent)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="url(#crystalGlow)"
          animate={{ 
            boxShadow: "0 0 16px rgba(139, 92, 246, 0.4)",
            rotate: [45, 135, 45]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />

        {/* Centered stylized Capital "L" that doubles as a path towards growth */}
        <motion.path
          d="M44 32V60C44 62.2 45.8 64 48 64H62"
          stroke="url(#luminaGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ 
            opacity: [0.9, 1, 0.9],
            strokeWidth: [6, 6.5, 6] 
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Dynamic Light Particle Spark near the corner of L representing pure intellect/wealth */}
        <motion.circle
          cx="62"
          cy="64"
          r="4.5"
          fill="#34D399"
          animate={{
            scale: [0.8, 1.4, 0.8],
            opacity: [0.7, 1, 0.7],
            fill: ["#34D399", "#818CF8", "#34D399"]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Opposite Spark for symmetrical premium alignment */}
        <motion.circle
          cx="38"
          cy="36"
          r="3"
          fill="#818CF8"
          animate={{
            scale: [1.2, 0.7, 1.2],
            opacity: [0.5, 0.9, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </svg>
    </div>
  );
});

LuminaLogo.displayName = "LuminaLogo";
