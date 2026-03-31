import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowLeft, Lightbulb } from 'lucide-react'
import {
  SUBJECTIVE_QUESTIONS,
  OBJECTIVE_QUESTIONS,
  TRIGGER_QUESTION,
  type SubjectiveQuestion,
  type ObjectiveQuestion,
} from '../prompts/diagnosis-questions'

type Phase = 'subjective' | 'objective' | 'trigger' | 'context'

const LIKERT_OPTIONS = [
  { value: 1, label: '전혀 아니다' },
  { value: 2, label: '아니다' },
  { value: 3, label: '보통이다' },
  { value: 4, label: '그렇다' },
  { value: 5, label: '매우 그렇다' },
]

const CATEGORY_ORDER = ['problem_awareness', 'ceo_thinking', 'work_style', 'control_structure', 'system_leverage', 'dependency'] as const

export default function DiagnosisPage() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState<Phase>('subjective')
  const [subjectiveIndex, setSubjectiveIndex] = useState(0)
  const [objectiveIndex, setObjectiveIndex] = useState(0)
  const [subjectiveAnswers, setSubjectiveAnswers] = useState<Record<string, string>>({})
  const [objectiveAnswers, setObjectiveAnswers] = useState<Record<string, number>>({})
  const [triggerAnswer, setTriggerAnswer] = useState<number | null>(null)
  const [businessContext, setBusinessContext] = useState({ industry: '', team_size: '' })

  // 총 진행률 계산
  const totalSteps = SUBJECTIVE_QUESTIONS.length + OBJECTIVE_QUESTIONS.length + 1 + 1
  const currentStep = phase === 'subjective' ? subjectiveIndex + 1
    : phase === 'objective' ? SUBJECTIVE_QUESTIONS.length + objectiveIndex + 1
    : phase === 'trigger' ? SUBJECTIVE_QUESTIONS.length + OBJECTIVE_QUESTIONS.length + 1
    : totalSteps
  const progress = (currentStep / totalSteps) * 100

  const handleComplete = () => {
    navigate('/result', {
      state: {
        subjectiveAnswers,
        objectiveAnswers,
        triggerAnswer,
        businessContext,
      },
    })
  }

  return (
    <div className="min-h-screen bg-offwhite flex flex-col">
      {/* 상단 바 */}
      <header className="bg-white border-b border-lightgray">
        <div className="max-w-[800px] mx-auto px-6 h-14 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="text-sm text-midgray hover:text-charcoal transition-colors">나가기</button>
          <span className="text-xs text-midgray" style={{ fontFamily: 'Inter' }}>{currentStep} / {totalSteps}</span>
          <div className="w-12" />
        </div>
        <div className="h-1 bg-lightgray">
          <div className="h-full bg-softblue transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[640px]">
          {phase === 'subjective' && (
            <SubjectiveView
              question={SUBJECTIVE_QUESTIONS[subjectiveIndex]}
              answer={subjectiveAnswers[SUBJECTIVE_QUESTIONS[subjectiveIndex].id] || ''}
              onAnswer={(val) => setSubjectiveAnswers({ ...subjectiveAnswers, [SUBJECTIVE_QUESTIONS[subjectiveIndex].id]: val })}
              onNext={() => {
                if (subjectiveIndex < SUBJECTIVE_QUESTIONS.length - 1) setSubjectiveIndex(i => i + 1)
                else setPhase('objective')
              }}
              onPrev={() => { if (subjectiveIndex > 0) setSubjectiveIndex(i => i - 1) }}
              canPrev={subjectiveIndex > 0}
              index={subjectiveIndex}
              total={SUBJECTIVE_QUESTIONS.length}
            />
          )}

          {phase === 'objective' && (
            <ObjectiveView
              question={OBJECTIVE_QUESTIONS[objectiveIndex]}
              answer={objectiveAnswers[OBJECTIVE_QUESTIONS[objectiveIndex].id]}
              onAnswer={(val) => {
                const newAnswers = { ...objectiveAnswers, [OBJECTIVE_QUESTIONS[objectiveIndex].id]: val }
                setObjectiveAnswers(newAnswers)
                // 자동 다음으로
                setTimeout(() => {
                  if (objectiveIndex < OBJECTIVE_QUESTIONS.length - 1) setObjectiveIndex(i => i + 1)
                  else setPhase('trigger')
                }, 300)
              }}
              onPrev={() => {
                if (objectiveIndex > 0) setObjectiveIndex(i => i - 1)
                else setPhase('subjective')
              }}
              index={objectiveIndex}
              total={OBJECTIVE_QUESTIONS.length}
            />
          )}

          {phase === 'trigger' && (
            <TriggerView
              answer={triggerAnswer}
              onAnswer={(val) => {
                setTriggerAnswer(val)
                setTimeout(() => setPhase('context'), 300)
              }}
              onPrev={() => { setPhase('objective'); setObjectiveIndex(OBJECTIVE_QUESTIONS.length - 1) }}
            />
          )}

          {phase === 'context' && (
            <ContextView
              context={businessContext}
              onChange={setBusinessContext}
              onComplete={handleComplete}
              onPrev={() => setPhase('trigger')}
            />
          )}
        </div>
      </main>

      {/* 하단 단계 표시 */}
      <footer className="bg-white border-t border-lightgray py-4 px-6">
        <div className="max-w-[640px] mx-auto flex justify-center gap-2">
          {(['subjective', 'objective', 'trigger', 'context'] as Phase[]).map(p => (
            <div key={p} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              phase === p ? 'bg-navy text-white' : 'text-midgray/40'
            }`}>
              {p === 'subjective' ? '서술형' : p === 'objective' ? '객관식' : p === 'trigger' ? '핵심 질문' : '사업 정보'}
            </div>
          ))}
        </div>
      </footer>
    </div>
  )
}

// ─── 서술형 뷰 ───
function SubjectiveView({ question, answer, onAnswer, onNext, onPrev, canPrev, index, total }: {
  question: SubjectiveQuestion; answer: string; onAnswer: (v: string) => void
  onNext: () => void; onPrev: () => void; canPrev: boolean; index: number; total: number
}) {
  const canNext = answer.trim().length > 10
  return (
    <div className="animate-fade-up" key={question.id}>
      <div className="flex items-center gap-3 mb-8">
        <div className="px-3 py-1 rounded-full text-xs font-bold text-white bg-softblue" style={{ fontFamily: 'Inter' }}>
          서술형 {index + 1}/{total}
        </div>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-charcoal leading-snug mb-4 whitespace-pre-line">
        {question.text}
      </h2>
      <div className="flex items-start gap-2 mb-8 bg-softblue/5 rounded-xl px-4 py-3">
        <Lightbulb size={14} className="text-softblue mt-0.5 flex-shrink-0" />
        <span className="text-xs text-midgray leading-relaxed">{question.depthHint}</span>
      </div>
      <textarea
        value={answer}
        onChange={e => onAnswer(e.target.value)}
        placeholder="편하게 적어주세요. 정답은 없습니다."
        rows={6}
        className="w-full px-6 py-5 rounded-2xl border border-lightgray bg-white text-[15px] text-charcoal placeholder-midgray/40 leading-relaxed resize-none focus:outline-none focus:border-softblue transition-colors"
      />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-midgray">{answer.length > 0 && answer.length <= 10 && '조금만 더 자세히 적어주세요'}</span>
        <span className="text-xs text-midgray/50">{answer.length}자</span>
      </div>
      <div className="mt-10 flex items-center justify-between">
        <button onClick={onPrev} disabled={!canPrev} className="flex items-center gap-2 text-sm text-midgray hover:text-charcoal transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
          <ArrowLeft size={16} /> 이전
        </button>
        <button onClick={onNext} disabled={!canNext} className={`flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-medium transition-all ${canNext ? 'bg-navy text-white hover:bg-navy-light' : 'bg-lightgray text-midgray cursor-not-allowed'}`}>
          다음 <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}

// ─── 객관식 뷰 ───
function ObjectiveView({ question, answer, onAnswer, onPrev, index, total }: {
  question: ObjectiveQuestion; answer: number | undefined; onAnswer: (v: number) => void
  onPrev: () => void; index: number; total: number
}) {
  return (
    <div className="animate-fade-up" key={question.id}>
      <div className="flex items-center gap-3 mb-4">
        <div className="px-3 py-1 rounded-full text-xs font-bold text-white bg-navy" style={{ fontFamily: 'Inter' }}>
          {question.categoryLabel}
        </div>
        <span className="text-xs text-midgray">{index + 1} / {total}</span>
      </div>
      <h2 className="text-xl md:text-2xl font-bold text-charcoal leading-snug mb-10">
        {question.text}
      </h2>
      <div className="space-y-3">
        {LIKERT_OPTIONS.map(opt => (
          <button
            key={opt.value}
            onClick={() => onAnswer(opt.value)}
            className={`w-full text-left px-6 py-4 rounded-xl border text-sm font-medium transition-all ${
              answer === opt.value
                ? 'border-softblue bg-softblue/5 text-navy'
                : 'border-lightgray bg-white text-charcoal hover:border-softblue/30'
            }`}
          >
            <span className="inline-block w-8 text-midgray" style={{ fontFamily: 'Inter' }}>{opt.value}</span>
            {opt.label}
          </button>
        ))}
      </div>
      <div className="mt-10">
        <button onClick={onPrev} className="flex items-center gap-2 text-sm text-midgray hover:text-charcoal transition-colors">
          <ArrowLeft size={16} /> 이전
        </button>
      </div>
    </div>
  )
}

// ─── 방아쇠 질문 뷰 ───
function TriggerView({ answer, onAnswer, onPrev }: {
  answer: number | null; onAnswer: (v: number) => void; onPrev: () => void
}) {
  return (
    <div className="animate-fade-up text-center">
      <div className="mb-8">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold text-white bg-softred">핵심 질문</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-charcoal leading-snug mb-12 whitespace-pre-line">
        {TRIGGER_QUESTION.text}
      </h2>
      <div className="space-y-4 max-w-[480px] mx-auto">
        {TRIGGER_QUESTION.options.map(opt => (
          <button
            key={opt.value}
            onClick={() => onAnswer(opt.value)}
            className={`w-full px-6 py-5 rounded-xl border text-base font-medium transition-all ${
              answer === opt.value
                ? 'border-softred bg-softred/5 text-navy'
                : 'border-lightgray bg-white text-charcoal hover:border-softred/30'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className="mt-10">
        <button onClick={onPrev} className="flex items-center gap-2 text-sm text-midgray hover:text-charcoal transition-colors mx-auto">
          <ArrowLeft size={16} /> 이전
        </button>
      </div>
    </div>
  )
}

// ─── 사업 정보 입력 뷰 ───
function ContextView({ context, onChange, onComplete, onPrev }: {
  context: { industry: string; team_size: string }
  onChange: (c: { industry: string; team_size: string }) => void
  onComplete: () => void; onPrev: () => void
}) {
  const canComplete = context.industry.trim().length > 0 && context.team_size.trim().length > 0
  return (
    <div className="animate-fade-up">
      <div className="text-center mb-10">
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold text-white bg-softgreen mb-4">마지막 단계</span>
        <h2 className="text-2xl md:text-3xl font-bold text-charcoal">사업 정보를 알려주세요</h2>
        <p className="mt-2 text-sm text-midgray">더 정확한 분석을 위해 필요합니다.</p>
      </div>
      <div className="space-y-6 max-w-[480px] mx-auto">
        <div>
          <label className="block text-sm font-medium text-charcoal mb-2">업종</label>
          <input
            type="text"
            value={context.industry}
            onChange={e => onChange({ ...context, industry: e.target.value })}
            placeholder="예: 교육, IT, 제조, 서비스업"
            className="w-full px-5 py-4 rounded-xl border border-lightgray bg-white text-sm text-charcoal placeholder-midgray/40 focus:outline-none focus:border-softblue"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-charcoal mb-2">직원 수</label>
          <input
            type="text"
            value={context.team_size}
            onChange={e => onChange({ ...context, team_size: e.target.value })}
            placeholder="예: 5명, 10명, 30명"
            className="w-full px-5 py-4 rounded-xl border border-lightgray bg-white text-sm text-charcoal placeholder-midgray/40 focus:outline-none focus:border-softblue"
          />
        </div>
      </div>
      <div className="mt-10 flex items-center justify-between max-w-[480px] mx-auto">
        <button onClick={onPrev} className="flex items-center gap-2 text-sm text-midgray hover:text-charcoal transition-colors">
          <ArrowLeft size={16} /> 이전
        </button>
        <button onClick={onComplete} disabled={!canComplete} className={`flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium transition-all ${canComplete ? 'bg-navy text-white hover:bg-navy-light hover:scale-[1.02] active:scale-[0.98]' : 'bg-lightgray text-midgray cursor-not-allowed'}`}>
          CEO브레인 분석 시작 <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
