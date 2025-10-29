import React from "react";

const VolureLogo = ({ width = 100, height = 100 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 800 800"
    preserveAspectRatio="xMidYMid meet"
    role="img"
    aria-labelledby="title desc"
  >
    <title id="title">Voluré logo</title>
    <desc id="desc">Stylized V logomark with floral elements and the word VOLOURE, gold gradient</desc>

    <defs>
      <linearGradient id="goldGrad" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0%" stopColor="#f8e7d7" />
        <stop offset="25%" stopColor="#f3d7b4" />
        <stop offset="55%" stopColor="#d4a57a" />
        <stop offset="85%" stopColor="#c99e7a" />
        <stop offset="100%" stopColor="#ffdca8" />
      </linearGradient>

      <linearGradient id="shine" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
        <stop offset="60%" stopColor="#ffffff" stopOpacity="0.05" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>

      <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow
          dx="0"
          dy="10"
          stdDeviation="18"
          floodColor="#c99e7a"
          floodOpacity="0.18"
        />
      </filter>

      <radialGradient id="petalGrad" cx="50%" cy="30%" r="60%">
        <stop offset="0%" stopColor="#ffd9c7" stopOpacity="1" />
        <stop offset="70%" stopColor="#f0c9b0" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#d4a57a" stopOpacity="0.7" />
      </radialGradient>
    </defs>

    <g transform="translate(60,90)">
      <path
        d="M120 60
           C 110 40, 80 30, 40 90
           C 20 130, 60 220, 110 300
           C 150 360, 180 320, 230 240
           C 270 180, 340 80, 400 40
           C 380 18, 340 20, 300 30
           C 260 40, 200 70, 160 120
           C 140 150, 130 140, 120 60 Z"
        fill="url(#goldGrad)"
        stroke="#b8865a"
        strokeWidth="2"
        filter="url(#softShadow)"
        transform="translate(30,40) scale(0.75)"
        opacity="1"
      />

      <path
        d="M140 70 C 125 55, 95 45, 55 95 C 40 125, 70 205, 110 265 C 140 310, 170 290, 215 235 C 245 195, 310 95, 360 60"
        fill="none"
        stroke="url(#shine)"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.45"
        transform="translate(30,40) scale(0.75)"
      />

      <path
        d="M380 10 C 400 20, 430 55, 440 85"
        fill="none"
        stroke="#c99e7a"
        strokeWidth="4"
        strokeLinecap="round"
        transform="translate(30,40) scale(0.75)"
        strokeLinejoin="round"
        opacity="0.95"
      />

      <g transform="translate(30,40) scale(0.75)" fill="url(#petalGrad)" opacity="0.95">
        <circle cx="420" cy="90" r="8" />
        <circle cx="410" cy="70" r="6.5" />
        <circle cx="395" cy="55" r="5" />
        <circle cx="380" cy="45" r="4" />
      </g>
    </g>

    <g transform="translate(140,360)">
      <text
        x="0"
        y="0"
        fontFamily="'Playfair Display', serif"
        fontWeight="700"
        fontSize="78"
        letterSpacing="6"
        fill="url(#goldGrad)"
        stroke="#b8865a"
        strokeWidth="0.5"
        paintOrder="stroke"
      >
        VOLOURE
      </text>

      <text
        x="0"
        y="0"
        fontFamily="'Playfair Display', serif"
        fontWeight="700"
        fontSize="78"
        letterSpacing="6"
        fill="url(#shine)"
        style={{ mixBlendMode: "overlay", opacity: 0.55 }}
      >
        VOLOURE
      </text>
    </g>

    <g transform="translate(170,430)" fill="#b8865a" fontFamily="Inter, system-ui, sans-serif">
      <text x="0" y="0" fontSize="18" letterSpacing="2" fontWeight="600">
        BEAUTY & PERSONAL CARE
      </text>
    </g>

    <ellipse
      cx="400"
      cy="420"
      rx="300"
      ry="80"
      fill="none"
      stroke="url(#goldGrad)"
      strokeOpacity="0.06"
      strokeWidth="30"
    />
  </svg>
);

export default VolureLogo;
