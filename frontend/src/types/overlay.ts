export interface Overlay {
  id: string;
  type: 'text' | 'image';
  content: string;
  position: {
    x: number;
    y: number;
  };
  size: {
    width: number;
    height: number;
  };
  style?: {
    fontSize?: number;
    fontColor?: string;
    backgroundColor?: string;
    opacity?: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface StreamSettings {
  url: string;
  isPlaying: boolean;
}
