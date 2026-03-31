// ═══ CEO브레인 리포트 프롬프트 ═══
// CEO 유형별 시스템 전환 리포트 + 대표 의존도 분석

export const CEO_TYPE_REPORTS = {
  craft: {
    title: '장인형 CEO',
    englishTitle: 'Craft Founder',
    tagline: '"결국 내가 해야 제대로 된다."',
    description: `당신은 사업을 단순한 돈벌이가 아니라 "내가 만들어내는 결과물"로 생각하는 대표입니다.
서비스의 완성도, 고객 경험, 결과의 퀄리티에 대해 다른 사람보다 훨씬 높은 기준을 가지고 있습니다.`,
    structure: '대표 실력 → 서비스 품질 → 고객 만족',
    problems: [
      '핵심 서비스가 대표에게 묶여 있음',
      '직원 교육이 어려움',
      '대표 시간이 계속 소모됨',
    ],
    transition: '대표의 실력을 시스템으로 옮기는 작업',
    transitionStructure: '대표 실력 → 서비스 시스템 → 조직 실행',
  },
  operator: {
    title: '실행형 CEO',
    englishTitle: 'Operator Founder',
    tagline: '"일단 해결하고 보자."',
    description: `당신은 생각보다 행동이 먼저 나오는 대표입니다.
문제가 생기면 오래 고민하기보다 바로 움직입니다.`,
    structure: '문제 발생 → 대표 해결 → 사업 유지',
    problems: [
      '문제가 반복되는 구조',
      '대표 = 문제 해결사 역할 고착',
      '성장할수록 대표 개입 증가',
    ],
    transition: '문제 해결 구조 → 시스템 구조로 전환',
    transitionStructure: '문제 발생 → 시스템 해결',
  },
  controller: {
    title: '통제형 CEO',
    englishTitle: 'Controller Founder',
    tagline: '"내가 확인해야 마음이 놓인다."',
    description: `당신은 사업을 운영할 때 안정성과 책임을 중요하게 생각하는 대표입니다.
직원에게 일을 맡기더라도 "내가 한 번 더 확인해야지"라는 생각이 자연스럽게 올라옵니다.`,
    structure: '대표 확인 → 업무 진행 → 대표 승인',
    problems: [
      '직원이 스스로 판단하지 않음',
      '모든 결정이 대표에게 올라옴',
      '대표가 병목이 됨',
    ],
    transition: '대표 통제 구조 → 권한 + 시스템 구조로 전환',
    transitionStructure: '운영 규칙 → 자율 운영',
  },
  system: {
    title: '시스템형 CEO',
    englishTitle: 'System Architect CEO',
    tagline: '"사업은 사람이 아니라 구조로 돌아가야 한다."',
    description: `당신은 사업을 일의 집합이 아니라 시스템으로 보는 대표입니다.
문제가 생기면 "누가 잘못했지?"보다 "이 문제가 왜 반복되지?"라고 생각합니다.`,
    structure: '시스템 → 조직 실행 → 대표 전략',
    problems: [],
    transition: '운영 시스템 → 사업 시스템으로 확장',
    transitionStructure: '운영 시스템 → 사업 스케일 모델',
  },
}

export const DEPENDENCY_LEVELS = [
  { min: 0, max: 20, level: '시스템 기반 구조', color: '#3DB88C' },
  { min: 21, max: 40, level: '시스템 전환 단계', color: '#4A7CFF' },
  { min: 41, max: 60, level: '혼합 운영 구조', color: '#F5A623' },
  { min: 61, max: 80, level: '대표 중심 운영 구조', color: '#E85D5D' },
  { min: 81, max: 100, level: '대표 노동 구조', color: '#DC2626' },
]
