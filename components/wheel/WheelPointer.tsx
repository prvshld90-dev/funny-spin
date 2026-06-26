export default function WheelPointer() {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10 pointer-events-none">
      <svg width={32} height={40} viewBox="0 0 32 40">
        <polygon
          points="16,36 2,4 30,4"
          fill="#ef4444"
          stroke="#7f1d1d"
          strokeWidth={2}
          strokeLinejoin="round"
          filter="drop-shadow(0 2px 4px rgba(0,0,0,0.5))"
        />
      </svg>
    </div>
  );
}
