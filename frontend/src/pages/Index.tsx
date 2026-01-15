import { useState } from "react";
import { VideoPlayer } from "@/components/VideoPlayer";
import { DraggableOverlay } from "@/components/DraggableOverlay";
import { OverlayPanel } from "@/components/OverlayPanel";
import { useOverlays } from "@/hooks/useOverlays";
import { Loader2, Layers } from "lucide-react";

const DEMO_STREAM = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

const Index = () => {
  const [streamUrl, setStreamUrl] = useState(DEMO_STREAM);
  const [selectedOverlayId, setSelectedOverlayId] = useState<string | null>(
    null
  );
  const {
    overlays,
    isLoading,
    createOverlay,
    updateOverlay,
    updateOverlayLocal,
    deleteOverlay,
  } = useOverlays();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const handleDeleteOverlay = (id: string) => {
    deleteOverlay(id);
    if (selectedOverlayId === id) {
      setSelectedOverlayId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b bg-card shadow-sm z-10 relative">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-lg shadow-inner">
              <Layers className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">
                RTSP Livestream Overlay
              </h1>
              <p className="text-xs text-muted-foreground">
                AI Full Stack Developer
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-6 overflow-hidden flex flex-col">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          <div className="lg:col-span-2 h-[calc(100vh-140px)]">
            <div
              className="relative w-full h-full"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setSelectedOverlayId(null);
                }
              }}
            >
              <VideoPlayer
                streamUrl={streamUrl}
                onStreamUrlChange={setStreamUrl}
              >
                {overlays.map((overlay) => (
                  <DraggableOverlay
                    key={overlay.id}
                    overlay={overlay}
                    isSelected={selectedOverlayId === overlay.id}
                    onSelect={() => setSelectedOverlayId(overlay.id)}
                    onUpdate={(updates) => updateOverlay(overlay.id, updates)}
                    onDelete={() => handleDeleteOverlay(overlay.id)}
                  />
                ))}
              </VideoPlayer>
            </div>
          </div>

          <div className="lg:col-span-1 h-[calc(100vh-140px)] overflow-hidden">
            <OverlayPanel
              overlays={overlays}
              selectedId={selectedOverlayId}
              onSelectOverlay={setSelectedOverlayId}
              onCreateOverlay={createOverlay}
              onUpdateOverlay={updateOverlayLocal}
              onSaveOverlay={updateOverlay}
              onDeleteOverlay={handleDeleteOverlay}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
