// ═══ CEO브레인 벡터 저장소 API ═══
// POST /api/vector-store — 진단 데이터 임베딩 저장 & 유사 사례 검색
//
// 액션:
//   { action: "store", data: {...} }  → 진단 결과를 임베딩하여 저장
//   { action: "search", query: "..." } → 유사 사례 검색
//
// 현재: 인메모리 (Vercel KV나 Pinecone으로 교체 가능)
// 프로덕션: Pinecone / Supabase pgvector / Weaviate 등으로 마이그레이션

import type { VercelRequest, VercelResponse } from '@vercel/node'

// 인메모리 벡터 스토어 (프로토타입용)
// 프로덕션에서는 외부 벡터 DB로 교체
interface VectorEntry {
  id: string
  vector: number[]
  metadata: {
    industry: string
    ceoType: string
    teamSize: string
    dependency: number
    coreProblem: string
    effectiveInsight: string
    createdAt: string
  }
}

// 서버리스 환경에서는 매 요청마다 초기화됨
// 실제 프로덕션에서는 외부 DB 사용 필수
const vectorStore: VectorEntry[] = []

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { action, data, query, topK = 3 } = req.body

    if (action === 'store') {
      return await handleStore(data, res)
    }

    if (action === 'search') {
      return await handleSearch(query, topK, res)
    }

    return res.status(400).json({ error: 'action must be "store" or "search"' })
  } catch (error) {
    console.error('Vector store error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}

// ─── 저장: 진단 데이터를 임베딩하여 저장 ───
async function handleStore(data: any, res: VercelResponse) {
  if (!data || !data.industry || !data.ceoType) {
    return res.status(400).json({ error: 'data with industry and ceoType is required' })
  }

  // 임베딩할 텍스트 조합
  const textToEmbed = [
    `업종: ${data.industry}`,
    `CEO유형: ${data.ceoType}`,
    `직원수: ${data.teamSize}`,
    `대표의존도: ${data.dependency}`,
    `핵심문제: ${data.coreProblem || ''}`,
    `서술형답변요약: ${data.answerSummary || ''}`,
  ].join('. ')

  const vector = await getEmbedding(textToEmbed)

  const entry: VectorEntry = {
    id: `diag_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    vector,
    metadata: {
      industry: data.industry,
      ceoType: data.ceoType,
      teamSize: data.teamSize || '',
      dependency: data.dependency || 0,
      coreProblem: data.coreProblem || '',
      effectiveInsight: data.effectiveInsight || '',
      createdAt: new Date().toISOString(),
    },
  }

  vectorStore.push(entry)

  return res.status(200).json({
    id: entry.id,
    stored: true,
    totalEntries: vectorStore.length,
  })
}

// ─── 검색: 유사 사례 찾기 ───
async function handleSearch(query: string, topK: number, res: VercelResponse) {
  if (!query) {
    return res.status(400).json({ error: 'query is required' })
  }

  const queryVector = await getEmbedding(query)

  // 코사인 유사도 계산
  const scored = vectorStore.map(entry => ({
    ...entry.metadata,
    id: entry.id,
    similarity: cosineSimilarity(queryVector, entry.vector),
  }))

  // 유사도 높은 순 정렬
  scored.sort((a, b) => b.similarity - a.similarity)

  return res.status(200).json({
    results: scored.slice(0, topK),
    totalSearched: vectorStore.length,
  })
}

// ─── OpenAI 임베딩 호출 ───
async function getEmbedding(text: string): Promise<number[]> {
  const response = await fetch('https://api.openai.com/v1/embeddings', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      input: text,
      model: 'text-embedding-3-small',
    }),
  })

  if (!response.ok) {
    throw new Error(`Embedding API error: ${await response.text()}`)
  }

  const result = await response.json()
  return result.data[0].embedding
}

// ─── 코사인 유사도 ───
function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) return 0
  let dot = 0, normA = 0, normB = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    normA += a[i] * a[i]
    normB += b[i] * b[i]
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB)
  return denom === 0 ? 0 : dot / denom
}
