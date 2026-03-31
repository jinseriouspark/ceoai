// ═══ CEO브레인 진단 질문 구조 ═══
// 서술형 5문항 + 객관식 36문항 + 방아쇠 질문 1개

// ─── 타입 ───
export type QuestionType = 'subjective' | 'objective' | 'trigger'

export type SubjectiveCategory = 'current_pain' | 'repeat_problem' | 'founder_role' | 'growth_bottleneck' | 'unconscious_problem'
export type ObjectiveCategory = 'problem_awareness' | 'ceo_thinking' | 'work_style' | 'control_structure' | 'system_leverage' | 'dependency'

export interface SubjectiveQuestion {
  id: string
  type: 'subjective'
  category: SubjectiveCategory
  order: number
  text: string
  intent: string
  depthHint: string
}

export interface ObjectiveQuestion {
  id: string
  type: 'objective'
  category: ObjectiveCategory
  categoryLabel: string
  order: number
  text: string
  intent: string
}

export interface TriggerQuestion {
  id: string
  type: 'trigger'
  text: string
  options: { value: number; label: string }[]
}

export type DiagnosisQuestion = SubjectiveQuestion | ObjectiveQuestion | TriggerQuestion

// ─── 서술형 질문 (5문항) ───
export const SUBJECTIVE_QUESTIONS: SubjectiveQuestion[] = [
  {
    id: 'S1',
    type: 'subjective',
    category: 'current_pain',
    order: 1,
    text: '왜 이 진단을 시작하게 되었나요?\n최근 사업을 운영하면서 가장 크게 느끼고 있는 고민이나 답답함을 자유롭게 적어주세요.',
    intent: '대표의 현재 고통 지점 파악',
    depthHint: '구체적인 상황이나 최근 겪은 일을 떠올려보세요.',
  },
  {
    id: 'S2',
    type: 'subjective',
    category: 'repeat_problem',
    order: 2,
    text: '사업을 운영하면서 계속 반복되는 문제가 있다면 무엇인가요?\n이미 여러 번 해결하려 했지만 다시 나타나는 문제를 적어주세요.',
    intent: '반복 문제 = 시스템 부재 인식',
    depthHint: '같은 문제가 몇 번이나 반복되었는지 생각해보세요.',
  },
  {
    id: 'S3',
    type: 'subjective',
    category: 'founder_role',
    order: 3,
    text: '현재 사업에서 대표인 당신이 직접 하지 않으면 돌아가지 않는 업무는 무엇인가요?\n하루 업무 중 어떤 일들이 당신에게 집중되어 있는지 적어주세요.',
    intent: '대표 노동 구조 확인',
    depthHint: '어제 하루를 떠올려보세요. 어떤 일에 시간을 쓰셨나요?',
  },
  {
    id: 'S4',
    type: 'subjective',
    category: 'growth_bottleneck',
    order: 4,
    text: '만약 지금 사업의 매출이 2배 또는 3배로 성장한다면,\n가장 먼저 문제가 될 것 같은 부분은 무엇인가요?',
    intent: '성장 구조의 병목 발견',
    depthHint: '매출이 늘어난 상황을 구체적으로 상상해보세요.',
  },
  {
    id: 'S5',
    type: 'subjective',
    category: 'unconscious_problem',
    order: 5,
    text: '사업을 하면서 "이건 뭔가 이상한데…" 또는\n"이렇게 계속 하면 힘들 것 같은데…" 라고 느끼는 부분이 있다면 적어주세요.',
    intent: '대표 무의식 문제 인식',
    depthHint: '평소 혼자 생각할 때 떠오르는 불안을 적어보세요.',
  },
]

