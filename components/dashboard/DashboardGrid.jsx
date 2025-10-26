"use client";

import { useMemo } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { DraggableWidget } from "./DraggableWidget";

/**
 * Dashboard Grid Component
 * Handles drag and drop functionality for dashboard widgets
 */
export function DashboardGrid({ widgets, onReorder, children }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // 8px movement required before drag starts
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const visibleWidgets = useMemo(
    () => widgets.filter((w) => w.visible),
    [widgets]
  );

  const widgetIds = useMemo(
    () => visibleWidgets.map((w) => w.id),
    [visibleWidgets]
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = visibleWidgets.findIndex((w) => w.id === active.id);
      const newIndex = visibleWidgets.findIndex((w) => w.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        // Calculate actual indices in the full widgets array
        const allWidgets = widgets;
        const actualOldIndex = allWidgets.findIndex((w) => w.id === active.id);
        const actualNewIndex = allWidgets.findIndex((w) => w.id === over.id);

        onReorder(actualOldIndex, actualNewIndex);
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={widgetIds} strategy={verticalListSortingStrategy}>
        <div className="space-y-6">
          {visibleWidgets.map((widget) => (
            <DraggableWidget key={widget.id} id={widget.id}>
              {children(widget)}
            </DraggableWidget>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

export default DashboardGrid;
