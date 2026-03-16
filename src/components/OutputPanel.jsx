import { useState } from 'react'
import { PLATFORMS } from '../utils/claude'

const PLATFORM_COLORS = {
  reel:      'bg-pink-50 border-pink-200 text-pink-700',
  carousel:  'bg-purple-50 border-purple-200 text-purple-700',
  linkedin:  'bg-blue-50 border-blue-200 text-blue-700',
  twitter:   'bg-sky-50 border-sky-200 text-sky-700',
  youtube:   'bg-red-50 border-red-200 text-red-700',
}

const PLATFORM_ACTIVE = {
  reel:      'border-pink-400 bg-pink-50',
  carousel:  'border-purple-400 bg-purple-50',
  linkedin:  'border-blue-400 bg-blue-50',
  twitter:   'border-sky-400 bg-sky-50',
  youtube:   'border-red-400 bg-red-50',
}

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="text-xs border border-gray-300 text-gray-600 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors"
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

function SkeletonCard() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3 animate-pulse">
      <div className="h-3 bg-gray-200 rounded w-32" />
      <div className="space-y-2">
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-5/6" />
        <div className="h-3 bg-gray-100 rounded w-4/6" />
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-3/4" />
      </div>
    </div>
  )
}

export default function OutputPanel({ outputs, loading }) {
  const [activeTab, setActiveTab] = useState('reel')

  if (!loading && !outputs) return null

  const activePlatform = PLATFORMS.find(p => p.id === activeTab)

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-gray-200 scrollbar-hide">
        {PLATFORMS.map(p => (
          <button
            key={p.id}
            onClick={() => setActiveTab(p.id)}
            className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === p.id
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <span>{p.icon}</span>
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="p-5">
        {loading ? (
          <SkeletonCard />
        ) : outputs && outputs[activeTab] ? (
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${PLATFORM_COLORS[activeTab]}`}>
                {activePlatform?.icon} {activePlatform?.label}
              </span>
              <CopyButton text={outputs[activeTab]} />
            </div>
            <pre className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed font-sans">
              {outputs[activeTab]}
            </pre>
          </div>
        ) : null}
      </div>
    </div>
  )
}
