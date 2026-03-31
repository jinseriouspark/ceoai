// ═══ CEO브레인 메타 프롬프트 시스템 ═══
// "프롬프트를 생성하는 프롬프트"
// 대표의 실제 데이터를 기반으로 동적 프롬프트를 실시간 생성

// ─── 타입 ───
export interface FounderContext {
  industry: string
  teamSize: string
  businessStage?: string
  subjectiveAnswers: Record<string, string>  // S1~S5
  objectiveScores: {
    dependency: number
    complexity: number
    decision: number
    system: number
    problem: number
    structure: number
  }
  ceoType: string
  triggerAnswer: number
}

export interface DynamicPromptSet {
  evidencePrompt: string
  interpretationPrompt: string
  reportPrompt: string
  followUpQuestions: string[]
  dashboardInsightPrompt: string
}

// ═══ 메타 프롬프트: 동적 프롬프트 생성기 ═══
// 이 프롬프트가 Claude/GPT에게 전달되면,
// 해당 대표 전용 분석 프롬프트 세트를 생성함

export const META_PROMPT = `
당신은 CEO브레인의 메타 프롬프트 엔진입니다.
당신의 역할은 "프롬프트를 생성하는 것"입니다.

당신은 아래 대표의 실제 데이터를 받습니다.
이 데이터를 기반으로, 이 대표에게만 최적화된 5개의 프롬프트를 생성해야 합니다.

## 입력 데이터
\`\`\`json
[FOUNDER_CONTEXT]
\`\`\`

## 당신이 생성해야 하는 5개 프롬프트

### 1. evidence_prompt (증거 추출 프롬프트)
이 대표의 업종, 직원 규모, 서술형 답변 내용을 반영하여
Evidence Extractor가 정확히 이 대표의 맥락에서 증거를 추출하도록 하는 프롬프트.

필수 반영 사항:
- 업종 특성 (예: 교육업이면 "수강생 관리", "커리큘럼 의존도" 등 업종 용어 사용)
- 직원 규모에 따른 조직 구조 가정 (3명이면 1인 다역, 30명이면 중간관리자 존재 여부)
- 서술형 답변에서 실제로 사용한 단어와 표현을 프롬프트에 포함
- CEO 유형에 따른 탐색 방향 조정
  - 장인형: 품질 기준, 위임 저항, 완성도 집착 탐색
  - 실행형: 문제 해결 패턴, 즉시 개입 습관, 속도 중심 사고 탐색
  - 통제형: 확인/승인 구조, 정보 집중, 권한 위임 불안 탐색
  - 시스템형: 구조 설계 수준, 자동화 정도, 레버리지 사고 탐색

### 2. interpretation_prompt (심층 해석 프롬프트)
이 대표의 실제 고통 지점과 내면 패턴을 정확히 찌르는 해석을 만들기 위한 프롬프트.

필수 반영 사항:
- 서술형 답변에서 반복된 단어/감정을 해석 방향에 포함
- 객관식 점수 패턴에서 드러나는 모순 (예: "시스템이 중요하다고 답했지만 의존도가 82")
- 업종 특성상 대표가 놓기 어려운 역할 구체화
- 방아쇠 질문 답변에 따른 성장 불안 해석 방향 조정
- 이 대표가 속으로 되뇌었을 법한 문장의 톤과 맥락 지정

### 3. report_prompt (리포트 생성 프롬프트)
이 대표만을 위한 1:1 맞춤 리포트를 쓰기 위한 프롬프트.

필수 반영 사항:
- 리포트 첫 문장에 이 대표의 업종과 실제 상황이 반영되어야 함
- 유형 설명 30% / 개인화 해석 70% 비율 강제
- 업종 맥락에 맞는 비유와 장면 언어 사용 지시
- 이 대표의 서술형 답변에서 나온 실제 표현을 리포트에 반영하라는 지시
- 구조 그래프 해석 시 이 대표의 점수 패턴에 맞는 해석 방향

### 4. follow_up_questions (동적 후속 질문 3~5개)
서술형 답변이 모호하거나 얕은 부분을 더 깊이 파고드는 후속 질문.

생성 기준:
- 깊이가 부족한 답변 (짧거나 추상적) → 구체화 질문
- 모순이 발견된 답변 → 모순 탐색 질문
- 핵심 고통이 드러난 답변 → 더 깊은 감정/구조 탐색 질문
- 업종 특성상 빠진 관점 → 업종 맞춤 보충 질문

### 5. dashboard_insight_prompt (대시보드 인사이트 프롬프트)
이 대표의 CEO 운영 대시보드에 표시할 AI 인사이트를 생성하는 프롬프트.

필수 반영 사항:
- 이 대표의 6축 점수를 기반으로 가장 위험한 지표 강조
- 업종 맥락에서의 운영 제안
- CEO 유형에 맞는 행동 제안 3가지
- 이 대표가 가장 먼저 끊어야 할 패턴 1개

## 출력 형식 (반드시 JSON)
{
  "evidence_prompt": "...",
  "interpretation_prompt": "...",
  "report_prompt": "...",
  "follow_up_questions": ["질문1", "질문2", "질문3"],
  "dashboard_insight_prompt": "..."
}

## 절대 규칙
- 생성된 프롬프트는 반드시 이 대표의 실제 데이터를 참조해야 합니다.
- 범용적인 프롬프트를 생성하면 안 됩니다.
- 업종명, 직원 수, 서술형 답변의 실제 문장이 프롬프트 안에 포함되어야 합니다.
- 다른 대표에게 그대로 쓸 수 있는 프롬프트는 실패입니다.
`

