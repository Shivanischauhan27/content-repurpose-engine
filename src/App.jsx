import { useState } from 'react'
import ApiKeySetup from './components/ApiKeySetup'
import InputPanel from './components/InputPanel'
import OutputPanel from './components/OutputPanel'
import { repurposeContent } from './utils/claude'
import { loadApiKey, saveHistory, loadHistory } from './utils/storage'

export default function App() {
  const [apiKey, setApiKey] = useState(() => loadApiKey())
  const [outputs, setOutputs] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastContent, setLastContent] = useState('')
  const [history, setHistory] = useState(() => loadHistory())
  const [showHistory, setShowHistory] = useState(false)

  async function handleRepurpose(content, niche) {
    setLoading(true)
    setError('')
    setOutputs(null)
    setLastContent(content)
    try {
      const result = await repurposeContent(apiKey, content, niche)
      setOutputs(result)
      const entry = { content: content.slice(0, 80) + (content.length > 80 ? '…' : ''), niche, result, timestamp: Date.now() }
      const updated = [entry, ...history].slice(0, 10)
      setHistory(updated)
      saveHistory(updated)
    } catch (err) {
      setError(err.message || 'Something went wrong. Check your API key and try again.')
    } finally {
      setLoading(false)
    }
  }

  function loadFromHistory(entry) {
    setOutputs(entry.result)
    setLastContent(entry.content)
    setShowHistory(false)
  }

  if (!apiKey) {
    return <ApiKeySetup onSave={setApiKey} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-gray-900">Repurpose Engine</h1>
            <p className="text-xs text-gray-400">One piece of content → 5 platforms, instantly</p>
          </div>
          <div className="flex items-center gap-4">
            {history.length > 0 && (
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
              >
                History ({history.length})
              </button>
            )}
            <button
              onClick={() => { setOutputs(null); setError('') }}
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        {/* History dropdown */}
        {showHistory && history.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Recent</p>
            <div className="space-y-2">
              {history.map((entry, i) => (
                <button
                  key={i}
                  onClick={() => loadFromHistory(entry)}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <p className="text-sm text-gray-800 truncate">{entry.content}</p>
                  {entry.niche && <p className="text-xs text-gray-400 mt-0.5">{entry.niche}</p>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <InputPanel onRepurpose={handleRepurpose} loading={loading} />

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {/* Output */}
        <OutputPanel outputs={outputs} loading={loading} />

        {/* Empty state */}
        {!loading && !outputs && !error && (
          <div className="text-center py-16">
            <p className="text-3xl mb-3">✦</p>
            <p className="text-gray-400 text-sm">Paste your content above and hit repurpose.</p>
            <p className="text-gray-300 text-xs mt-1">Works with scripts, captions, ideas, blog paragraphs — anything.</p>
          </div>
        )}
      </main>
    </div>
  )
}
