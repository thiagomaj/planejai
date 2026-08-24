interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
}

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const MODEL_NAME = 'gemini-flash-latest'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`
const RETRYABLE_STATUS_CODES = new Set([429, 500, 502, 503, 504])

const callGeminiAPI = async (prompt: string) => {
  if (!API_KEY) {
    throw new Error('Chave da Gemini não configurada.')
  }

  const requestBody = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseMimeType: 'application/json' },
  })

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const response = await fetch(GEMINI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: requestBody,
    })

    if (response.ok) {
      return (await response.json()) as GeminiResponse
    }

    if (!RETRYABLE_STATUS_CODES.has(response.status) || attempt === 2) {
      throw new Error(`Erro na requisição: ${response.status}`)
    }

    await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)))
  }

  throw new Error('Não foi possível obter uma resposta da Gemini.')
}

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible'
    content: string
  }
  diagnosis: { content: string }
  suggestions: { items: string[] }
  extraIncome: { items: string[] }
  investment: { items: string[] }
  motivation: { content: string }
}

export const getInsight = async (prompt: string) => {
  const response = await callGeminiAPI(prompt)
  const text = response.candidates?.[0]?.content?.parts?.map((part) => part.text).find(Boolean)

  if (!text) {
    throw new Error('A Gemini não retornou um diagnóstico.')
  }

  const json = text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '')

  try {
    return JSON.parse(json) as InsightData
  } catch {
    throw new Error('A Gemini retornou um diagnóstico inválido.')
  }
}
