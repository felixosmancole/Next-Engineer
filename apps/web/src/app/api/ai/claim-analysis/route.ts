import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const { claim } = await req.json();

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'Analyze healthcare claims and predict risk.' },
      { role: 'user', content: JSON.stringify(claim) },
    ],
  });

  return Response.json({ riskAnalysis: response.choices[0]?.message?.content ?? '' });
}
