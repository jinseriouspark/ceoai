// ═══ CEO브레인 AI 엔진 클라이언트 ═══
// 프론트엔드에서 메타 프롬프트 → 동적 분석 → 벡터 저장 파이프라인 실행

import type { ScoreResult } from './score-calculator'

// ─── 타입 ───
export interface FounderInput {
  subjectiveAnswers: Record<string, string>
  objectiveAnswers: Record<string, number>
  triggerAnswer: number
  businessContext: { industry: string; team_size: string }
  scores: ScoreResult
}

export interface DynamicPrompts {
  evidence_prompt: string
  interpretation_prompt: string
  report_prompt: string
  follow_up_questions: string[]
  dashboard_insight_prompt: string
}

export interface AnalysisResult {
  evidenceMap: any
  interpretation: any
  report: string
  followUpQuestions: string[]
}

// ─── 1. 메타 프롬프트 실행 → 동적 프롬프트 생성 ───
export async function generateDynamicPrompts(
  founderInput: FounderInput
): Promise<DynamicPrompts> {
  const founderContext = {
    industry: founderInput.businessContext.industry,
    teamSize: founderInput.businessContext.team_size,
    ceoType: founderInput.scores.ceoTypeInfo.label,
    triggerAnswer: founderInput.triggerAnswer,
    scores: {
      dependency: founderInput.scores.dependency,
      complexity: founderInput.scores.complexity,
      decision: founderInput.scores.decision,
      system: founderInput.scores.system,
      problem: founderInput.scores.problem,
      structure: founderInput.scores.structure,
    },
    subjectiveAnswers: founderInput.subjectiveAnswers,
  }

  // 유사 사례 검색
  let similarCases: any[] = []
  try {
    const searchQuery = `업종: ${founderContext.industry}, CEO유형: ${founderContext.ceoType}, 대표의존도: ${founderContext.scores.dependency}`
    const searchRes = await fetch('/api/vector-store', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'search', query: searchQuery, topK: 3 }),
    })
    if (searchRes.ok) {
      const searchData = await searchRes.json()
      similarCases = searchData.results || []
    }
  } catch {
    // 유사 사례 없어도 진행
  }

  const res = await fetch('/api/generate-prompt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ founderContext, similarCases }),
  })

  if (!res.ok) {
    throw new Error('동적 프롬프트 생성 실패')
  }

  const data = await res.json()
  return data.prompts
}

// ─── 2. 3단계 AI 분석 실행 ───
export async function runAnalysis(
  founderInput: FounderInput,
  dynamicPrompts: DynamicPrompts
): Promise<AnalysisResult> {
  const founderContext = {
    industry: founderInput.businessContext.industry,
    teamSize: founderInput.businessContext.team_size,
    ceoType: founderInput.scores.ceoTypeInfo.label,
    triggerAnswer: founderInput.triggerAnswer,
    scores: {
      dependency: founderInput.scores.dependency,
      complexity: founderInput.scores.complexity,
      decision: founderInput.scores.decision,
      system: founderInput.scores.system,
      problem: founderInput.scores.problem,
      structure: founderInput.scores.structure,
    },
    subjectiveAnswers: founderInput.subjectiveAnswers,
  }

  const res = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ founderContext, dynamicPrompts }),
  })

  if (!res.ok) {
    throw new Error('AI 분석 실패')
  }

  return await res.json()
}

// ─── 3. 진단 결과를 벡터 DB에 저장 ───
export async function storeDiagnosisVector(
  founderInput: FounderInput,
  analysisResult: AnalysisResult
): Promise<void> {
  try {
    const coreProblem = analysisResult.evidenceMap?.core_problems?.[0]
      || analysisResult.evidenceMap?.real_pain_points?.[0]
      || ''

    const effectiveInsight = analysisResult.evidenceMap?.opening_line_candidates?.[0]
      || ''

    const answerSummary = Object.values(founderInput.subjectiveAnswers)
      .map(a => (a as string).slice(0, 100))
      .join(' | ')

    await fetch('/api/vector-store', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'store',
        data: {
          industry: founderInput.businessContext.industry,
          ceoType: founderInput.scores.ceoTypeInfo.label,
          teamSize: founderInput.businessContext.team_size,
          dependency: founderInput.scores.dependency,
          coreProblem,
          effectiveInsight,
          answerSummary,
        },
      }),
    })
  } catch {
    // 저장 실패해도 사용자 경험에 영향 없음
  }
}

// ─── 전체 파이프라인 실행 ───
export async function runFullPipeline(
  founderInput: FounderInput
): Promise<{
  dynamicPrompts: DynamicPrompts
  analysis: AnalysisResult
}> {
  // Step 1: 메타 프롬프트로 동적 프롬프트 생성
  const dynamicPrompts = await generateDynamicPrompts(founderInput)

  // Step 2: 동적 프롬프트로 3단계 분석 실행
  const analysis = await runAnalysis(founderInput, dynamicPrompts)

  // Step 3: 결과를 벡터 DB에 저장 (비동기, 실패해도 OK)
  storeDiagnosisVector(founderInput, analysis)

  return { dynamicPrompts, analysis }
}
