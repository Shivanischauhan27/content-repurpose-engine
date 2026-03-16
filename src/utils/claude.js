import Groq from 'groq-sdk'

const MODEL = 'llama-3.3-70b-versatile'

const PLATFORMS = [
  { id: 'reel',      label: 'Instagram Reel',  icon: '🎬' },
  { id: 'carousel',  label: 'Carousel',         icon: '🖼️' },
  { id: 'linkedin',  label: 'LinkedIn Post',    icon: '💼' },
  { id: 'twitter',   label: 'X / Twitter Thread', icon: '𝕏' },
  { id: 'youtube',   label: 'YouTube Short',    icon: '▶️' },
]

export { PLATFORMS }

const PLATFORM_PROMPTS = {
  reel: `Write an Instagram Reel script. Structure:
- HOOK (0–3s): One punchy opening line that stops the scroll
- BODY: 4–6 short, punchy points or a quick story. Each point on its own line. Max 30 words per point.
- CTA: One clear action (follow, save, comment)
Tone: conversational, fast-paced, direct. No fluff.`,

  carousel: `Write an Instagram Carousel post. Structure:
- SLIDE 1 (Cover): Bold headline that makes people swipe
- SLIDES 2–7: Each slide = one key point. Format each as "Slide N: [headline] — [1-sentence explanation]"
- LAST SLIDE: CTA slide — tell them to save, share, or follow
Keep each slide short — max 15 words per slide headline.`,

  linkedin: `Write a LinkedIn post. Structure:
- Opening line: bold, pattern-interrupting (no "I'm excited to share")
- Body: 3–5 short paragraphs, each 1–3 sentences. Mix insight, story, and takeaway.
- End with a question to drive comments
Tone: professional but human. First-person. No corporate jargon. Max 300 words.`,

  twitter: `Write a Twitter/X thread. Structure:
- Tweet 1: The hook — one bold statement or contrarian take (max 280 chars)
- Tweets 2–6: Each tweet = one point. Numbered (2/, 3/ etc). Punchy, standalone.
- Final tweet: Summary or CTA — "Follow for more", "Save this", or a question
Each tweet max 280 characters. No hashtags unless essential.`,

  youtube: `Write a YouTube Shorts script. Structure:
- HOOK (0–3s): One question or bold statement that creates curiosity
- BODY: 3–4 quick points, each explained in 1–2 sentences. Slightly more detail than a Reel.
- OUTRO: Tell them to subscribe or watch another video
Tone: energetic, clear, educational. Max 90 seconds when read aloud.`,
}

export async function repurposeContent(apiKey, content, niche) {
  const client = new Groq({ apiKey, dangerouslyAllowBrowser: true })

  const nicheContext = niche ? `The brand/niche is: "${niche}". ` : ''

  const promises = PLATFORMS.map(async (platform) => {
    const message = await client.chat.completions.create({
      model: MODEL,
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: `${nicheContext}Repurpose the following content for ${platform.label}.

Original content:
"""
${content}
"""

${PLATFORM_PROMPTS[platform.id]}

Return only the platform content, no preamble or explanation.`,
        },
      ],
    })
    return { id: platform.id, text: message.choices[0].message.content.trim() }
  })

  const results = await Promise.all(promises)
  return Object.fromEntries(results.map(r => [r.id, r.text]))
}
