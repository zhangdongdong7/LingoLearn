import { Button, HStack, Stack, Tag } from '@chakra-ui/react'
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { memo, useState } from 'react'

type Props = {
  items: string[]
  onAnswer: (value: string[]) => void
}

function SortableItem({ id }: { id: string }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id })

  return (
    <Tag
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      w="full"
      p={3}
      bg="white"
      boxShadow="sm"
      style={{
        transform: CSS.Transform.toString(transform),
        transition
      }}
    >
      {id}
    </Tag>
  )
}

function DragSortQuestion({ items, onAnswer }: Props) {
  const [order, setOrder] = useState(items)
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))

  // Drag to reorder and submit the final order
  const onDragEnd = (event: any) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = order.indexOf(active.id)
    const newIndex = order.indexOf(over.id)
    setOrder(arrayMove(order, oldIndex, newIndex))
  }

  return (
    <Stack spacing={3}>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <Stack>
            {order.map((id) => (
              <SortableItem key={id} id={id} />
            ))}
          </Stack>
        </SortableContext>
      </DndContext>
      <HStack justify="flex-end">
        <Button onClick={() => onAnswer(order)}>Submit</Button>
      </HStack>
    </Stack>
  )
}

export default memo(DragSortQuestion)
