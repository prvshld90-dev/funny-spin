'use client';

import { Slice } from '@/types';
import { sliceArcPath, labelPosition } from '@/lib/sliceGeometry';

const CX = 200;
const CY = 200;
const R = 180;

interface Props {
  slices: Slice[];
  rotation: number;
}

export default function WheelCanvas({ slices, rotation }: Props) {
  const sliceDeg = 360 / slices.length;

  return (
    <svg
      viewBox="0 0 400 400"
      width={400}
      height={400}
      aria-label="룰렛 휠"
    >
      {/* Decorative outer ring */}
      <circle cx={CX} cy={CY} r={R + 6} fill="none" stroke="#fbbf24" strokeWidth={8} />
      <circle cx={CX} cy={CY} r={R + 12} fill="none" stroke="#92400e" strokeWidth={3} />

      {/* Spinning group */}
      <g
        style={{
          transform: `rotate(${rotation}deg)`,
          transformOrigin: `${CX}px ${CY}px`,
        }}
      >
        {slices.map((slice, i) => {
          const startAngle = i * sliceDeg;
          const endAngle = startAngle + sliceDeg;
          const midAngle = startAngle + sliceDeg / 2;
          const d = sliceArcPath(CX, CY, R, startAngle, endAngle);
          const lp = labelPosition(CX, CY, R, midAngle);
          const fontSize = sliceDeg < 25 ? 9 : sliceDeg < 40 ? 11 : 13;

          return (
            <g key={slice.id}>
              <path d={d} fill={slice.color} stroke="#1e293b" strokeWidth={1.5} />
              <text
                x={lp.x}
                y={lp.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={fontSize}
                fontWeight="bold"
                fill="#1e293b"
                style={{
                  transform: `rotate(${midAngle}deg)`,
                  transformOrigin: `${lp.x}px ${lp.y}px`,
                }}
              >
                {slice.label.length > 7 ? slice.label.slice(0, 6) + '…' : slice.label}
              </text>
            </g>
          );
        })}

        {/* Center hub */}
        <circle cx={CX} cy={CY} r={22} fill="#1e293b" />
        <circle cx={CX} cy={CY} r={16} fill="#334155" />
        <circle cx={CX} cy={CY} r={6} fill="#fbbf24" />
      </g>
    </svg>
  );
}
