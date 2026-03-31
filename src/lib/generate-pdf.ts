// ═══ CEO브레인 PDF 리포트 생성기 ═══
// 한글 폰트 임베드 + CEO브레인 진단 리포트

import jsPDF from 'jspdf'
import type { ScoreResult } from './score-calculator'
import { CEO_TYPES } from './score-calculator'

type RGB = [number, number, number]

const C = {
  navy: [27, 42, 74] as RGB,
  charcoal: [26, 26, 26] as RGB,
  midgray: [107, 107, 107] as RGB,
  softblue: [74, 124, 255] as RGB,
  softgreen: [61, 184, 140] as RGB,
  softred: [232, 93, 93] as RGB,
  orange: [245, 166, 35] as RGB,
  purple: [139, 92, 246] as RGB,
  offwhite: [250, 250, 248] as RGB,
  white: [255, 255, 255] as RGB,
  lightgray: [235, 235, 235] as RGB,
  darkgray: [160, 160, 160] as RGB,
}

const AXIS_COLORS: Record<string, RGB> = {
  dependency: C.softred,
  complexity: C.orange,
  decision: C.purple,
  system: C.softgreen,
  problem: C.softblue,
  structure: C.navy,
}

async function loadKoreanFont(doc: jsPDF): Promise<void> {
  const res = await fetch('/Pretendard-Regular.otf')
  const buf = await res.arrayBuffer()
  const binary = Array.from(new Uint8Array(buf)).map(b => String.fromCharCode(b)).join('')
  doc.addFileToVFS('Pretendard-Regular.otf', btoa(binary))
  doc.addFont('Pretendard-Regular.otf', 'Pretendard', 'normal')
  doc.setFont('Pretendard')
}

function pageHeader(doc: jsPDF, title: string, pageNum: number, totalPages: number) {
  doc.setFillColor(...C.navy)
  doc.rect(0, 0, 210, 38, 'F')
  doc.setFont('Pretendard')
  doc.setTextColor(...C.white)
  doc.setFontSize(8)
  doc.text(`PAGE ${pageNum} / ${totalPages}`, 190, 12, { align: 'right' })
  doc.setFontSize(7)
  doc.text('CEO브레인 DIAGNOSIS REPORT', 20, 12)
  doc.setFontSize(18)
  doc.text(title, 20, 28)
}

function footer(doc: jsPDF, today: string) {
  doc.setFont('Pretendard')
  doc.setTextColor(...C.darkgray)
  doc.setFontSize(6)
  doc.text('CONFIDENTIAL', 20, 290)
  doc.text(`CEO브레인 | ${today}`, 190, 290, { align: 'right' })
  doc.setDrawColor(...C.lightgray)
  doc.setLineWidth(0.3)
  doc.line(20, 286, 190, 286)
}

