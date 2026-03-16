import { useState } from 'react'

const EXAMPLES = [
  'Most people think consistency means posting every day. It doesn\'t. It means showing up with value every time you post — even if that\'s 3 times a week.',
  'I grew an Instagram account from 0 to 60K followers without running a single ad. Here\'s exactly what worked.',
  'The biggest mistake brands make with content: they create for themselves, not for their audience. Your content should answer one question — "what does my audience gain from this?"',
]

export default function InputPanel({ onRepurpose, loading }) {
  const [content, setContent] = useState('')
  const [niche, setNiche] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!content.trim()) return
    onRepurpose(content.trim(), niche.trim())
  }

  function loadExample() {
    const random = EXAMPLES[Math.floor(Math.random() * EXAMPLES.length)]
    setContent(random)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-5 space-y-4">
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-sm font-medium text-gray-700">Your content</label>
          <button
            type="button"
            onClick={loadExample}
            className="text-xs text-gray-400 hover:text-gray-600 underline underline-offset-2"
          >
            load example
          </button>
        </div>
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Paste a script, idea, caption, blog paragraph, or talking point..."
          rows={6}
          disabled={loading}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-none disabled:opacity-60"
        />
        <p className="text-xs text-gray-400 mt-1">{content.length} characters</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Niche / brand <span className="text-gray-400 font-normal">(optional — helps tailor tone)</span>
        </label>
        <input
          type="text"
          value={niche}
          onChange={e => setNiche(e.target.value)}
          placeholder="e.g. career education for engineers, D2C skincare brand..."
          disabled={loading}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent disabled:opacity-60"
        />
      </div>

      <button
        type="submit"
        disabled={loading || !content.trim()}
        className="w-full bg-black text-white rounded-lg py-2.5 text-sm font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Repurposing for all 5 platforms…' : 'Repurpose for all platforms →'}
      </button>
    </form>
  )
}
