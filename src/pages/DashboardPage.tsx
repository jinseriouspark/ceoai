import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BarChart3, ClipboardList, Target, TrendingUp, LogOut,
  AlertCircle, CheckCircle2, ArrowRight
} from 'lucide-react'

type Tab = 'overview' | 'dependency' | 'revenue' | 'problems' | 'actions'

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: '사업 상태', icon: <BarChart3 size={18} /> },
  { id: 'dependency', label: '대표 의존도', icon: <TrendingUp size={18} /> },
  { id: 'revenue', label: '매출 구조', icon: <Target size={18} /> },
  { id: 'problems', label: '문제 알림', icon: <AlertCircle size={18} /> },
  { id: 'actions', label: 'CEO 행동', icon: <ClipboardList size={18} /> },
]

export default function DashboardPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  return (
    <div className="min-h-screen bg-offwhite flex">
      {/* 사이드바 */}
      <aside className="hidden md:flex w-60 bg-white border-r border-lightgray flex-col fixed h-full">
        <div className="p-6">
          <div className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#1B2A4A" />
              <path d="M8 16C8 11.58 11.58 8 16 8C20.42 8 24 11.58 24 16" stroke="#4A7CFF" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="16" cy="16" r="3" fill="#4A7CFF" />
              <path d="M16 19V24" stroke="#4A7CFF" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="text-base font-semibold text-charcoal" style={{ fontFamily: 'Inter' }}>CEO브레인</span>
          </div>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                activeTab === tab.id ? 'bg-navy/5 text-navy font-medium' : 'text-midgray hover:bg-offwhite hover:text-charcoal'
              }`}>
              {tab.icon} {tab.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-lightgray">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-navy/10 flex items-center justify-center">
              <span className="text-xs font-bold text-navy">김</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-charcoal truncate">김대표</p>
              <p className="text-xs text-midgray truncate">대표</p>
            </div>
            <button onClick={() => navigate('/')} className="text-midgray hover:text-charcoal"><LogOut size={16} /></button>
          </div>
        </div>
      </aside>

      {/* 메인 */}
      <main className="flex-1 md:ml-60 p-6 md:p-10">
        <div className="max-w-[1000px] mx-auto">
          {/* 모바일 탭 */}
          <div className="md:hidden flex gap-2 mb-6 overflow-x-auto pb-2">
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-xs font-medium ${
                  activeTab === tab.id ? 'bg-navy text-white' : 'bg-white text-midgray border border-lightgray'
                }`}>
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'overview' && <OverviewTab navigate={navigate} />}
          {activeTab === 'dependency' && <DependencyTab />}
          {activeTab === 'revenue' && <RevenueTab />}
          {activeTab === 'problems' && <ProblemsTab />}
          {activeTab === 'actions' && <ActionsTab />}
        </div>
      </main>
    </div>
  )
}

