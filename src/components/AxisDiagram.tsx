import { useState } from 'react'

const axes = [
  { id: 'dependency', label: '대표 의존도', angle: -90, color: '#E85D5D' },
  { id: 'complexity', label: '운영 복잡도', angle: -30, color: '#F5A623' },
  { id: 'decision', label: '의사결정 집중도', angle: 30, color: '#8B5CF6' },
  { id: 'system', label: '운영 시스템', angle: 90, color: '#3DB88C' },
  { id: 'problem', label: '반복 문제', angle: 150, color: '#4A7CFF' },
  { id: 'structure', label: '구조 명확도', angle: 210, color: '#1B2A4A' },
]

interface Props {
  scores?: Record<string, number>
}

export default function AxisDiagram({ scores }: Props) {
  const [active, setActive] = useState<string | null>(null)
  const cx = 200, cy = 200, r = 130

  const getPoint = (angle: number, radius: number) => ({
    x: cx + radius * Math.cos((angle * Math.PI) / 180),
    y: cy + radius * Math.sin((angle * Math.PI) / 180),
  })

  const points = axes.map(a => {
    const scoreRadius = scores ? (scores[a.id] / 100) * r : r * 0.6
    return { full: getPoint(a.angle, r), score: getPoint(a.angle, scoreRadius), label: getPoint(a.angle, r + 40) }
  })

  const polygonFull = points.map(p => `${p.full.x},${p.full.y}`).join(' ')
  const polygonScore = scores ? points.map(p => `${p.score.x},${p.score.y}`).join(' ') : null

  return (
    <div className="relative w-full max-w-[420px] mx-auto">
      <svg viewBox="0 0 400 400" fill="none" className="w-full">
        <circle cx={cx} cy={cy} r={r + 20} stroke="#EBEBEB" strokeWidth="1" strokeDasharray="4 4" />
        <polygon points={polygonFull} fill="none" stroke="#EBEBEB" strokeWidth="1" />

        {scores && polygonScore && (
          <polygon points={polygonScore} fill="#4A7CFF" opacity="0.12" stroke="#4A7CFF" strokeWidth="2" strokeOpacity="0.6" />
        )}

        {axes.map((axis, i) => {
          const p = points[i]
          const isActive = active === axis.id
          return (
            <g key={axis.id} onMouseEnter={() => setActive(axis.id)} onMouseLeave={() => setActive(null)} className="cursor-pointer">
              <line x1={cx} y1={cy} x2={p.full.x} y2={p.full.y} stroke={axis.color} strokeWidth={isActive ? 2.5 : 1.5} opacity={isActive ? 1 : 0.4} />
              <circle cx={scores ? p.score.x : p.full.x} cy={scores ? p.score.y : p.full.y} r={isActive ? 8 : 6} fill={axis.color} opacity={isActive ? 1 : 0.7} />
              <text x={p.label.x} y={p.label.y} textAnchor="middle" dominantBaseline="middle" fontSize="11" fontWeight="600" fill={isActive ? axis.color : '#1B2A4A'}>
                {axis.label}
              </text>
              {scores && (
                <text x={p.label.x} y={p.label.y + 16} textAnchor="middle" fontSize="12" fontWeight="700" fill={axis.color} style={{ fontFamily: 'Inter' }}>
                  {scores[axis.id]}
                </text>
              )}
            </g>
          )
        })}

        <circle cx={cx} cy={cy} r="14" fill="#1B2A4A" />
        <text x={cx} y={cy + 1} textAnchor="middle" dominantBaseline="middle" fontSize="7" fill="white" fontWeight="600" style={{ fontFamily: 'Inter' }}>CEO</text>
      </svg>

      {active && !scores && (
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-white border border-lightgray rounded-xl px-5 py-3 shadow-sm text-center">
          <span className="text-sm font-semibold text-navy">{axes.find(a => a.id === active)?.label}</span>
        </div>
      )}
    </div>
  )
}
