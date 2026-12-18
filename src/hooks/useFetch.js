import { useEffect, useState } from 'react'

export default function useFetch(url) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // No URL means there is nothing to request yet, so stay idle.
    if (!url) {
      setResult(null)
      return
    }

    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}.`)
        }
        const json = await response.json()
        const countHeader = response.headers.get('X-Total-Count')
        const count = countHeader === null ? null : Number(countHeader)
        if (!controller.signal.aborted) {
          setResult({
            url,
            attempt,
            data: json,
            totalCount: Number.isSafeInteger(count) && count >= 0 ? count : null,
            error: null,
          })
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setResult({ url, attempt, data: null, totalCount: null, error: err })
        }
      }
    }

    load()

    return () => controller.abort()
  }, [url, attempt])

  function retry() {
    setAttempt((count) => count + 1)
  }

  // A new page, search, or retry must never display the previous request's data.
  const current = result && result.url === url && result.attempt === attempt ? result : null
  return {
    data: current?.data ?? null,
    totalCount: current?.totalCount ?? null,
    loading: Boolean(url && !current),
    error: current?.error ?? null,
    retry,
  }
}
