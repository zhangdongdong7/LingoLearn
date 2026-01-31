import { Box } from '@chakra-ui/react'
import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react'
import { FixedSizeList as List } from 'react-window'

type Props<T> = {
  items: T[]
  itemHeight: number
  height: number
  renderItem: (item: T, index: number) => ReactNode
}

export default function VirtualList<T>({
  items,
  itemHeight,
  height,
  renderItem
}: Props<T>) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    if (!wrapRef.current) return
    const ro = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect?.width ?? 0
      setWidth(next)
    })
    ro.observe(wrapRef.current)
    return () => ro.disconnect()
  }, [])

  return (
    <Box ref={wrapRef} w="full">
      {/* Fixed-size virtual list */}
      {width > 0 && (
        <List height={height} width={width} itemCount={items.length} itemSize={itemHeight}>
          {({ index, style }: { index: number; style: CSSProperties }) => (
            <Box style={style}>{renderItem(items[index], index)}</Box>
          )}
        </List>
      )}
    </Box>
  )
}
