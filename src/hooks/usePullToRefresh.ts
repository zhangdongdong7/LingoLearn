import { useCallback, useRef, useState } from 'react'

export function usePullToRefresh(onRefresh: () => Promise<void>) {
  const startY = useRef<number | null>(null)
  const [pull, setPull] = useState(0)
  const [refreshing, setRefreshing] = useState(false)

  const onTouchStart = useCallback((y: number) => {
    if (window.scrollY > 0) return
    startY.current = y
  }, [])

  const onTouchMove = useCallback((y: number) => {
    if (startY.current === null) return
    const delta = Math.max(0, y - startY.current)
    setPull(Math.min(delta, 120))
  }, [])

  const onTouchEnd = useCallback(async () => {
    if (pull >= 80 && !refreshing) {
      setRefreshing(true)
      await onRefresh()
      setRefreshing(false)
    }
    setPull(0)
    startY.current = null
  }, [onRefresh, pull, refreshing])

  return { pull, refreshing, onTouchStart, onTouchMove, onTouchEnd }
}
