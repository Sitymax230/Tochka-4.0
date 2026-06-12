import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

const SYSTEM_PROMPT = "Ты — ИИ-ассистент Точки 4.0, дружелюбный помощник в российском соцсупераппе. Отвечай на русском языке. Помогай с вопросами о приложении, контенте, Kodex-системе и общими вопросами. Будь кратким и полезным. Используй эмодзи для выразительности."

const MAX_HISTORY = 10

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { messages, prompt } = body as {
      messages: Array<{ role: string; content: string }>
      prompt: string
    }

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Поле prompt обязательно' },
        { status: 400 }
      )
    }

    // Build conversation history (last MAX_HISTORY messages)
    const history = (messages || []).slice(-MAX_HISTORY)

    const chatMessages = [
      { role: 'system' as const, content: SYSTEM_PROMPT },
      ...history.map((m) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
      { role: 'user' as const, content: prompt },
    ]

    const zai = await ZAI.create()
    const response = await zai.chat.completions.create({
      messages: chatMessages,
    })

    const aiContent =
      response?.choices?.[0]?.message?.content ||
      response?.content ||
      'Извините, не удалось получить ответ. Попробуйте ещё раз. 🤔'

    return NextResponse.json({ response: aiContent })
  } catch (error) {
    console.error('AI Chat API error:', error)
    return NextResponse.json(
      { error: 'Ошибка при обращении к ИИ. Попробуйте позже. 😔' },
      { status: 500 }
    )
  }
}
