// ═══ 메타 프롬프트 실행 API ═══
// POST /api/generate-prompt
// 대표 데이터를 받아 → 메타 프롬프트로 동적 프롬프트 세트 생성

import type { VercelRequest, VercelResponse } from '@vercel/node'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { founderContext, similarCases } = req.body

    if (!founderContext) {
      return res.status(400).json({ error: 'founderContext is required' })
    }

    // 메타 프롬프트 조립
    const metaPrompt = buildServerMetaPrompt(founderContext, similarCases)

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: '당신은 CEO브레인의 메타 프롬프트 엔진입니다. 프롬프트를 생성하는 것이 당신의 역할입니다. 반드시 JSON으로만 응답하십시오.',
          },
          {
            role: 'user',
            content: metaPrompt,
          },
        ],
        temperature: 0.7,
        response_format: { type: 'json_object' },
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('OpenAI API error:', error)
      return res.status(500).json({ error: 'Prompt generation failed' })
    }

    const result = await response.json()
    const generatedPrompts = JSON.parse(result.choices[0].message.content)

    return res.status(200).json({
      prompts: generatedPrompts,
      usage: result.usage,
    })
  } catch (error) {
    console.error('Generate prompt error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

// ─── 서버사이드 메타 프롬프트 빌더 ───
function buildServerMetaPrompt(ctx: any, similarCases?: any[]): string {
  let prompt = `
당신은 CEO브레인의 메타 프롬프트 엔진입니다.
아래 대표의 실제 데이터를 기반으로, 이 대표에게만 최적화된 프롬프트 세트를 생성하십시오.

## 대표 데이터
- 업종: ${ctx.industry}
- 직원 수: ${ctx.teamSize}
- CEO 유형: ${ctx.ceoType}
- 방아쇠 질문 답변: ${ctx.triggerAnswer} (1=자유로워짐, 4=훨씬 바빠짐)

## 6축 점수
- 대표 의존도: ${ctx.scores?.dependency ?? '미측정'}
- 운영 복잡도: ${ctx.scores?.complexity ?? '미측정'}
- 의사결정 집중도: ${ctx.scores?.decision ?? '미측정'}
- 운영 시스템: ${ctx.scores?.system ?? '미측정'}
- 반복 문제: ${ctx.scores?.problem ?? '미측정'}
- 구조 명확도: ${ctx.scores?.structure ?? '미측정'}

## 서술형 답변 원문
`

  if (ctx.subjectiveAnswers) {
    const labels: Record<string, string> = {
      S1: '진단 시작 이유',
      S2: '반복되는 문제',
      S3: '대표만 하는 업무',
      S4: '성장 시 걱정',
      S5: '이상하다고 느끼는 부분',
    }
    for (const [id, answer] of Object.entries(ctx.subjectiveAnswers)) {
      prompt += `\n### ${labels[id] || id}\n${answer}\n`
    }
  }

  // 유사 사례가 있으면 참조
  if (similarCases && similarCases.length > 0) {
    prompt += `\n## 유사 대표 사례 참조 (벡터 검색 결과)\n`
    for (const c of similarCases.slice(0, 3)) {
      prompt += `- 업종: ${c.industry}, 유형: ${c.ceoType}, 핵심 문제: ${c.coreProblem}, 효과적이었던 인사이트: ${c.effectiveInsight}\n`
    }
  }

  prompt += `
## 생성해야 하는 프롬프트 5개

### 1. evidence_prompt
이 대표의 업종(${ctx.industry})과 직원 규모(${ctx.teamSize})를 반영한 증거 추출 프롬프트.
서술형 답변에서 실제로 사용한 단어와 표현을 프롬프트에 포함시키십시오.
CEO 유형(${ctx.ceoType})에 따른 탐색 방향을 조정하십시오.

### 2. interpretation_prompt
이 대표의 실제 고통 지점을 정확히 찌르는 해석 프롬프트.
서술형 답변에서 반복된 단어/감정을 해석 방향에 포함하십시오.
객관식 점수 패턴에서 드러나는 모순을 해석하도록 지시하십시오.
${ctx.industry} 업종 대표가 놓기 어려운 역할을 구체적으로 명시하십시오.

### 3. report_prompt
이 대표만을 위한 1:1 맞춤 리포트 생성 프롬프트.
리포트 첫 문장에 ${ctx.industry} 업종과 이 대표의 실제 상황이 반영되어야 합니다.
유형 설명 30% / 개인화 해석 70% 비율을 강제하십시오.
${ctx.industry} 업종에 맞는 비유와 장면 언어를 사용하도록 지시하십시오.

### 4. follow_up_questions (3~5개)
서술형 답변 중 모호하거나 얕은 부분을 더 깊이 파고드는 후속 질문.
${ctx.industry} 업종 맥락에 맞는 질문이어야 합니다.

### 5. dashboard_insight_prompt
이 대표의 CEO 운영 대시보드에 표시할 AI 인사이트 생성 프롬프트.
6축 점수 중 가장 위험한 지표를 강조하고, ${ctx.industry} 업종 맥락에서 운영 제안을 하십시오.

## 출력 (JSON만)
{
  "evidence_prompt": "...",
  "interpretation_prompt": "...",
  "report_prompt": "...",
  "follow_up_questions": ["...", "...", "..."],
  "dashboard_insight_prompt": "..."
}

## 절대 규칙
- 생성된 프롬프트 안에 이 대표의 업종명, 직원 수, 서술형 답변의 실제 문장이 포함되어야 합니다.
- 다른 대표에게 그대로 쓸 수 있는 범용 프롬프트는 실패입니다.
- 이 대표의 데이터에서 벗어난 추측은 하지 마십시오.
`

  return prompt
}
