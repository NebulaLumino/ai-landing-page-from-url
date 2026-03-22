import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
const openai = new OpenAI({ apiKey: process.env.DEEPSEEK_API_KEY || 'sk-48987c1a1dc246ecb1b52a01647e8b16', baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1' })
export async function POST(request: NextRequest) {
  try {
    const { url, audience, goal, improvements } = await request.json()
    if (!url) return NextResponse.json({ error: 'URL required' }, { status: 400 })
    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'system', content: 'You are an expert landing page conversion rate optimization specialist. Analyze landing pages and generate comprehensive improvement recommendations.' },
        { role: 'user', content: `Analyze and generate improvements for this landing page: ${url}\n\nTarget Audience: ${audience || 'General audience'}\nPrimary Conversion Goal: ${goal || 'Lead generation'}\nSpecific Improvements Needed: ${improvements || 'General optimization'}\n\nProvide:\n1. Analysis of current page strengths and weaknesses\n2. Improved headline options (3 variations)\n3. CTA button variations\n4. Section-by-section copy improvements\n5. Recommended layout changes\n6. Estimated impact on conversion rate` }],
      temperature: 0.7, max_tokens: 2500,
    })
    const response = completion.choices[0]?.message?.content
    if (!response) return NextResponse.json({ error: 'No response' }, { status: 500 })
    return NextResponse.json({ output: response })
  } catch (error) { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
