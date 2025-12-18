'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

interface TorchGameProps {
  imageSrc: string;
  imageAlt?: string;
}

export default function TorchGame({ imageSrc, imageAlt = 'Hidden image' }: TorchGameProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize mouse position to center of screen
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setMousePosition({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
      });
    }
  }, []);

  // Check for dark mode preference
  useEffect(() => {
    const checkDarkMode = () => {
      if (typeof window !== 'undefined') {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        setIsDarkMode(mediaQuery.matches);

        const handleChange = (e: MediaQueryListEvent) => {
          setIsDarkMode(e.matches);
        };

        // Modern browsers
        if (mediaQuery.addEventListener) {
          mediaQuery.addEventListener('change', handleChange);
          return () => mediaQuery.removeEventListener('change', handleChange);
        } else {
          // Fallback for older browsers
          mediaQuery.addListener(handleChange);
          return () => mediaQuery.removeListener(handleChange);
        }
      }
    };

    return checkDarkMode();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  const torchSize = 200; // Size of the illuminated area

  // Dark mode: only show torch icon on black background
  if (isDarkMode) {
    return (
      <div
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden cursor-none bg-black"
      >
        {/* Torch Icon at Cursor */}
        <div
          className="absolute pointer-events-none z-10 transition-transform duration-75"
          style={{
            left: `${mousePosition.x}px`,
            top: `${mousePosition.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <div className="text-4xl drop-shadow-2xl filter brightness-110">🔦</div>
        </div>
      </div>
    );
  }

  // Light mode: show image with torch game
  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden cursor-none bg-white"
    >
      {/* Background Image */}
      <div className="absolute inset-0 flex items-center justify-center bg-white">
        {!imageError ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-contain"
            quality={100}
            priority
            sizes="100vw"
            unoptimized
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-800 text-xl">
            <p>Image not found. Please add your image to the public folder.</p>
          </div>
        )}
      </div>

      {/* Dark Overlay with Torch Effect */}
      <div
        className="absolute inset-0 bg-black"
        style={{
          maskImage: `radial-gradient(circle ${torchSize}px at ${mousePosition.x}px ${mousePosition.y}px, transparent 0%, transparent 35%, rgba(0,0,0,0.3) 50%, black 100%)`,
          WebkitMaskImage: `radial-gradient(circle ${torchSize}px at ${mousePosition.x}px ${mousePosition.y}px, transparent 0%, transparent 35%, rgba(0,0,0,0.3) 50%, black 100%)`,
        }}
      />

      {/* Torch Icon at Cursor */}
      <div
        className="absolute pointer-events-none z-10 transition-transform duration-75"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div className="text-4xl drop-shadow-2xl filter brightness-110">🔦</div>
      </div>
    </div>
  );
}

