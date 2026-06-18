interface TrianglePatternProps {
  color?: string;
  opacity?: number;
  density?: "light" | "medium" | "dense";
  className?: string;
}

export function TrianglePattern({ 
  color = "#155079", 
  opacity = 0.1, 
  density = "medium",
  className = "" 
}: TrianglePatternProps) {
  const densityCount = {
    light: 30,
    medium: 50,
    dense: 80,
  };

  const triangleCount = densityCount[density];
  const triangles = [];

  // Generate random triangles
  for (let i = 0; i < triangleCount; i++) {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = 2 + Math.random() * 4;
    const rotation = Math.random() * 360;
    const strokeOpacity = 0.3 + Math.random() * 0.4;

    triangles.push({ x, y, size, rotation, strokeOpacity, id: i });
  }

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg className="w-full h-full" style={{ opacity }}>
        <defs>
          <pattern id="triangle-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            {triangles.map((tri) => (
              <g key={tri.id} transform={`translate(${tri.x}, ${tri.y}) rotate(${tri.rotation})`}>
                <polygon
                  points={`0,${-tri.size} ${tri.size * 0.866},${tri.size / 2} ${-tri.size * 0.866},${tri.size / 2}`}
                  fill="none"
                  stroke={color}
                  strokeWidth="0.3"
                  opacity={tri.strokeOpacity}
                />
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#triangle-pattern)" />
      </svg>
    </div>
  );
}
