import { useState, useEffect } from "react";
import { Overlay } from "@/types/overlay";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Slider } from "@/components/ui/slider";
import {
  Type,
  Image,
  Plus,
  Trash2,
  Save,
  Move,
  Palette,
  Layers,
  ArrowLeft,
  AlertTriangle,
} from "lucide-react";

interface OverlayPanelProps {
  overlays: Overlay[];
  selectedId: string | null;
  onSelectOverlay: (id: string | null) => void;
  onCreateOverlay: (
    overlay: Omit<Overlay, "id" | "createdAt" | "updatedAt">
  ) => void;
  onUpdateOverlay: (id: string, updates: Partial<Overlay>) => void;
  onSaveOverlay: (id: string, updates: Partial<Overlay>) => void;
  onDeleteOverlay: (id: string) => void;
}

function getOpacityFromColor(color: string | undefined): number {
  if (!color) return 1;
  if (color.startsWith("rgba")) {
    const match = color.match(/rgba?\([^)]+,\s*([0-9.]+)\)/);
    return match ? parseFloat(match[1]) : 1;
  }
  return 1;
}

function hexToRgba(hex: string, opacity: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function getHexFromRgba(rgba: string): string {
  if (!rgba || !rgba.startsWith("rgba")) return "#000000";
  const match = rgba.match(/rgba?\(([^)]+)\)/);
  if (!match) return "#000000";
  const [r, g, b] = match[1].split(",").map((v) => parseInt(v.trim()));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function OverlayPanel({
  overlays,
  selectedId,
  onSelectOverlay,
  onCreateOverlay,
  onUpdateOverlay,
  onSaveOverlay,
  onDeleteOverlay,
}: OverlayPanelProps) {
  const [newText, setNewText] = useState("New Text");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [initialOverlayState, setInitialOverlayState] =
    useState<Overlay | null>(null);
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);

  const selectedOverlay = overlays.find((o) => o.id === selectedId);

  useEffect(() => {
    if (selectedOverlay) {
      setInitialOverlayState(JSON.parse(JSON.stringify(selectedOverlay)));
      setHasUnsavedChanges(false);
    } else {
      setInitialOverlayState(null);
      setHasUnsavedChanges(false);
    }
  }, [selectedId]);

  useEffect(() => {
    if (selectedOverlay && initialOverlayState) {
      const hasChanges =
        JSON.stringify(selectedOverlay) !== JSON.stringify(initialOverlayState);
      setHasUnsavedChanges(hasChanges);
    }
  }, [selectedOverlay, initialOverlayState]);

  const handleAddText = () => {
    onCreateOverlay({
      type: "text",
      content: newText,
      position: { x: 50, y: 50 },
      size: { width: 200, height: 50 },
      style: {
        fontSize: 24,
        fontColor: "#ffffff",
        backgroundColor: "rgba(0,0,0,0.7)",
        opacity: 1,
      },
    });
    setNewText("New Text");
  };

  const handleAddImage = () => {
    if (!newImageUrl) return;
    onCreateOverlay({
      type: "image",
      content: newImageUrl,
      position: { x: 50, y: 50 },
      size: { width: 150, height: 150 },
      style: { opacity: 1 },
    });
    setNewImageUrl("");
  };

  const handleSave = () => {
    if (selectedOverlay) {
      onSaveOverlay(selectedOverlay.id, selectedOverlay);
      setInitialOverlayState(JSON.parse(JSON.stringify(selectedOverlay)));
      setHasUnsavedChanges(false);
    }
  };

  const handleBack = () => {
    if (hasUnsavedChanges) {
      setShowUnsavedDialog(true);
    } else {
      onSelectOverlay(null);
    }
  };

  const handleSaveAndClose = () => {
    handleSave();
    setShowUnsavedDialog(false);
    onSelectOverlay(null);
  };

  const handleCloseWithoutSaving = () => {
    if (selectedOverlay && initialOverlayState) {
      onUpdateOverlay(selectedOverlay.id, initialOverlayState);
    }
    setShowUnsavedDialog(false);
    onSelectOverlay(null);
  };

  const bgColor = selectedOverlay?.style?.backgroundColor ?? "rgba(0,0,0,0.7)";
  const bgHex = getHexFromRgba(bgColor);
  const bgOpacity = getOpacityFromColor(bgColor);

  return (
    <>
      <div className="h-full flex flex-col">
        {selectedOverlay ? (
          <Card className="border-primary/20 shadow-lg h-full flex flex-col">
            <CardHeader className="pb-3 pt-4 border-b bg-muted/20 flex-shrink-0">
              <div className="flex items-center justify-between mb-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleBack}
                  className="gap-2 hover:bg-muted"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Layers
                </Button>
                {hasUnsavedChanges && (
                  <Button
                    size="sm"
                    onClick={handleSave}
                    className="gap-2 shadow-sm"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Save Changes
                  </Button>
                )}
              </div>
              <div className="space-y-1">
                <CardTitle className="text-base flex items-center gap-2">
                  <Palette className="h-4 w-4" />
                  Properties
                </CardTitle>
                <CardDescription className="text-xs line-clamp-1">
                  {selectedOverlay.type === "text"
                    ? selectedOverlay.content
                    : "Image Layer"}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 pt-4 flex-1 overflow-y-auto">
              {selectedOverlay.type === "text" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    <Type className="h-4 w-4" /> Content
                  </div>
                  <div className="space-y-2 pl-2 border-l-2 border-muted">
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">
                        Text
                      </Label>
                      <Input
                        value={selectedOverlay.content}
                        onChange={(e) =>
                          onUpdateOverlay(selectedOverlay.id, {
                            content: e.target.value,
                          })
                        }
                        className="h-8"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <Palette className="h-4 w-4" /> Style
                </div>
                <div className="space-y-3 pl-2 border-l-2 border-muted">
                  {selectedOverlay.type === "text" && (
                    <>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label className="text-xs text-muted-foreground">
                            Font Size
                          </Label>
                          <span className="text-xs font-mono">
                            {selectedOverlay.style?.fontSize ?? 16}px
                          </span>
                        </div>
                        <Slider
                          value={[selectedOverlay.style?.fontSize ?? 16]}
                          min={12}
                          max={120}
                          step={1}
                          onValueChange={([value]) =>
                            onUpdateOverlay(selectedOverlay.id, {
                              style: {
                                ...selectedOverlay.style,
                                fontSize: value,
                              },
                            })
                          }
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs text-muted-foreground">
                            Text Color
                          </Label>
                          <div className="flex gap-2">
                            <Input
                              type="color"
                              value={
                                selectedOverlay.style?.fontColor ?? "#ffffff"
                              }
                              onChange={(e) =>
                                onUpdateOverlay(selectedOverlay.id, {
                                  style: {
                                    ...selectedOverlay.style,
                                    fontColor: e.target.value,
                                  },
                                })
                              }
                              className="h-8 w-8 p-0 border-0 rounded-full overflow-hidden cursor-pointer"
                            />
                            <Input
                              value={
                                selectedOverlay.style?.fontColor ?? "#ffffff"
                              }
                              onChange={(e) =>
                                onUpdateOverlay(selectedOverlay.id, {
                                  style: {
                                    ...selectedOverlay.style,
                                    fontColor: e.target.value,
                                  },
                                })
                              }
                              className="h-8 flex-1 text-xs font-mono"
                            />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs text-muted-foreground">
                            Background
                          </Label>
                          <div className="flex gap-2">
                            <Input
                              type="color"
                              value={bgHex}
                              onChange={(e) =>
                                onUpdateOverlay(selectedOverlay.id, {
                                  style: {
                                    ...selectedOverlay.style,
                                    backgroundColor: hexToRgba(
                                      e.target.value,
                                      bgOpacity
                                    ),
                                  },
                                })
                              }
                              className="h-8 w-8 p-0 border-0 rounded-full overflow-hidden cursor-pointer"
                            />
                            <Input
                              value={bgHex}
                              onChange={(e) =>
                                onUpdateOverlay(selectedOverlay.id, {
                                  style: {
                                    ...selectedOverlay.style,
                                    backgroundColor: hexToRgba(
                                      e.target.value,
                                      bgOpacity
                                    ),
                                  },
                                })
                              }
                              className="h-8 flex-1 text-xs font-mono"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <Label className="text-xs text-muted-foreground">
                            Background Opacity
                          </Label>
                          <span className="text-xs font-mono">
                            {Math.round(bgOpacity * 100)}%
                          </span>
                        </div>
                        <Slider
                          value={[bgOpacity * 100]}
                          min={0}
                          max={100}
                          step={1}
                          onValueChange={([value]) =>
                            onUpdateOverlay(selectedOverlay.id, {
                              style: {
                                ...selectedOverlay.style,
                                backgroundColor: hexToRgba(bgHex, value / 100),
                              },
                            })
                          }
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-primary">
                  <Move className="h-4 w-4" /> Position & Size
                </div>
                <div className="grid grid-cols-2 gap-3 pl-2 border-l-2 border-muted">
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">
                      X Position
                    </Label>
                    <Input
                      type="number"
                      value={Math.round(selectedOverlay.position.x)}
                      onChange={(e) =>
                        onUpdateOverlay(selectedOverlay.id, {
                          position: {
                            ...selectedOverlay.position,
                            x: Number(e.target.value),
                          },
                        })
                      }
                      className="h-8"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">
                      Y Position
                    </Label>
                    <Input
                      type="number"
                      value={Math.round(selectedOverlay.position.y)}
                      onChange={(e) =>
                        onUpdateOverlay(selectedOverlay.id, {
                          position: {
                            ...selectedOverlay.position,
                            y: Number(e.target.value),
                          },
                        })
                      }
                      className="h-8"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">
                      Width
                    </Label>
                    <Input
                      type="number"
                      value={Math.round(selectedOverlay.size.width)}
                      readOnly
                      className="h-8 bg-muted text-muted-foreground"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">
                      Height
                    </Label>
                    <Input
                      type="number"
                      value={Math.round(selectedOverlay.size.height)}
                      readOnly
                      className="h-8 bg-muted text-muted-foreground"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="h-full grid grid-rows-[auto_1fr] gap-4">
            {/* ADD NEW OVERLAY */}
            <Card>
              <CardHeader className="pb-3 pt-4">
                <CardTitle className="text-base flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add New Overlay
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="text" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-4">
                    <TabsTrigger value="text" className="text-xs">
                      <Type className="h-3 w-3 mr-2" /> Text
                    </TabsTrigger>
                    <TabsTrigger value="image" className="text-xs">
                      <Image className="h-3 w-3 mr-2" /> Image
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="text" className="space-y-3">
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">
                        Text Content
                      </Label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter text..."
                          value={newText}
                          onChange={(e) => setNewText(e.target.value)}
                          className="h-9"
                        />
                      </div>
                    </div>
                    <Button
                      onClick={handleAddText}
                      className="w-full h-9"
                      size="sm"
                    >
                      Add Text Layer
                    </Button>
                  </TabsContent>

                  <TabsContent value="image" className="space-y-3">
                    <div className="space-y-1">
                      <Label className="text-xs text-muted-foreground">
                        Image URL
                      </Label>
                      <Input
                        placeholder="https://..."
                        value={newImageUrl}
                        onChange={(e) => setNewImageUrl(e.target.value)}
                        className="h-9"
                      />
                    </div>
                    <Button
                      onClick={handleAddImage}
                      className="w-full h-9"
                      size="sm"
                      disabled={!newImageUrl}
                    >
                      Add Image Layer
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* LAYERS LIST */}
            <Card className="flex flex-col min-h-0">
              <CardHeader className="pb-3 pt-4 flex-shrink-0">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layers className="h-4 w-4" />
                  Layers ({overlays.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 flex-1 overflow-y-auto min-h-0">
                {overlays.length === 0 ? (
                  <div className="text-center py-6 text-muted-foreground text-sm border-2 border-dashed rounded-lg">
                    No layers added
                  </div>
                ) : (
                  overlays.map((overlay) => (
                    <div
                      key={overlay.id}
                      onClick={() => onSelectOverlay(overlay.id)}
                      className={`group flex items-center justify-between p-2 rounded-md cursor-pointer transition-all border ${
                        selectedId === overlay.id
                          ? "bg-primary/5 border-primary shadow-sm"
                          : "bg-card border-transparent hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div
                          className={`p-1.5 rounded ${
                            selectedId === overlay.id
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {overlay.type === "text" ? (
                            <Type className="h-3.5 w-3.5" />
                          ) : (
                            <Image className="h-3.5 w-3.5" />
                          )}
                        </div>
                        <span className="text-sm font-medium truncate">
                          {overlay.type === "text"
                            ? overlay.content
                            : "Image Layer"}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteOverlay(overlay.id);
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* UNSAVED CHANGES CONFIRMATION DIALOG */}
      <AlertDialog open={showUnsavedDialog} onOpenChange={setShowUnsavedDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 dark:bg-amber-900/20 rounded-full">
                <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500" />
              </div>
              <div>
                <AlertDialogTitle>Unsaved Changes</AlertDialogTitle>
                <AlertDialogDescription>
                  You have unsaved changes to this overlay. What would you like
                  to do?
                </AlertDialogDescription>
              </div>
            </div>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCloseWithoutSaving}>
              Close Without Saving
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleSaveAndClose}>
              <Save className="h-4 w-4 mr-2" />
              Save and Close
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