// ─── 사업 상태 탭 ───
function OverviewTab({ navigate }: { navigate: ReturnType<typeof useNavigate> }) {
  const metrics = [
    { label: 'CEO Dependency Index', value: '72%', status: 'warning', desc: '대표 의존도가 높은 구조' },
    { label: '운영 시스템 수준', value: '31', status: 'weak', desc: '시스템 구축이 필요한 단계' },
    { label: '반복 문제 강도', value: '74', status: 'warning', desc: '반복 문제가 자주 발생' },
    { label: '구조 명확도', value: '40', status: 'weak', desc: '사업 구조 정리가 필요' },
  ]
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">CEO 운영 대시보드</h1>
        <p className="text-sm text-midgray mt-1">오늘 당신은 일을 했습니까, 아니면 사업을 설계했습니까?</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-lightgray">
            <p className="text-xs text-midgray mb-2">{m.label}</p>
            <p className={`text-2xl font-bold ${m.status === 'weak' ? 'text-softred' : m.status === 'warning' ? 'text-[#F5A623]' : 'text-softgreen'}`} style={{ fontFamily: 'Inter' }}>
              {m.value}
            </p>
            <p className="text-xs text-midgray mt-1">{m.desc}</p>
          </div>
        ))}
      </div>

      {/* AI 인사이트 */}
      <div className="bg-navy rounded-2xl p-6">
        <p className="text-white/60 text-xs mb-2">AI 분석</p>
        <p className="text-white text-sm leading-relaxed">
          현재 사업은 안정적으로 운영되고 있습니다.
          다만 고객 상담과 핵심 의사결정이 대표에게 집중되는 경향이 있습니다.
          매출이 증가하면 대표 업무도 함께 증가할 가능성이 높습니다.
        </p>
      </div>

      {/* 빠른 액션 */}
      <div className="bg-white rounded-2xl p-6 border border-lightgray">
        <h3 className="text-base font-bold text-charcoal mb-4">CEO Action</h3>
        <div className="space-y-3">
          {[
            '상담 프로세스 정리',
            '고객 응대 매뉴얼 작성',
            '서비스 진행 체크 시스템 도입',
          ].map((action, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 bg-offwhite rounded-xl">
              <span className="text-xs font-bold text-softblue" style={{ fontFamily: 'Inter' }}>{i + 1}</span>
              <span className="text-sm text-charcoal">{action}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center">
        <button onClick={() => navigate('/diagnosis')} className="inline-flex items-center gap-2 bg-navy text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-navy-light transition-colors">
          새 진단 시작 <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}

// ─── 대표 의존도 탭 ───
function DependencyTab() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">CEO Dependency Index</h1>
        <p className="text-sm text-midgray mt-1">대표 의존 지수</p>
      </div>
      <div className="bg-white rounded-2xl p-8 border border-lightgray text-center">
        <div className="text-6xl font-bold text-softred" style={{ fontFamily: 'Inter' }}>72%</div>
        <p className="mt-2 text-base font-medium text-charcoal">대표 중심 운영 구조</p>
        <p className="mt-1 text-sm text-midgray">사업의 핵심 운영이 대표에게 크게 집중되어 있습니다.</p>
        <div className="mt-6 w-full bg-offwhite rounded-full h-4 overflow-hidden">
          <div className="h-full rounded-full bg-softred transition-all duration-1000" style={{ width: '72%' }} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-midgray">
          <span>시스템 구조</span>
          <span>대표 노동 구조</span>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-6 border border-lightgray">
        <h3 className="text-base font-bold text-charcoal mb-4">업무 구조</h3>
        <div className="space-y-3">
          {[
            { label: '대표 수행', pct: 60, color: '#E85D5D' },
            { label: '직원 수행', pct: 30, color: '#F5A623' },
            { label: '시스템 수행', pct: 10, color: '#3DB88C' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-sm text-midgray w-20">{item.label}</span>
              <div className="flex-1 bg-offwhite rounded-full h-5 overflow-hidden">
                <div className="h-full rounded-full flex items-center justify-end pr-2" style={{ width: `${item.pct}%`, backgroundColor: item.color }}>
                  <span className="text-xs font-bold text-white" style={{ fontFamily: 'Inter' }}>{item.pct}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── 매출 구조 탭 ───
function RevenueTab() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">매출 구조 분석</h1>
        <p className="text-sm text-midgray mt-1">AI 기반 매출 구조 진단</p>
      </div>
      <div className="bg-white rounded-2xl p-6 border border-lightgray">
        <p className="text-sm text-midgray mb-4">사업 데이터를 입력하면 AI가 매출 구조를 분석합니다.</p>
        <div className="space-y-4">
          {['월 매출', '고객 수', '객단가', '재구매율'].map((label, i) => (
            <div key={i}>
              <label className="block text-sm font-medium text-charcoal mb-1">{label}</label>
              <input type="text" placeholder={`${label}을 입력하세요`}
                className="w-full px-4 py-3 rounded-xl border border-lightgray bg-offwhite text-sm focus:outline-none focus:border-softblue" />
            </div>
          ))}
          <button className="w-full bg-navy text-white py-3 rounded-xl text-sm font-medium hover:bg-navy-light transition-colors">
            AI 매출 구조 분석
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── 문제 알림 탭 ───
function ProblemsTab() {
  const alerts = [
    { title: '직원 업무 혼선', severity: 'high', cause: '업무 프로세스 부재로 보입니다.' },
    { title: '고객 문의 증가', severity: 'mid', cause: '상담 프로세스 부재로 보입니다.' },
    { title: '서비스 진행 지연', severity: 'low', cause: '체크리스트 시스템 부재로 보입니다.' },
  ]
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">운영 문제 알림</h1>
        <p className="text-sm text-midgray mt-1">AI가 구조 원인을 분석합니다</p>
      </div>
      <div className="space-y-4">
        {alerts.map((alert, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-lightgray">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle size={16} className={alert.severity === 'high' ? 'text-softred' : alert.severity === 'mid' ? 'text-[#F5A623]' : 'text-softblue'} />
              <span className="text-base font-bold text-charcoal">{alert.title}</span>
            </div>
            <p className="text-sm text-midgray">{alert.cause}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── CEO 행동 탭 ───
function ActionsTab() {
  const actions = [
    { action: '직원 문제를 대표가 바로 해결하는 행동 끊기', status: 'pending', priority: '최우선' },
    { action: '주간 운영 점검 시스템 도입', status: 'pending', priority: '높음' },
    { action: '고객 응대 매뉴얼 작성', status: 'done', priority: '완료' },
  ]
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-charcoal">CEO 행동 제안</h1>
        <p className="text-sm text-midgray mt-1">대표가 가장 먼저 끊어야 할 패턴</p>
      </div>
      <div className="space-y-4">
        {actions.map((a, i) => (
          <div key={i} className={`rounded-2xl p-6 border ${a.status === 'done' ? 'bg-softgreen/5 border-softgreen/20' : 'bg-white border-lightgray'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${a.status === 'done' ? 'bg-softgreen/10 text-softgreen' : 'bg-softred/10 text-softred'}`}>
                {a.priority}
              </span>
              {a.status === 'done' && <CheckCircle2 size={16} className="text-softgreen" />}
            </div>
            <p className="text-sm font-medium text-charcoal">{a.action}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