export async function generatePDF(result: ScoreResult): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const today = new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })
  const TP = 4
  await loadKoreanFont(doc)

  const typeInfo = CEO_TYPES[result.ceoType]

  // ═══ PAGE 1: 표지 ═══
  doc.setFillColor(...C.navy)
  doc.rect(0, 0, 210, 297, 'F')
  doc.setDrawColor(...C.softblue)
  doc.setLineWidth(2)
  doc.line(20, 20, 60, 20)
  doc.setFont('Pretendard')
  doc.setTextColor(...C.softblue)
  doc.setFontSize(9)
  doc.text('CEO브레인', 20, 32)
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(10)
  doc.text('CEO DIAGNOSIS REPORT', 20, 42)
  doc.setFontSize(28)
  doc.text('대표 유형 결과 리포트', 20, 70)
  doc.setTextColor(200, 200, 220)
  doc.setFontSize(10)
  doc.text(today, 20, 82)
  doc.setDrawColor(74, 124, 255)
  doc.setLineWidth(0.5)
  doc.line(20, 95, 190, 95)

  // CEO 유형
  doc.setTextColor(...C.softblue)
  doc.setFontSize(9)
  doc.text('CEO TYPE', 20, 110)
  doc.setTextColor(230, 230, 240)
  doc.setFontSize(18)
  doc.text(`${typeInfo.label} (${typeInfo.englishLabel})`, 20, 125)
  doc.setFontSize(11)
  doc.text(typeInfo.coreThought, 20, 138)

  // 핵심 지표
  const bY = 160
  const metrics = [
    { label: '대표 의존도', value: `${result.dependency}%` },
    { label: '운영 시스템', value: String(result.system) },
    { label: '반복 문제', value: String(result.problem) },
  ]
  metrics.forEach((m, i) => {
    const x = 20 + i * 60
    doc.setFillColor(40, 55, 90)
    doc.roundedRect(x, bY, 50, 35, 3, 3, 'F')
    doc.setTextColor(150, 160, 180)
    doc.setFontSize(7)
    doc.text(m.label, x + 6, bY + 10)
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(18)
    doc.text(m.value, x + 6, bY + 26)
  })

  doc.setTextColor(100, 110, 130)
  doc.setFontSize(6)
  doc.text('CONFIDENTIAL | Powered by CEO브레인', 20, 285)

  // ═══ PAGE 2: 6축 구조 그래프 ═══
  doc.addPage()
  doc.setFillColor(...C.offwhite)
  doc.rect(0, 0, 210, 297, 'F')
  pageHeader(doc, 'CEO브레인 구조 그래프', 2, TP)
  footer(doc, today)

  let y = 50
  doc.setFont('Pretendard')
  doc.setTextColor(...C.midgray)
  doc.setFontSize(9)
  doc.text('6개의 핵심 경영 구조 지표를 분석한 결과입니다.', 20, y)
  y += 12

  result.axes.forEach(axis => {
    const color = AXIS_COLORS[axis.key] || C.softblue
    doc.setFillColor(...C.white)
    doc.roundedRect(20, y, 170, 28, 3, 3, 'F')

    doc.setFont('Pretendard')
    doc.setTextColor(...C.charcoal)
    doc.setFontSize(9)
    doc.text(axis.label, 26, y + 10)

    doc.setTextColor(...color)
    doc.setFontSize(16)
    doc.text(String(axis.score), 178, y + 11, { align: 'right' })

    // 바
    const barY = y + 16
    doc.setFillColor(...C.lightgray)
    doc.roundedRect(26, barY, 155, 4, 2, 2, 'F')
    doc.setFillColor(...color)
    doc.roundedRect(26, barY, Math.max((axis.score / 100) * 155, 4), 4, 2, 2, 'F')

    y += 34
  })

  // 인사이트
  y += 4
  doc.setFillColor(...C.navy)
  doc.roundedRect(20, y, 170, 24, 3, 3, 'F')
  doc.setFont('Pretendard')
  doc.setTextColor(...C.softblue)
  doc.setFontSize(7)
  doc.text('INSIGHT', 26, y + 8)
  doc.setTextColor(...C.white)
  doc.setFontSize(9)
  const insightText = result.dependency > 70
    ? '사람이 있어도 대표 개입이 빠지지 않는 구조입니다. 시스템 전환이 시급합니다.'
    : '시스템 전환이 진행 중입니다. 대표 의존 영역을 줄이는 작업을 계속하십시오.'
  const insightLines = doc.splitTextToSize(insightText, 155)
  doc.text(insightLines, 26, y + 16)

  // ═══ PAGE 3: CEO 유형 분석 ═══
  doc.addPage()
  doc.setFillColor(...C.offwhite)
  doc.rect(0, 0, 210, 297, 'F')
  pageHeader(doc, 'CEO 유형 분석', 3, TP)
  footer(doc, today)

  y = 50
  doc.setFillColor(...C.navy)
  doc.roundedRect(20, y, 170, 28, 3, 3, 'F')
  doc.setFont('Pretendard')
  doc.setTextColor(...C.softblue)
  doc.setFontSize(8)
  doc.text('YOUR CEO TYPE', 26, y + 10)
  doc.setTextColor(...C.white)
  doc.setFontSize(14)
  doc.text(`${typeInfo.label} — ${typeInfo.description}`, 26, y + 22)
  y += 38

  doc.setFont('Pretendard')
  doc.setTextColor(...C.charcoal)
  doc.setFontSize(10)
  doc.text('핵심 내면 사고', 20, y)
  y += 8
  doc.setTextColor(...C.midgray)
  doc.setFontSize(9)
  doc.text(typeInfo.coreThought, 20, y)
  y += 16

  doc.setTextColor(...C.charcoal)
  doc.setFontSize(10)
  doc.text('CEO브레인 최종 진단', 20, y)
  y += 8
  doc.setTextColor(...C.midgray)
  doc.setFontSize(9)
  const finalText = '대표님은 지금 사업이 안 돼서 힘든 상태가 아니라, 사업이 되는데도 대표가 계속 갈려 들어가는 구조 속에 있을 가능성이 높습니다.'
  const finalLines = doc.splitTextToSize(finalText, 170)
  doc.text(finalLines, 20, y)

  // ═══ PAGE 4: 마무리 ═══
  doc.addPage()
  doc.setFillColor(...C.navy)
  doc.rect(0, 0, 210, 297, 'F')
  doc.setFont('Pretendard')
  doc.setDrawColor(...C.softblue)
  doc.setLineWidth(2)
  doc.line(20, 20, 60, 20)
  doc.setTextColor(...C.softblue)
  doc.setFontSize(8)
  doc.text(`PAGE ${TP} / ${TP}`, 190, 28, { align: 'right' })
  doc.text('CEO브레인', 20, 28)
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(22)
  doc.text('대표 능력 문제가 아니라', 20, 65)
  doc.text('사업 구조 문제입니다.', 20, 80)
  doc.setDrawColor(74, 124, 255)
  doc.setLineWidth(0.5)
  doc.line(20, 95, 190, 95)
  doc.setTextColor(180, 190, 210)
  doc.setFontSize(9)
  const closingLines = [
    '시스템 없는 성장은 독입니다.',
    '',
    'CEO브레인은 대표가 일을 하지 않게 만드는 시스템입니다.',
    '대표의 역할은 일하는 사람이 아니라 사업 설계자가 됩니다.',
    '',
    '다음 단계:',
    '1. CEO브레인 프로그램으로 사업 구조를 설계하세요.',
    '2. CEO 운영 대시보드로 매일 사업 상태를 확인하세요.',
    '3. 대표는 확인 → 판단 → 결정만 합니다.',
  ]
  closingLines.forEach((line, i) => {
    doc.text(line, 20, 110 + i * 7)
  })
  doc.setTextColor(100, 110, 130)
  doc.setFontSize(7)
  doc.text('CEO브레인 — AI 기반 CEO 운영 시스템', 20, 260)
  doc.text(today, 20, 266)

  doc.save(`CEO브레인_진단리포트_${new Date().toISOString().slice(0, 10)}.pdf`)
}
