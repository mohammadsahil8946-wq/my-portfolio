// SpiderWeb.jsx — SVG spider web overlay that "breaks" on hover.
// Drop inside any .web-card and the strands shatter outward when hovered.
import React from 'react'

const SpiderWeb = () => {
  // Strand data: lines from corners + radial threads + concentric arcs
  // Each <g class="strand"> gets a different shatter offset via :nth-child in CSS
  return (
    <svg className="web-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      {/* Top-left corner web */}
      <g className="strand"><path d="M0,0 L25,0 M0,0 L0,25" /></g>
      <g className="strand"><path d="M0,0 L18,18" /></g>
      <g className="strand"><path d="M0,8 Q10,8 8,0" /></g>
      <g className="strand"><path d="M0,16 Q14,14 16,0" /></g>
      <g className="strand"><path d="M0,24 Q20,20 24,0" /></g>

      {/* Top-right corner web */}
      <g className="strand"><path d="M100,0 L75,0 M100,0 L100,25" /></g>
      <g className="strand"><path d="M100,0 L82,18" /></g>
      <g className="strand"><path d="M100,8 Q90,8 92,0" /></g>
      <g className="strand"><path d="M100,16 Q86,14 84,0" /></g>
      <g className="strand"><path d="M100,24 Q80,20 76,0" /></g>

      {/* Bottom-left corner web */}
      <g className="strand"><path d="M0,100 L25,100 M0,100 L0,75" /></g>
      <g className="strand"><path d="M0,100 L18,82" /></g>
      <g className="strand"><path d="M0,92 Q10,92 8,100" /></g>
      <g className="strand"><path d="M0,84 Q14,86 16,100" /></g>

      {/* Bottom-right corner web */}
      <g className="strand"><path d="M100,100 L75,100 M100,100 L100,75" /></g>
      <g className="strand"><path d="M100,100 L82,82" /></g>

      {/* Anchor dots at corners */}
      <circle className="anchor" cx="0" cy="0" r="1.2" />
      <circle className="anchor" cx="100" cy="0" r="1.2" />
      <circle className="anchor" cx="0" cy="100" r="1.2" />
      <circle className="anchor" cx="100" cy="100" r="1.2" />
    </svg>
  )
}

export default SpiderWeb
