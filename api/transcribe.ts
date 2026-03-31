// Whisper API 전사 엔드포인트
// POST /api/transcribe — 녹음 파일을 텍스트로 변환

export const config = { api: { bodyParser: false } }

import type { VercelRequest, VercelResponse } from '@vercel/node'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // 1. multipart/form-data에서 파일 추출
    const chunks: Buffer[] = []
    for await (const chunk of req) {
      chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk)
    }
    const body = Buffer.concat(chunks)

    // 2. OpenAI Whisper API로 전사
    const formData = new FormData()
    const audioBlob = new Blob([body], { type: 'audio/webm' })
    formData.append('file', audioBlob, 'recording.webm')
    formData.append('model', 'whisper-1')
    formData.append('language', 'ko')
    formData.append('response_format', 'verbose_json')
    formData.append('prompt', '이것은 한국 사업가의 경영 관련 인터뷰입니다. 사업, 매출, 고객, 팀, 비전 등의 키워드가 포함될 수 있습니다.')

    const whisperResponse = await fetch('https://api.openai.com/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: formData,
    })

    if (!whisperResponse.ok) {
      const error = await whisperResponse.text()
      console.error('Whisper API error:', error)
      return res.status(500).json({ error: 'Transcription failed' })
    }

    const result = await whisperResponse.json()

    // 3. 결과 반환
    return res.status(200).json({
      text: result.text,
      duration: result.duration,
      segments: result.segments?.map((seg: { start: number; end: number; text: string }) => ({
        start: seg.start,
        end: seg.end,
        text: seg.text,
      })),
    })
  } catch (error) {
    console.error('Transcribe error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
