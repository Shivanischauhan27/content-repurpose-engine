const API_KEY = 'repurpose-api-key'
const HISTORY_KEY = 'repurpose-history'

export function saveApiKey(key) {
  localStorage.setItem(API_KEY, key)
}

export function loadApiKey() {
  return localStorage.getItem(API_KEY) || ''
}

export function saveHistory(items) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items))
}

export function loadHistory() {
  const raw = localStorage.getItem(HISTORY_KEY)
  return raw ? JSON.parse(raw) : []
}
