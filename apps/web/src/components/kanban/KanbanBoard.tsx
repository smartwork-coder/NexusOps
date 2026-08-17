"use client";

import React, { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, sortableKeyboardCoordinates, horizontalListSortingStrategy } from "@dnd-kit/sortable";
import type { Column, Item } from "./types";
import { KanbanColumn } from "./KanbanColumn";

interface KanbanBoardProps<T extends Item> {
  columns: Column[];
  items: T[];
  onItemsChange: (items: T[]) => void;
  onColumnsChange?: (columns: Column[]) => void;
  renderItem: (item: T) => React.ReactNode;
  renderColumnHeader?: (column: Column) => React.ReactNode;
}

export function KanbanBoard<T extends Item>({
  columns,
  items,
  onItemsChange,
  onColumnsChange,
  renderItem,
  renderColumnHeader,
}: KanbanBoardProps<T>) {
  const [activeColumn, setActiveColumn] = useState<Column | null>(null);
  const [activeItem, setActiveItem] = useState<T | null>(null);

  const columnsId = useMemo(() => columns.map((col) => col.id), [columns]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function onDragStart(event: DragStartEvent) {
    if (event.active.data.current?.type === "Column") {
      setActiveColumn(event.active.data.current.column);
      return;
    }

    if (event.active.data.current?.type === "Item") {
      setActiveItem(event.active.data.current.item);
      return;
    }
  }

  function onDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveTask = active.data.current?.type === "Item";
    const isOverTask = over.data.current?.type === "Item";
    const isOverColumn = over.data.current?.type === "Column";

    if (!isActiveTask) return;

    // Dropping a Task over another Task
    if (isActiveTask && isOverTask) {
      const activeIndex = items.findIndex((t) => t.id === activeId);
      const overIndex = items.findIndex((t) => t.id === overId);

      if (items[activeIndex].columnId !== items[overIndex].columnId) {
        const newItems = [...items];
        newItems[activeIndex].columnId = items[overIndex].columnId;
        onItemsChange(arrayMove(newItems, activeIndex, overIndex - 1));
      } else {
        onItemsChange(arrayMove(items, activeIndex, overIndex));
      }
    }

    // Dropping a Task over a column
    if (isActiveTask && isOverColumn) {
      const activeIndex = items.findIndex((t) => t.id === activeId);
      const newItems = [...items];
      newItems[activeIndex].columnId = overId;
      onItemsChange(arrayMove(newItems, activeIndex, activeIndex));
    }
  }

  function onDragEnd(event: DragEndEvent) {
    setActiveColumn(null);
    setActiveItem(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveColumn = active.data.current?.type === "Column";
    if (isActiveColumn && onColumnsChange) {
      const activeColumnIndex = columns.findIndex((col) => col.id === activeId);
      const overColumnIndex = columns.findIndex((col) => col.id === overId);
      onColumnsChange(arrayMove(columns, activeColumnIndex, overColumnIndex));
      return;
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto h-full pb-4">
        <SortableContext items={columnsId} strategy={horizontalListSortingStrategy}>
          {columns.map((col) => (
            <KanbanColumn
              key={col.id}
              column={col}
              items={items.filter((item) => item.columnId === col.id)}
              renderItem={renderItem}
              renderHeader={renderColumnHeader}
            />
          ))}
        </SortableContext>
      </div>

      <DragOverlay>
        {activeColumn && (
          <KanbanColumn
            column={activeColumn}
            items={items.filter((item) => item.columnId === activeColumn.id)}
            renderItem={renderItem}
            renderHeader={renderColumnHeader}
            isOverlay
          />
        )}
        {activeItem && renderItem(activeItem)}
      </DragOverlay>
    </DndContext>
  );
}