// ─── 객관식 질문 (36문항, 6개 카테고리 x 6문항) ───
export const OBJECTIVE_QUESTIONS: ObjectiveQuestion[] = [
  // 1️⃣ 문제 인식 (대표 현재 상태)
  { id: 'O1', type: 'objective', category: 'problem_awareness', categoryLabel: '문제 인식', order: 1, text: '사업을 운영하면서 일이 끝없이 이어지는 느낌이 든다.', intent: '업무 과부하 인식' },
  { id: 'O2', type: 'objective', category: 'problem_awareness', categoryLabel: '문제 인식', order: 2, text: '직원이 늘었는데도 내 일은 줄어들지 않는다.', intent: '구조 문제 인식' },
  { id: 'O3', type: 'objective', category: 'problem_awareness', categoryLabel: '문제 인식', order: 3, text: '반복되는 문제가 계속 나타난다.', intent: '반복 문제 인식' },
  { id: 'O4', type: 'objective', category: 'problem_awareness', categoryLabel: '문제 인식', order: 4, text: '사업이 성장하면 더 바빠질 것 같다는 생각이 든다.', intent: '성장 불안' },
  { id: 'O5', type: 'objective', category: 'problem_awareness', categoryLabel: '문제 인식', order: 5, text: '사업 운영에서 내가 빠지면 문제가 생길 것 같다고 느낀다.', intent: '대표 의존 인식' },
  { id: 'O6', type: 'objective', category: 'problem_awareness', categoryLabel: '문제 인식', order: 6, text: '최근 사업을 운영하며 피로감이나 압박감을 자주 느낀다.', intent: '번아웃 리스크' },

  // 2️⃣ 대표 사고 구조 (CEO 사고 vs 노동 사고)
  { id: 'O7', type: 'objective', category: 'ceo_thinking', categoryLabel: '대표 사고 구조', order: 1, text: '사업이 잘되기 위해서는 대표가 누구보다 열심히 일해야 한다고 생각한다.', intent: '노동 사고 측정' },
  { id: 'O8', type: 'objective', category: 'ceo_thinking', categoryLabel: '대표 사고 구조', order: 2, text: '사업의 문제는 대부분 대표의 역량 부족에서 발생한다고 생각한다.', intent: '자기 귀인 편향' },
  { id: 'O9', type: 'objective', category: 'ceo_thinking', categoryLabel: '대표 사고 구조', order: 3, text: '대표는 실행자가 아니라 사업 구조를 설계하는 사람이라고 생각한다.', intent: 'CEO 사고 측정 (역채점)' },
  { id: 'O10', type: 'objective', category: 'ceo_thinking', categoryLabel: '대표 사고 구조', order: 4, text: '사업 문제는 사람보다 구조에서 먼저 찾아야 한다고 생각한다.', intent: '구조 사고 (역채점)' },
  { id: 'O11', type: 'objective', category: 'ceo_thinking', categoryLabel: '대표 사고 구조', order: 5, text: '사업이 성장할수록 대표의 개입은 줄어드는 구조가 되어야 한다.', intent: '시스템 사고 (역채점)' },
  { id: 'O12', type: 'objective', category: 'ceo_thinking', categoryLabel: '대표 사고 구조', order: 6, text: '대표가 직접 일하는 구조는 장기적으로 위험하다고 생각한다.', intent: '구조 위험 인식 (역채점)' },

  // 3️⃣ 업무 수행 방식 (장인형 / 실행형 구분)
  { id: 'O13', type: 'objective', category: 'work_style', categoryLabel: '업무 수행 방식', order: 1, text: '사업의 핵심 업무는 내가 직접 해야 가장 잘 된다고 생각한다.', intent: '장인형 측정' },
  { id: 'O14', type: 'objective', category: 'work_style', categoryLabel: '업무 수행 방식', order: 2, text: '직원에게 맡기는 것보다 내가 직접 하는 것이 더 빠르다.', intent: '직접 실행 선호' },
  { id: 'O15', type: 'objective', category: 'work_style', categoryLabel: '업무 수행 방식', order: 3, text: '문제가 생기면 분석보다 내가 바로 해결하는 편이다.', intent: '실행형 측정' },
  { id: 'O16', type: 'objective', category: 'work_style', categoryLabel: '업무 수행 방식', order: 4, text: '업무가 많아도 직접 처리하면서 해결하는 편이다.', intent: '노동 패턴' },
  { id: 'O17', type: 'objective', category: 'work_style', categoryLabel: '업무 수행 방식', order: 5, text: '핵심 업무는 쉽게 시스템화될 수 없다고 생각한다.', intent: '시스템화 저항' },
  { id: 'O18', type: 'objective', category: 'work_style', categoryLabel: '업무 수행 방식', order: 6, text: '사업의 완성도는 결국 대표의 실력에 달려 있다고 생각한다.', intent: '장인형 강화' },

  // 4️⃣ 의사결정 / 통제 구조 (통제형 대표 판별)
  { id: 'O19', type: 'objective', category: 'control_structure', categoryLabel: '의사결정 구조', order: 1, text: '사업의 중요한 결정은 대표가 직접 내려야 한다.', intent: '의사결정 집중' },
  { id: 'O20', type: 'objective', category: 'control_structure', categoryLabel: '의사결정 구조', order: 2, text: '직원에게 권한을 많이 주면 운영이 불안해질 수 있다고 생각한다.', intent: '권한 위임 불안' },
  { id: 'O21', type: 'objective', category: 'control_structure', categoryLabel: '의사결정 구조', order: 3, text: '업무를 맡겨도 중간 과정을 계속 확인하는 편이다.', intent: '마이크로매니징' },
  { id: 'O22', type: 'objective', category: 'control_structure', categoryLabel: '의사결정 구조', order: 4, text: '직원에게 일을 맡겨도 결과가 마음에 들지 않는 경우가 많다.', intent: '위임 불만족' },
  { id: 'O23', type: 'objective', category: 'control_structure', categoryLabel: '의사결정 구조', order: 5, text: '사업의 중요한 정보와 흐름은 대표가 항상 알고 있어야 한다.', intent: '정보 집중' },
  { id: 'O24', type: 'objective', category: 'control_structure', categoryLabel: '의사결정 구조', order: 6, text: '대표가 직접 관리하지 않으면 일이 흐트러질 수 있다고 생각한다.', intent: '통제 필요성' },

  // 5️⃣ 시스템 / 레버리지 구조 (시스템형 CEO 판별)
  { id: 'O25', type: 'objective', category: 'system_leverage', categoryLabel: '시스템 구조', order: 1, text: '반복되는 문제는 사람보다 시스템으로 해결해야 한다고 생각한다.', intent: '시스템 사고 (역채점)' },
  { id: 'O26', type: 'objective', category: 'system_leverage', categoryLabel: '시스템 구조', order: 2, text: '사업은 사람이 아니라 구조가 돌아가도록 설계해야 한다.', intent: '구조 설계 사고 (역채점)' },
  { id: 'O27', type: 'objective', category: 'system_leverage', categoryLabel: '시스템 구조', order: 3, text: '반복되는 업무는 매뉴얼이나 프로세스로 정리하려 한다.', intent: '프로세스화 (역채점)' },
  { id: 'O28', type: 'objective', category: 'system_leverage', categoryLabel: '시스템 구조', order: 4, text: '대표의 역할은 실행보다 시스템 설계와 방향 설정이라고 생각한다.', intent: 'CEO 역할 인식 (역채점)' },
  { id: 'O29', type: 'objective', category: 'system_leverage', categoryLabel: '시스템 구조', order: 5, text: '대표가 없어도 돌아가는 구조를 만드는 것이 중요하다.', intent: '자율 운영 (역채점)' },
  { id: 'O30', type: 'objective', category: 'system_leverage', categoryLabel: '시스템 구조', order: 6, text: '사업의 성장은 대표 노동이 아니라 레버리지 구조에서 나온다고 생각한다.', intent: '레버리지 사고 (역채점)' },

  // 6️⃣ 대표 의존도 진단 (CEO브레인 핵심 지표)
  { id: 'O31', type: 'objective', category: 'dependency', categoryLabel: '대표 의존도', order: 1, text: '내가 하루 자리를 비우면 사업 운영이 불안하다.', intent: '일상 의존도' },
  { id: 'O32', type: 'objective', category: 'dependency', categoryLabel: '대표 의존도', order: 2, text: '사업의 핵심 고객 관계는 대부분 내가 관리한다.', intent: '고객 의존도' },
  { id: 'O33', type: 'objective', category: 'dependency', categoryLabel: '대표 의존도', order: 3, text: '중요한 문제는 결국 내가 해결하게 된다.', intent: '문제 해결 의존도' },
  { id: 'O34', type: 'objective', category: 'dependency', categoryLabel: '대표 의존도', order: 4, text: '대표가 직접 확인하지 않으면 일이 제대로 진행되지 않는다고 느낀다.', intent: '확인 의존도' },
  { id: 'O35', type: 'objective', category: 'dependency', categoryLabel: '대표 의존도', order: 5, text: '내가 쉬면 업무가 밀리거나 문제가 생길 가능성이 높다.', intent: '휴식 불안' },
  { id: 'O36', type: 'objective', category: 'dependency', categoryLabel: '대표 의존도', order: 6, text: '사업의 핵심 업무와 의사결정은 대부분 나에게 집중되어 있다.', intent: '전체 집중도' },
]

// ─── 방아쇠 질문 ───
export const TRIGGER_QUESTION: TriggerQuestion = {
  id: 'T1',
  type: 'trigger',
  text: '지금 사업이 지금보다 3배 성장하면,\n대표인 당신의 삶은 어떻게 될 것 같습니까?',
  options: [
    { value: 1, label: '훨씬 자유로워질 것 같다' },
    { value: 2, label: '지금과 비슷할 것 같다' },
    { value: 3, label: '조금 더 바빠질 것 같다' },
    { value: 4, label: '훨씬 더 바빠질 것 같다' },
  ],
}

// ─── 전체 질문 목록 (순서대로) ───
export const ALL_QUESTIONS: DiagnosisQuestion[] = [
  ...SUBJECTIVE_QUESTIONS,
  ...OBJECTIVE_QUESTIONS,
  TRIGGER_QUESTION,
]
