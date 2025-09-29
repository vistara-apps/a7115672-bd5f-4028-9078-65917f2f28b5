'use client';

import { useEffect, useRef } from 'react';

interface MiniChartProps {
  data: number[];
  color?: string;
  height?: number;
  className?: string;
}

export function MiniChart({ data, color = '#f59e0b', height = 60, className = '' }: MiniChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !data.length) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.clearRect(0, 0, rect.width, rect.height);

    if (data.length < 2) return;

    // Find min and max values
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;

    // Calculate points
    const points: { x: number; y: number }[] = [];
    const stepX = rect.width / (data.length - 1);

    data.forEach((value, index) => {
      const x = index * stepX;
      const y = rect.height - ((value - min) / range) * (rect.height * 0.8) - rect.height * 0.1;
      points.push({ x, y });
    });

    // Draw line
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });
    ctx.stroke();

    // Fill area under the line
    ctx.lineTo(points[points.length - 1].x, rect.height);
    ctx.lineTo(points[0].x, rect.height);
    ctx.closePath();

    ctx.fillStyle = `${color}20`; // Add transparency
    ctx.fill();

  }, [data, color, height]);

  // Generate mock data if no data provided
  const mockData = data.length > 0 ? data : Array.from({ length: 20 }, () => Math.random() * 100 + 50);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full"
        style={{ height: `${height}px` }}
      />
      {data.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center text-text-secondary text-xs">
          Chart data unavailable
        </div>
      )}
    </div>
  );
}

