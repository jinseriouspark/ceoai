// ═══ OpenAI 임베딩 API ═══
// POST /api/embed — 텍스트를 벡터로 변환
// 진단 데이터를 임베딩하여 유사 사례 검색에 사용

import type { VercelRequest, VercelResponse } from '@vercel/node'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { texts, model = 'text-embedding-3-small' } = req.body

    if (!texts || !Array.isArray(texts) || texts.length === 0) {
      return res.status(400).json({ error: 'texts array is required' })
    }

    const response = await fetch('https://api.openai.com/v1/embeddings', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        input: texts,
        model,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Embedding API error:', error)
      return res.status(500).json({ error: 'Embedding failed' })
    }

    const result = await response.json()

    return res.status(200).json({
      embeddings: result.data.map((d: { embedding: number[]; index: number }) => ({
        index: d.index,
        vector: d.embedding,
      })),
      model: result.model,
      usage: result.usage,
    })
  } catch (error) {
    console.error('Embed error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
