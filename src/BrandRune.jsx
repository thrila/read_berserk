// The Brand of Sacrifice — iconic symbol from Berserk
export default function BrandRune({ className = '', size = 180 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer circle */}
      <circle cx="100" cy="100" r="90" stroke="#8B0000" strokeWidth="2" opacity="0.4" />
      <circle cx="100" cy="100" r="85" stroke="#8B0000" strokeWidth="1" opacity="0.2" />

      {/* Main brand shape - stylized sacrificial mark */}
      {/* Vertical spine */}
      <line x1="100" y1="20" x2="100" y2="180" stroke="#8B0000" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Horizontal bar */}
      <line x1="40" y1="80" x2="160" y2="80" stroke="#8B0000" strokeWidth="3.5" strokeLinecap="round"/>

      {/* Left upper wing */}
      <path d="M100 80 L45 30" stroke="#8B0000" strokeWidth="3" strokeLinecap="round"/>
      <path d="M100 80 L40 55" stroke="#8B0000" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>

      {/* Right upper wing */}
      <path d="M100 80 L155 30" stroke="#8B0000" strokeWidth="3" strokeLinecap="round"/>
      <path d="M100 80 L160 55" stroke="#8B0000" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>

      {/* Left lower sweep */}
      <path d="M100 80 L40 145" stroke="#8B0000" strokeWidth="2.5" strokeLinecap="round" opacity="0.8"/>
      <path d="M100 80 L55 168" stroke="#8B0000" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>

      {/* Right lower sweep */}
      <path d="M100 80 L160 145" stroke="#8B0000" strokeWidth="2.5" strokeLinecap="round" opacity="0.8"/>
      <path d="M100 80 L145 168" stroke="#8B0000" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>

      {/* Central eye / core */}
      <ellipse cx="100" cy="80" rx="10" ry="12" fill="#8B0000" opacity="0.9"/>
      <ellipse cx="100" cy="80" rx="5" ry="6" fill="#C0392B"/>

      {/* Inner glow circle */}
      <circle cx="100" cy="80" r="3" fill="#D4521A"/>

      {/* Decorative corner marks */}
      <circle cx="100" cy="20" r="3" fill="#8B0000" opacity="0.6"/>
      <circle cx="100" cy="180" r="3" fill="#8B0000" opacity="0.6"/>
      <circle cx="40" cy="80" r="3" fill="#8B0000" opacity="0.6"/>
      <circle cx="160" cy="80" r="3" fill="#8B0000" opacity="0.6"/>

      {/* Radial tick marks */}
      {[0,45,90,135,180,225,270,315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 100 + 88 * Math.cos(rad);
        const y1 = 100 + 88 * Math.sin(rad);
        const x2 = 100 + 80 * Math.cos(rad);
        const y2 = 100 + 80 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8B0000" strokeWidth="1.5" opacity="0.35"/>;
      })}
    </svg>
  );
}
