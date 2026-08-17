import React from "react";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Column, Item } from "./types";

interface KanbanColumnProps<T extends Item> {
  column: Column;
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  renderHeader?: (column: Column) => React.ReactNode;
  isOverlay?: boolean;
}

export function KanbanColumn<T extends Item>({
  column,
  items,
  renderItem,
  renderHeader,
  isOverlay,
}: KanbanColumnProps<T>) {
  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const itemIds = items.map((item) => item.id);

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="w-[350px] shrink-0 h-full border-2 border-primary/20 bg-primary/5 rounded-lg opacity-40 flex flex-col"
      ></div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`w-[350px] shrink-0 h-full max-h-full flex flex-col bg-secondary/50 rounded-lg border border-border ${
        isOverlay ? "opacity-80 ring-2 ring-primary cursor-grabbing" : ""
      }`}
    >
      <div
        {...attributes}
        {...listeners}
        className="p-4 font-semibold text-foreground border-b border-border bg-card/50 rounded-t-lg flex items-center justify-between cursor-grab active:cursor-grabbing"
      >
        {renderHeader ? renderHeader(column) : column.title}
        <div className="bg-secondary text-secondary-foreground text-xs rounded-full h-6 w-6 flex items-center justify-center font-medium">
          {items.length}
        </div>
      </div>

      <div className="flex-1 p-2 flex flex-col gap-2 overflow-y-auto min-h-[150px]">
        <SortableContext items={itemIds} strategy={verticalListSortingStrategy}>
          {items.map((item) => (
            <KanbanItemWrapper key={item.id} item={item}>
              {renderItem(item)}
            </KanbanItemWrapper>
          ))}
        </SortableContext>
      </div>
    </div>
  );
}

function KanbanItemWrapper({ item, children }: { item: Item; children: React.ReactNode }) {
  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: item.id,
    data: {
      type: "Item",
      item,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="opacity-30 border-2 border-primary border-dashed rounded-md h-[100px] w-full"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="cursor-grab active:cursor-grabbing hover:ring-1 hover:ring-primary/50 rounded-md transition-shadow"
    >
      {children}
    </div>
  );
}
