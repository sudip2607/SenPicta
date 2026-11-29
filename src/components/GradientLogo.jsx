import React, { useEffect, useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

export default function GradientLogo({ className = 'w-10 h-10', hover = false }) {
  const { theme } = useTheme();
  const svgRef = useRef(null);

  useEffect(() => {
    const applyGradient = async () => {
      if (!svgRef.current) return;

      try {
        // Fetch the SVG
        const response = await fetch('/senpicta-logo-original.svg');
        const svgText = await response.text();

        // Parse the SVG
        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
        
        if (svgDoc.documentElement.tagName === 'svg') {
          // Extract gradient colors
          const gradientMatch = theme.gradientCSS.match(/#[0-9A-Fa-f]{6}/g);
          const color1 = gradientMatch?.[0] || theme.primary;
          const color2 = gradientMatch?.[1] || theme.secondary;

          // Add or update gradient definition
          let defs = svgDoc.querySelector('defs');
          if (!defs) {
            defs = svgDoc.createElementNS('http://www.w3.org/2000/svg', 'defs');
            svgDoc.documentElement.insertBefore(defs, svgDoc.documentElement.firstChild);
          }

          // Remove old gradient if exists
          const oldGradient = defs.querySelector('#themGradient');
          if (oldGradient) oldGradient.remove();

          // Create new gradient
          const gradient = svgDoc.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
          gradient.setAttribute('id', 'themGradient');
          gradient.setAttribute('x1', '0%');
          gradient.setAttribute('y1', '0%');
          gradient.setAttribute('x2', '135%');
          gradient.setAttribute('y2', '135%');

          const stop1 = svgDoc.createElementNS('http://www.w3.org/2000/svg', 'stop');
          stop1.setAttribute('offset', '0%');
          stop1.setAttribute('stopColor', color1);
          gradient.appendChild(stop1);

          const stop2 = svgDoc.createElementNS('http://www.w3.org/2000/svg', 'stop');
          stop2.setAttribute('offset', '100%');
          stop2.setAttribute('stopColor', color2);
          gradient.appendChild(stop2);

          defs.appendChild(gradient);

          // Apply gradient to all paths and shapes
          const paths = svgDoc.querySelectorAll('path, circle, rect, polygon');
          paths.forEach(el => {
            const fill = el.getAttribute('fill');
            const stroke = el.getAttribute('stroke');
            
            // If element is black or dark colored, apply gradient
            if (fill === 'black' || fill === '#000' || fill === '#000000' || !fill || fill === 'none') {
              el.setAttribute('fill', 'url(#themGradient)');
            }
            if (stroke === 'black' || stroke === '#000' || stroke === '#000000') {
              el.setAttribute('stroke', 'url(#themGradient)');
            }
          });

          // Set the modified SVG to the container
          const svgString = new XMLSerializer().serializeToString(svgDoc.documentElement);
          svgRef.current.innerHTML = svgString;
        }
      } catch (error) {
        console.error('Error loading gradient logo:', error);
      }
    };

    applyGradient();
  }, [theme]);

  return (
    <div
      ref={svgRef}
      className={`${className} ${hover ? 'hover:scale-110 transition-transform' : 'transition-all'} duration-300 inline-block`}
      style={{
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))'
      }}
    />
  );
}
