// ═══ CEO브레인 스코어 계산 엔진 ═══
// 객관식 36문항 + 방아쇠 질문 기반 6축 점수 + CEO 유형 분류

// ─── 타입 ───
export type CEOType = 'craft' | 'operator' | 'controller' | 'system'

export interface CEOTypeInfo {
  type: CEOType
  label: string
  englishLabel: string
  description: string
  coreThought: string
}

export interface AxisScore {
  key: string
  label: string
  score: number  // 0~100
}

export interface ScoreResult {
  // 6축 점수
  dependency: number       // 대표 의존도
  complexity: number       // 운영 복잡도
  decision: number         // 의사결정 집중도
  system: number           // 운영 시스템 수준
  problem: number          // 반복 문제 강도
  structure: number        // 구조 명확도

  // CEO 유형
  ceoType: CEOType
  ceoTypeInfo: CEOTypeInfo

  // 방아쇠 질문 결과
  triggerAnswer: number

  // 대표 사고 지수 (CEO 사고 vs 노동 사고)
  thinkingIndex: number

  // 축 배열 (그래프용)
  axes: AxisScore[]
}

// ─── CEO 유형 정보 ───
export const CEO_TYPES: Record<CEOType, CEOTypeInfo> = {
  craft: {
    type: 'craft',
    label: '장인형 CEO',
    englishLabel: 'Craft Founder',
    description: '대표 실력 중심 사업',
    coreThought: '"결국 내가 해야 제대로 된다"',
  },
  operator: {
    type: 'operator',
    label: '실행형 CEO',
    englishLabel: 'Operator Founder',
    description: '대표 실행 중심 운영',
    coreThought: '"일단 해결하고 보자"',
  },
  controller: {
    type: 'controller',
    label: '통제형 CEO',
    englishLabel: 'Controller Founder',
    description: '대표 관리 중심 운영',
    coreThought: '"내가 확인해야 마음이 놓인다"',
  },
  system: {
    type: 'system',
    label: '시스템형 CEO',
    englishLabel: 'System Architect CEO',
    description: '구조 중심 운영',
    coreThought: '"사업은 사람이 아니라 구조로 돌아가야 한다"',
  },
}

// ─── 카테고리별 점수 계산 ───
function calcCategoryScore(answers: Record<string, number>, ids: string[], reverse = false): number {
  let total = 0
  let count = 0
  for (const id of ids) {
    const val = answers[id]
    if (val !== undefined) {
      total += reverse ? (6 - val) : val
      count++
    }
  }
  if (count === 0) return 50
  // 1~5 스케일을 0~100으로 변환
  return Math.round(((total / count - 1) / 4) * 100)
}

// ─── 메인 계산 함수 ───
export function calculateScores(
  objectiveAnswers: Record<string, number>,
  triggerAnswer: number
): ScoreResult {
  // 문제 인식 (O1~O6) → 운영 복잡도 + 반복 문제
  const problemAwareness = calcCategoryScore(objectiveAnswers, ['O1', 'O2', 'O3', 'O4', 'O5', 'O6'])

  // 대표 사고 구조 (O7~O12) → O7,O8은 정방향(노동사고), O9~O12는 역채점(CEO사고)
  const laborThinking = calcCategoryScore(objectiveAnswers, ['O7', 'O8'])
  const ceoThinking = calcCategoryScore(objectiveAnswers, ['O9', 'O10', 'O11', 'O12'], true)
  const thinkingIndex = Math.round((100 - laborThinking + (100 - ceoThinking)) / 2)

  // 업무 수행 방식 (O13~O18) → 장인형/실행형 점수
  const workStyle = calcCategoryScore(objectiveAnswers, ['O13', 'O14', 'O15', 'O16', 'O17', 'O18'])

  // 의사결정/통제 (O19~O24) → 통제형 점수
  const controlScore = calcCategoryScore(objectiveAnswers, ['O19', 'O20', 'O21', 'O22', 'O23', 'O24'])

  // 시스템/레버리지 (O25~O30) → 시스템형 점수 (역채점 = 높을수록 시스템 부재)
  const systemScore = calcCategoryScore(objectiveAnswers, ['O25', 'O26', 'O27', 'O28', 'O29', 'O30'], true)

  // 대표 의존도 (O31~O36)
  const dependencyScore = calcCategoryScore(objectiveAnswers, ['O31', 'O32', 'O33', 'O34', 'O35', 'O36'])

  // 6축 점수 계산
  const dependency = dependencyScore
  const complexity = Math.round((problemAwareness * 0.6 + workStyle * 0.4))
  const decision = Math.round((controlScore * 0.7 + dependencyScore * 0.3))
  const system = 100 - systemScore  // 역전: 높을수록 시스템 잘 갖춤
  const problem = Math.round((problemAwareness * 0.5 + dependencyScore * 0.3 + workStyle * 0.2))
  const structure = Math.round((100 - systemScore) * 0.5 + (100 - controlScore) * 0.3 + (100 - dependencyScore) * 0.2)

  // CEO 유형 분류
  const craftScore = calcCategoryScore(objectiveAnswers, ['O13', 'O14', 'O17', 'O18'])
  const operatorScore = calcCategoryScore(objectiveAnswers, ['O15', 'O16', 'O7'])
  const controllerScore = calcCategoryScore(objectiveAnswers, ['O19', 'O20', 'O21', 'O23', 'O24'])
  const systemArchScore = calcCategoryScore(objectiveAnswers, ['O25', 'O26', 'O27', 'O28', 'O29', 'O30'])

  const typeScores = {
    craft: craftScore,
    operator: operatorScore,
    controller: controllerScore,
    system: systemArchScore,
  }

  const ceoType = (Object.entries(typeScores).sort((a, b) => b[1] - a[1])[0][0]) as CEOType

  const axes: AxisScore[] = [
    { key: 'dependency', label: '대표 의존도', score: dependency },
    { key: 'complexity', label: '운영 복잡도', score: complexity },
    { key: 'decision', label: '의사결정 집중도', score: decision },
    { key: 'system', label: '운영 시스템', score: system },
    { key: 'problem', label: '반복 문제', score: problem },
    { key: 'structure', label: '구조 명확도', score: structure },
  ]

  return {
    dependency,
    complexity,
    decision,
    system,
    problem,
    structure,
    ceoType,
    ceoTypeInfo: CEO_TYPES[ceoType],
    triggerAnswer,
    thinkingIndex,
    axes,
  }
}

// ─── 대표 의존도 등급 ───
export function getDependencyLevel(score: number): { level: string; description: string } {
  if (score <= 20) return { level: '시스템 기반 구조', description: '대표 의존도가 매우 낮은 구조입니다.' }
  if (score <= 40) return { level: '시스템 전환 단계', description: '일부 시스템화되어 있지만 대표 개입이 필요한 영역이 존재합니다.' }
  if (score <= 60) return { level: '혼합 운영 구조', description: '대표와 시스템이 동시에 운영을 담당하는 구조입니다.' }
  if (score <= 80) return { level: '대표 중심 운영 구조', description: '사업의 핵심 운영이 대표에게 크게 집중되어 있습니다.' }
  return { level: '대표 노동 구조', description: '사업이 대표에게 매우 강하게 의존하는 구조입니다.' }
}

// ─── 바 생성 유틸 ───
export function generateBar(score: number): string {
  const blocks = Math.round(score / 10)
  return '█'.repeat(blocks)
}