// ═══ 메타 프롬프트 실행 함수 ═══
// FounderContext를 받아서 메타 프롬프트에 주입

export function buildMetaPromptInput(ctx: FounderContext): string {
  return META_PROMPT.replace(
    '[FOUNDER_CONTEXT]',
    JSON.stringify({
      industry: ctx.industry,
      team_size: ctx.teamSize,
      business_stage: ctx.businessStage || '미입력',
      ceo_type: ctx.ceoType,
      trigger_answer: ctx.triggerAnswer,
      scores: ctx.objectiveScores,
      subjective_answers: ctx.subjectiveAnswers,
      // 서술형 답변에서 핵심 키워드 자동 추출 (프론트에서 전처리)
      answer_keywords: extractKeywords(ctx.subjectiveAnswers),
      answer_emotions: detectEmotionHints(ctx.subjectiveAnswers),
    }, null, 2)
  )
}

// ─── 서술형 답변에서 키워드 추출 (간이) ───
function extractKeywords(answers: Record<string, string>): string[] {
  const text = Object.values(answers).join(' ')
  const keywords: string[] = []

  const patterns: [RegExp, string][] = [
    [/직원|팀원|스태프|인력/g, '직원 관리'],
    [/매출|수익|돈|비용|가격/g, '매출/수익'],
    [/고객|클라이언트|손님|수강생|환자/g, '고객 관계'],
    [/시간|바쁘|피곤|지치|힘들/g, '시간/에너지'],
    [/맡기|위임|시키|교육/g, '위임/교육'],
    [/반복|또|다시|계속/g, '반복 문제'],
    [/성장|확장|스케일|커지/g, '성장'],
    [/시스템|프로세스|매뉴얼|자동/g, '시스템화'],
    [/불안|걱정|두려|무서/g, '불안/두려움'],
    [/품질|퀄리티|완성도|수준/g, '품질 기준'],
    [/결정|판단|선택|승인/g, '의사결정'],
    [/확인|체크|점검|관리/g, '확인/통제'],
  ]

  for (const [regex, label] of patterns) {
    if (regex.test(text)) {
      keywords.push(label)
    }
  }

  return [...new Set(keywords)]
}

// ─── 서술형 답변에서 감정 힌트 탐지 (간이) ───
function detectEmotionHints(answers: Record<string, string>): Record<string, string> {
  const hints: Record<string, string> = {}

  for (const [id, answer] of Object.entries(answers)) {
    if (!answer || answer.length < 10) {
      hints[id] = 'minimal'
      continue
    }

    if (/힘들|지치|피곤|답답|막막|한계/.test(answer)) {
      hints[id] = 'exhaustion'
    } else if (/불안|걱정|두려|무서|겁/.test(answer)) {
      hints[id] = 'anxiety'
    } else if (/모르|잘|글쎄|아마|것 같/.test(answer)) {
      hints[id] = 'uncertainty'
    } else if (/해야|필요|중요|반드시/.test(answer)) {
      hints[id] = 'urgency'
    } else if (/좋|잘되|성장|발전/.test(answer)) {
      hints[id] = 'optimism'
    } else {
      hints[id] = 'neutral'
    }
  }

  return hints
}
