import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  const { transcript } = await req.json();

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You are a clinical assistant generating SOAP notes.' },
      { role: 'user', content: transcript },
    ],
  });

  return Response.json({ note: response.choices[0]?.message?.content ?? '' });
}
