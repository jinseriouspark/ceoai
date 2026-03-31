// ═══ CEO브레인 3단계 AI 분석 API ═══
// POST /api/analyze
// 동적 프롬프트를 사용하여 3단계 분석 실행
// Step 1: Evidence Extraction
// Step 2: Deep Interpretation
// Step 3: Final Report Generation

import type { VercelRequest, VercelResponse } from '@vercel/node'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { founderContext, dynamicPrompts } = req.body

    if (!founderContext || !dynamicPrompts) {
      return res.status(400).json({ error: 'founderContext and dynamicPrompts are required' })
    }

    // ─── Step 1: Evidence Extraction ───
    const evidenceResult = await callAI(
      '당신은 CEO브레인 진단 시스템의 1단계 분석 엔진입니다. 반드시 JSON으로만 응답하십시오.',
      dynamicPrompts.evidence_prompt + '\n\n입력 데이터:\n' + JSON.stringify(founderContext, null, 2),
    )

    let evidenceMap
    try {
      evidenceMap = JSON.parse(evidenceResult)
    } catch {
      evidenceMap = { raw: evidenceResult }
    }

    // ─── Step 2: Deep Interpretation ───
    const interpretationResult = await callAI(
      '당신은 CEO브레인 시스템의 2단계 심층 해석 엔진입니다. 상담가처럼 깊고 단단하게 쓰십시오. 반드시 JSON으로만 응답하십시오.',
      dynamicPrompts.interpretation_prompt
        + '\n\n원본 데이터:\n' + JSON.stringify(founderContext, null, 2)
        + '\n\nEvidence Map:\n' + JSON.stringify(evidenceMap, null, 2),
    )

    let interpretation
    try {
      interpretation = JSON.parse(interpretationResult)
    } catch {
      interpretation = { raw: interpretationResult }
    }

    // ─── Step 3: Final Report ───
    const reportResult = await callAI(
      '당신은 CEO브레인 최종 리포트 작성자입니다. 상담가처럼 깊고, 컨설턴트처럼 구조적이며, 카피라이터처럼 문장이 살아 있어야 합니다.',
      dynamicPrompts.report_prompt
        + '\n\n원본 데이터:\n' + JSON.stringify(founderContext, null, 2)
        + '\n\nEvidence Map:\n' + JSON.stringify(evidenceMap, null, 2)
        + '\n\nDeep Interpretation:\n' + JSON.stringify(interpretation, null, 2),
    )

    return res.status(200).json({
      evidenceMap,
      interpretation,
      report: reportResult,
      followUpQuestions: dynamicPrompts.follow_up_questions || [],
    })
  } catch (error) {
    console.error('Analyze error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

async function callAI(systemPrompt: string, userPrompt: string): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
    }),
  })

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${await response.text()}`)
  }

  const result = await response.json()
  return result.choices[0].message.content
}
