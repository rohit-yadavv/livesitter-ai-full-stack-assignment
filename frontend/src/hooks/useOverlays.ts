import { useState, useEffect, useCallback } from "react";
import { Overlay } from "@/types/overlay";
import { overlayApi } from "@/services/overlayApi";

export function useOverlays() {
  const [overlays, setOverlays] = useState<Overlay[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchOverlays = useCallback(async () => {
    try {
      const data = await overlayApi.getAll();
      setOverlays(data);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOverlays();
  }, [fetchOverlays]);

  const createOverlay = async (
    overlay: Omit<Overlay, "id" | "createdAt" | "updatedAt">
  ) => {
    try {
      const newOverlay = await overlayApi.create(overlay);
      setOverlays((prev) => [...prev, newOverlay]);

      return newOverlay;
    } catch (error) {
      throw error;
    }
  };

  const updateOverlay = async (id: string, updates: Partial<Overlay>) => {
    try {
      setOverlays((prev) =>
        prev.map((o) => (o.id === id ? { ...o, ...updates } : o))
      );

      const updated = await overlayApi.update(id, updates);
      setOverlays((prev) => prev.map((o) => (o.id === id ? updated : o)));
      return updated;
    } catch (error) {
      fetchOverlays();

      throw error;
    }
  };

  const updateOverlayLocal = (id: string, updates: Partial<Overlay>) => {
    setOverlays((prev) =>
      prev.map((o) => (o.id === id ? { ...o, ...updates } : o))
    );
  };

  const deleteOverlay = async (id: string) => {
    try {
      await overlayApi.delete(id);
      setOverlays((prev) => prev.filter((o) => o.id !== id));
    } catch (error) {
      console.error("Failed to delete overlay:", error);
      throw error;
    }
  };

  return {
    overlays,
    isLoading,
    createOverlay,
    updateOverlay,
    updateOverlayLocal,
    deleteOverlay,
    refetch: fetchOverlays,
  };
}
