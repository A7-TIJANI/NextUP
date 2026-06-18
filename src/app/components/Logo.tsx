interface LogoProps {
  variant?: "color" | "white" | "black";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({ variant = "color", size = "md", className = "" }: LogoProps) {
  const sizes = {
    sm: "h-8",
    md: "h-12",
    lg: "h-16",
  };

  const textColor = variant === "white" ? "text-white" : variant === "black" ? "text-black" : "text-[#155079]";

  return (
    <div className={`relative inline-flex items-center ${sizes[size]} ${className}`}>
      {/* Triangle Logo */}
      <svg 
        viewBox="0 0 100 100" 
        className="h-full w-auto"
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
      >
        {/* Yellow/Lime stripe */}
        <path
          d="M30 15 L70 15 L50 50 Z"
          fill="#dae794"
          opacity="0.9"
        />
        {/* Teal layer */}
        <path
          d="M25 25 L65 35 L35 65 Z"
          fill="#32a3a7"
          opacity="0.9"
        />
        {/* Dark blue layer */}
        <path
          d="M30 40 L70 50 L40 85 Z"
          fill="#155079"
          opacity="0.95"
        />
      </svg>

      {/* Text Logo */}
      <div className={`ml-1 flex items-center ${textColor}`} style={{ fontFamily: "'Bebas Neue', cursive" }}>
        <span className="text-[1.5em] font-bold tracking-wider leading-none">NEXT</span>
        <span className="text-[1.5em] font-bold tracking-wider leading-none">UP</span>
      </div>
    </div>
  );
}
