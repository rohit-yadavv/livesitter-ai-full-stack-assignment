import { Rnd } from "react-rnd";
import { Overlay } from "@/types/overlay";
import { Trash2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DraggableOverlayProps {
  overlay: Overlay;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<Overlay>) => void;
  onDelete: () => void;
  containerBounds?: { width: number; height: number };
}

export function DraggableOverlay({
  overlay,
  isSelected,
  onSelect,
  onUpdate,
  onDelete,
}: DraggableOverlayProps) {
  const handleDragStop = (_: unknown, d: { x: number; y: number }) => {
    onUpdate({
      position: { x: d.x, y: d.y },
    });
  };

  const handleResizeStop = (
    _: unknown,
    __: unknown,
    ref: HTMLElement,
    ___: unknown,
    position: { x: number; y: number }
  ) => {
    onUpdate({
      size: {
        width: parseInt(ref.style.width),
        height: parseInt(ref.style.height),
      },
      position: { x: position.x, y: position.y },
    });
  };

  return (
    <Rnd
      position={{ x: overlay.position.x, y: overlay.position.y }}
      size={{ width: overlay.size.width, height: overlay.size.height }}
      onDragStart={onSelect}
      onDragStop={handleDragStop}
      onResizeStop={handleResizeStop}
      bounds="parent"
      minWidth={50}
      minHeight={30}
      onClick={onSelect}
      className={`group ${isSelected ? "ring-2 ring-primary" : ""}`}
      style={{ zIndex: isSelected ? 50 : 10, pointerEvents: "auto" }}
    >
      <div
        className="relative w-full h-full cursor-move"
        style={{
          opacity: overlay.style?.opacity ?? 1,
        }}
      >
        {/* Drag handle */}
        <div className="absolute -top-6 left-0 right-0 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
          <GripVertical className="h-4 w-4 text-white drop-shadow-md" />
          <Button
            variant="destructive"
            size="icon"
            className="h-5 w-5"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>

        {/* Content */}
        {overlay.type === "text" ? (
          <div
            className="w-full h-full flex items-center justify-center p-2 rounded"
            style={{
              fontSize: overlay.style?.fontSize ?? 16,
              color: overlay.style?.fontColor ?? "#ffffff",
              backgroundColor: overlay.style?.backgroundColor ?? "transparent",
            }}
          >
            {overlay.content}
          </div>
        ) : (
          <img
            src={overlay.content}
            alt="Overlay"
            className="w-full h-full object-contain rounded"
            draggable={false}
          />
        )}

        {/* Resize indicator */}
        {isSelected && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-tl cursor-se-resize" />
        )}
      </div>
    </Rnd>
  );
}
