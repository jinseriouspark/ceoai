import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useMemo, useState, useEffect } from 'react'
import { ArrowRight, RotateCcw, Loader2 } from 'lucide-react'
import { calculateScores, getDependencyLevel, type ScoreResult } from '../lib/score-calculator'
import { CEO_TYPE_REPORTS, DEPENDENCY_LEVELS } from '../prompts/report-prompts'
import { runFullPipeline, type AnalysisResult, type DynamicPrompts } from '../lib/ai-engine'
import AxisDiagram from '../components/AxisDiagram'

export default function ResultPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { objectiveAnswers, triggerAnswer, subjectiveAnswers, businessContext } = location.state || {}

  const [aiLoading, setAiLoading] = useState(false)
  const [aiResult, setAiResult] = useState<AnalysisResult | null>(null)
  const [, setDynamicPrompts] = useState<DynamicPrompts | null>(null)
  const [aiError, setAiError] = useState<string | null>(null)

  const result: ScoreResult | null = useMemo(() => {
    if (!objectiveAnswers || triggerAnswer === undefined) return null
    return calculateScores(objectiveAnswers, triggerAnswer)
  }, [objectiveAnswers, triggerAnswer])

  // AI 분석 파이프라인 실행
  useEffect(() => {
    if (!result || !subjectiveAnswers || !businessContext) return

    setAiLoading(true)
    setAiError(null)

    runFullPipeline({
      subjectiveAnswers,
      objectiveAnswers,
      triggerAnswer,
      businessContext,
      scores: result,
    })
      .then(({ dynamicPrompts: dp, analysis }) => {
        setDynamicPrompts(dp)
        setAiResult(analysis)
      })
      .catch(err => {
        console.error('AI pipeline error:', err)
        setAiError('AI 분석 중 오류가 발생했습니다. 기본 결과를 표시합니다.')
      })
      .finally(() => setAiLoading(false))
  }, [result, subjectiveAnswers, businessContext, objectiveAnswers, triggerAnswer])

  if (!result) {
    return (
      <div className="min-h-screen bg-offwhite flex items-center justify-center">
        <div className="text-center">
          <p className="text-midgray mb-4">진단 데이터가 없습니다.</p>
          <Link to="/diagnosis" className="text-softblue hover:underline text-sm">진단 시작하기</Link>
        </div>
      </div>
    )
  }

  const typeReport = CEO_TYPE_REPORTS[result.ceoType]
  const depLevel = getDependencyLevel(result.dependency)
  const depColor = DEPENDENCY_LEVELS.find(d => result.dependency >= d.min && result.dependency <= d.max)?.color || '#E85D5D'
  const scoreMap: Record<string, number> = {}
  result.axes.forEach(a => { scoreMap[a.key] = a.score })

  return (
    <div className="min-h-screen bg-offwhite">
      <header className="bg-white border-b border-lightgray">
        <div className="max-w-[800px] mx-auto px-6 h-14 flex items-center justify-between">
          <span className="text-sm font-semibold text-charcoal" style={{ fontFamily: 'Inter' }}>CEO브레인</span>
          <span className="text-xs text-midgray">진단 결과</span>
          <button onClick={() => navigate('/dashboard')} className="text-sm text-softblue hover:underline">대시보드</button>
        </div>
      </header>

      <main className="max-w-[800px] mx-auto px-6 py-12 space-y-12">
        {/* 방아쇠 질문 결과 */}
        {triggerAnswer >= 3 && (
          <div className="bg-navy rounded-2xl p-8 text-center">
            <p className="text-white/60 text-sm mb-2">CEO브레인 분석 결과</p>
            <h2 className="text-2xl font-bold text-white leading-relaxed">
              당신의 사업은 성장할수록<br />당신을 더 갈아넣는 구조입니다.
            </h2>
            <p className="mt-4 text-white/70 text-base">
              이 구조는 대표 능력 문제가 아니라<br />
              <span className="text-softred font-bold">사업 구조 문제</span>입니다.
            </p>
            <p className="mt-6 text-white/40 text-sm">시스템 없는 성장은 독입니다.</p>
          </div>
        )}

        {/* CEO 유형 카드 */}
        <div className="bg-white rounded-2xl p-8 border border-lightgray">
          <div className="text-center">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold text-white bg-softblue mb-4" style={{ fontFamily: 'Inter' }}>
              {result.ceoTypeInfo.englishLabel}
            </span>
            <h2 className="text-3xl font-bold text-charcoal">{result.ceoTypeInfo.label}</h2>
            <p className="mt-2 text-midgray">{result.ceoTypeInfo.description}</p>
            <p className="mt-4 text-lg text-navy italic">{result.ceoTypeInfo.coreThought}</p>
          </div>
        </div>

        {/* AI 분석 로딩 / 결과 */}
        {aiLoading && (
          <div className="bg-white rounded-2xl p-8 border border-lightgray text-center">
            <Loader2 size={32} className="animate-spin text-softblue mx-auto mb-4" />
            <p className="text-charcoal font-medium">AI가 대표님의 사업을 분석하고 있습니다...</p>
            <p className="text-sm text-midgray mt-2">메타 프롬프트 → 동적 분석 → 개인화 리포트 생성 중</p>
          </div>
        )}

        {aiError && (
          <div className="bg-softred/5 rounded-2xl p-6 border border-softred/20">
            <p className="text-sm text-softred">{aiError}</p>
          </div>
        )}

        {/* AI 개인화 리포트 (동적 프롬프트 결과) */}
        {aiResult && (
          <div className="bg-white rounded-2xl p-8 border border-softblue/30 space-y-8">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-softblue bg-softblue/10 mb-4">AI 개인화 리포트</span>
              <div className="prose prose-sm max-w-none text-charcoal leading-relaxed whitespace-pre-line">
                {aiResult.report}
              </div>
            </div>

            {/* 동적 후속 질문 */}
            {aiResult.followUpQuestions && aiResult.followUpQuestions.length > 0 && (
              <div className="border-t border-lightgray pt-6">
                <h4 className="text-sm font-bold text-charcoal mb-3">더 깊은 진단을 위한 질문</h4>
                <div className="space-y-2">
                  {aiResult.followUpQuestions.map((q, i) => (
                    <div key={i} className="flex items-start gap-3 bg-offwhite rounded-xl px-4 py-3">
                      <span className="text-xs font-bold text-softblue mt-0.5" style={{ fontFamily: 'Inter' }}>{i + 1}</span>
                      <p className="text-sm text-charcoal">{q}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 유형 설명 (정적 — AI 결과 없을 때 폴백) */}
        {!aiResult && !aiLoading && (
          <div className="bg-white rounded-2xl p-8 border border-lightgray">
            <h3 className="text-lg font-bold text-charcoal mb-4">{typeReport.title}</h3>
            <p className="text-sm text-midgray leading-relaxed whitespace-pre-line">{typeReport.description}</p>
            <div className="mt-6 bg-offwhite rounded-xl p-4">
              <p className="text-xs text-midgray mb-2">현재 사업 구조</p>
              <p className="text-sm font-medium text-charcoal">{typeReport.structure}</p>
            </div>
            {typeReport.problems.length > 0 && (
              <div className="mt-4 space-y-2">
                {typeReport.problems.map((p, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-midgray">
                    <span className="text-softred">•</span> {p}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 6축 구조 그래프 */}
        <div className="bg-white rounded-2xl p-8 border border-lightgray">
          <h3 className="text-lg font-bold text-charcoal mb-6 text-center">CEO브레인 구조 그래프</h3>
          <AxisDiagram scores={scoreMap} />
          <div className="mt-8 space-y-3">
            {result.axes.map(axis => (
              <div key={axis.key} className="flex items-center gap-4">
                <span className="text-sm text-midgray w-32 text-right flex-shrink-0">{axis.label}</span>
                <div className="flex-1 bg-offwhite rounded-full h-6 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out flex items-center justify-end pr-2"
                    style={{
                      width: `${axis.score}%`,
                      backgroundColor: axis.score > 70 ? '#E85D5D' : axis.score > 40 ? '#F5A623' : '#3DB88C',
                    }}
                  >
                    <span className="text-xs font-bold text-white" style={{ fontFamily: 'Inter' }}>{axis.score}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-midgray">
            {result.dependency > 70
              ? '사람이 없는 사업이 아니라, 사람이 있어도 대표 개입이 빠지지 않는 구조에 가깝습니다.'
              : result.dependency > 40
                ? '대표와 시스템이 혼합된 구조입니다. 시스템 전환이 필요한 단계입니다.'
                : '시스템 기반 구조로 전환이 진행되고 있습니다.'}
          </p>
        </div>

        {/* 대표 의존도 */}
        <div className="bg-white rounded-2xl p-8 border border-lightgray">
          <h3 className="text-lg font-bold text-charcoal mb-4">CEO Dependency Index</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-5xl font-bold" style={{ color: depColor, fontFamily: 'Inter' }}>{result.dependency}</div>
            <div>
              <p className="text-base font-bold text-charcoal">{depLevel.level}</p>
              <p className="text-sm text-midgray">{depLevel.description}</p>
            </div>
          </div>
          <div className="w-full bg-offwhite rounded-full h-4 overflow-hidden">
            <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${result.dependency}%`, backgroundColor: depColor }} />
          </div>
          <div className="mt-4 flex justify-between text-xs text-midgray">
            <span>시스템 구조</span>
            <span>대표 노동 구조</span>
          </div>
        </div>

        {/* 구조 전환 */}
        <div className="bg-navy rounded-2xl p-8">
          <h3 className="text-lg font-bold text-white mb-4">CEO브레인 구조 전환</h3>
          <p className="text-white/70 text-sm mb-6">{typeReport.transition}</p>
          <div className="bg-white/10 rounded-xl p-4">
            <p className="text-xs text-white/50 mb-2">전환 구조</p>
            <p className="text-sm font-medium text-white">{typeReport.transitionStructure}</p>
          </div>
        </div>

        {/* 최종 진단 */}
        <div className="text-center py-8">
          <p className="text-lg text-midgray mb-4">
            대표님은 지금 사업이 안 돼서 힘든 상태가 아니라,<br />
            사업이 되는데도 대표가 계속 갈려 들어가는 구조 속에 있을 가능성이 높습니다.
          </p>
          <p className="text-2xl font-bold text-navy mt-6">
            "내가 약한 게 아니라,<br />구조가 이렇게 되어 있었구나."
          </p>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => navigate('/diagnosis')} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-lightgray text-sm text-midgray hover:text-charcoal hover:border-charcoal transition-colors">
            <RotateCcw size={16} /> 다시 진단하기
          </button>
          <button onClick={() => navigate('/dashboard')} className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-navy text-white text-sm font-medium hover:bg-navy-light transition-colors">
            CEO 운영 대시보드 <ArrowRight size={16} />
          </button>
        </div>
      </main>
    </div>
  )
}
