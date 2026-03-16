import { useState } from 'react'
import { saveApiKey } from '../utils/storage'

export default function ApiKeySetup({ onSave }) {
  const [key, setKey] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!key.trim()) return
    saveApiKey(key.trim())
    onSave(key.trim())
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Repurpose Engine</h1>
        <p className="text-gray-500 text-sm mb-6">
          Paste any content → get it repurposed for Instagram Reel, Carousel, LinkedIn, X, and YouTube Shorts instantly.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Groq API Key
            </label>
            <input
              type="password"
              value={key}
              onChange={e => setKey(e.target.value)}
              placeholder="gsk_..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
            <p className="text-xs text-gray-400 mt-1">
              Stored locally. Never sent anywhere except Anthropic.
            </p>
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            Get started
          </button>
        </form>
      </div>
    </div>
  )
}
