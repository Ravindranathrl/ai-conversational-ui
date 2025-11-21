import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { z } from 'zod'
import OpenAI from 'openai'
import { localKB } from './kb.ts'
dotenv.config()
const app = express(); app.use(cors()); app.use(express.json())
const PORT = process.env.PORT || 8787
const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY || 'dummy-key',
  baseURL: 'https://api.groq.com/openai/v1'
})
const ChatResp = z.object({ message: z.string(), sources: z.array(z.object({ title: z.string(), url: z.string().url() })).optional() })
type ChatResp = z.infer<typeof ChatResp>
app.get('/api/ping', (_req, res) => res.json({ ok: true }))
app.post('/api/chat', async (req, res) => {
  const { userInput, role, preset } = req.body as { userInput: string; role?: string; preset?: string | null }
  if (!userInput?.trim()) return res.status(400).json({ error: 'Empty message.' })
  const lower = userInput.toLowerCase()
  const kb = localKB.find(k => lower.includes('sjsu') || lower.includes('founder'))
  if (kb) {
    const shaped = preset === 'Explain like I’m 5' ? `ELI5: ${kb.answer} started the school a long time ago.` : preset === 'Summarize in 3 bullets' ? `• ${kb.answer}\n• Public source below\n• Ask for more detail` : kb.answer
    return res.json({ message: shaped, sources: [{ title: kb.title, url: kb.url }] })
  }
  if (process.env.MOCK_MODE === 'true') return res.json({ message: `🤖 Mock reply for: "${userInput}" (no API call)`, sources: [{ title: 'Local Mock', url: 'https://example.com' }] })
  try {
    const sys = 'Return ONLY JSON: {"message":"...","sources":[{"title":"...","url":"https://..."}]}'
    const completion = await openai.chat.completions.create({ model: 'llama-3.3-70b-versatile', temperature: 0.2, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: sys }, { role: 'user', content: userInput }] })
    const raw = completion.choices[0]?.message?.content ?? ''
    const parsed = ChatResp.parse(JSON.parse(raw))
    res.json(parsed)
  } catch (e: any) {
    res.json({ message: '⚠️ Server fallback (key/quota issue).', sources: [{ title: 'OpenAI Errors', url: 'https://platform.openai.com/docs/guides/error-codes/api-errors' }] } satisfies ChatResp)
  }
})
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`))