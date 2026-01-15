import { Overlay } from "@/types/overlay";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const STORAGE_KEY = "livestream_overlays";

const generateId = () => Math.random().toString(36).substr(2, 9);

const localStorageApi = {
  getAll(): Overlay[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  save(overlays: Overlay[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(overlays));
  },

  create(overlay: Omit<Overlay, "id" | "createdAt" | "updatedAt">): Overlay {
    const overlays = this.getAll();
    const newOverlay: Overlay = {
      ...overlay,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    overlays.push(newOverlay);
    this.save(overlays);
    return newOverlay;
  },

  update(id: string, updates: Partial<Overlay>): Overlay | null {
    const overlays = this.getAll();
    const index = overlays.findIndex((o) => o.id === id);
    if (index === -1) return null;
    overlays[index] = {
      ...overlays[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.save(overlays);
    return overlays[index];
  },

  delete(id: string): boolean {
    const overlays = this.getAll();
    const filtered = overlays.filter((o) => o.id !== id);
    if (filtered.length === overlays.length) return false;
    this.save(filtered);
    return true;
  },
};

let useLocalStorage = false;

async function checkBackend(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      method: "GET",
      signal: AbortSignal.timeout(2000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export const overlayApi = {
  async getAll(): Promise<Overlay[]> {
    const backendAvailable = await checkBackend();

    if (!backendAvailable) {
      useLocalStorage = true;
      return localStorageApi.getAll();
    }

    const response = await fetch(`${API_BASE_URL}/api/overlays`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch overlays: ${response.statusText}`);
    }

    const overlays = await response.json();

    return overlays;
  },

  async create(
    overlay: Omit<Overlay, "id" | "createdAt" | "updatedAt">
  ): Promise<Overlay> {
    if (useLocalStorage) {
      return localStorageApi.create(overlay);
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/overlays`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(overlay),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `Failed to create overlay: ${response.statusText}`
        );
      }

      return response.json();
    } catch (error) {
      if (error instanceof TypeError && error.message.includes("fetch")) {
        console.warn("Backend unreachable, falling back to local storage");
        useLocalStorage = true;
        return localStorageApi.create(overlay);
      }
      throw error;
    }
  },

  async update(id: string, updates: Partial<Overlay>): Promise<Overlay> {
    if (useLocalStorage) {
      const result = localStorageApi.update(id, updates);
      if (!result) throw new Error("Overlay not found");
      return result;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/overlays/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `Failed to update overlay: ${response.statusText}`
        );
      }

      return response.json();
    } catch (error) {
      if (error instanceof TypeError && error.message.includes("fetch")) {
        console.warn("Backend unreachable, falling back to local storage");
        useLocalStorage = true;
        const result = localStorageApi.update(id, updates);
        if (!result) throw new Error("Overlay not found in local storage");
        return result;
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    if (useLocalStorage) {
      localStorageApi.delete(id);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/overlays/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `Failed to delete overlay: ${response.statusText}`
        );
      }
    } catch (error) {
      if (error instanceof TypeError && error.message.includes("fetch")) {
        console.warn("Backend unreachable, falling back to local storage");
        useLocalStorage = true;
        localStorageApi.delete(id);
        return;
      }
      throw error;
    }
  },

  async healthCheck(): Promise<boolean> {
    return checkBackend();
  },
};
