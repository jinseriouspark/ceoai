export default function HeroIllustration() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 500 400" fill="none" className="max-w-[500px]">
      {/* 배경 장식 */}
      <circle cx="50" cy="80" r="4" fill="#4A7CFF" opacity="0.2" className="animate-pulse-soft" />
      <circle cx="400" cy="60" r="5" fill="#4A7CFF" opacity="0.2" className="animate-pulse-soft" />
      <circle cx="420" cy="340" r="4" fill="#4A7CFF" opacity="0.15" />

      {/* 대표 노동 구조 (상단) */}
      <g transform="translate(250, 100)">
        <text x="0" y="-40" textAnchor="middle" fontSize="12" fill="#E85D5D" fontWeight="600">대표 노동 구조</text>
        <circle cx="0" cy="0" r="20" fill="#E85D5D" opacity="0.15" stroke="#E85D5D" strokeWidth="1.5" />
        <text x="0" y="4" textAnchor="middle" fontSize="9" fill="#E85D5D" fontWeight="700">CEO</text>
        {/* 화살표들 (모든 것이 CEO로) */}
        {[-60, -30, 30, 60].map((x, i) => (
          <g key={i}>
            <line x1={x} y1={40} x2={x * 0.3} y2={22} stroke="#E85D5D" strokeWidth="1" opacity="0.4" />
            <circle cx={x} cy={45} r="6" fill="#E85D5D" opacity="0.2" />
          </g>
        ))}
      </g>

      {/* 화살표: 전환 */}
      <path d="M250 160 L250 220" stroke="#1B2A4A" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4">
        <animate attributeName="stroke-dashoffset" from="8" to="0" dur="1s" repeatCount="indefinite" />
      </path>
      <text x="270" y="195" fontSize="10" fill="#4A7CFF" fontWeight="600">전환</text>

      {/* 시스템 구조 (하단) */}
      <g transform="translate(250, 300)">
        <text x="0" y="-60" textAnchor="middle" fontSize="12" fill="#3DB88C" fontWeight="600">시스템 구조</text>
        <circle cx="0" cy="0" r="14" fill="#1B2A4A" />
        <text x="0" y="4" textAnchor="middle" fontSize="7" fill="white" fontWeight="700">CEO</text>
        {/* 6축 */}
        {[
          { angle: -90, label: '의존도', color: '#E85D5D' },
          { angle: -30, label: '복잡도', color: '#F5A623' },
          { angle: 30, label: '의사결정', color: '#8B5CF6' },
          { angle: 90, label: '시스템', color: '#3DB88C' },
          { angle: 150, label: '반복문제', color: '#4A7CFF' },
          { angle: 210, label: '구조', color: '#1B2A4A' },
        ].map((axis, i) => {
          const r = 45
          const x = r * Math.cos((axis.angle * Math.PI) / 180)
          const y = r * Math.sin((axis.angle * Math.PI) / 180)
          const lx = (r + 20) * Math.cos((axis.angle * Math.PI) / 180)
          const ly = (r + 20) * Math.sin((axis.angle * Math.PI) / 180)
          return (
            <g key={i}>
              <line x1={0} y1={0} x2={x} y2={y} stroke={axis.color} strokeWidth="1.5" opacity="0.5" />
              <circle cx={x} cy={y} r="5" fill={axis.color} opacity="0.7" />
              <text x={lx} y={ly + 3} textAnchor="middle" fontSize="8" fill="#1B2A4A" fontWeight="500">{axis.label}</text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}
