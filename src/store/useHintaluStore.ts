import { create } from 'zustand';

export const CAMERA_PRESETS = {
  "/": { position: [0, 0, 5], target: [0, 0, 0], focusObject: "duck-bridge" },
  "/simulasi": { position: [2, 1, 3], target: [0, 0, 0], focusObject: "dashboard-static" },
  "/produk": { position: [-1.5, 0.5, 2.5], target: [0, 0.2, 0], focusObject: "egg-hero" },
  "/teknologi": { position: [0, 0, 5], target: [0, 0, 0], focusObject: "tech" },
  "/tentang-kami": { position: [0, 0, 5], target: [0, 0, 0], focusObject: "about" },
} as const;

interface HintaluStore {
  scrollProgress: number;
  cameraPreset: keyof typeof CAMERA_PRESETS | string;
  eggInteractive: boolean;
  eggRotation: [number, number, number];
  isModalOpen: boolean;
  selectedPersona: "investor" | "peternak" | "buyer" | null;
  webglError: boolean;
  
  setScrollProgress: (v: number) => void;
  setCameraPreset: (route: string) => void;
  setEggInteractive: (v: boolean) => void;
  openModal: () => void;
  closeModal: () => void;
  selectPersona: (p: HintaluStore["selectedPersona"]) => void;
  setWebglError: (v: boolean) => void;
}

export const useHintaluStore = create<HintaluStore>((set) => ({
  scrollProgress: 0,
  cameraPreset: "/",
  eggInteractive: false,
  eggRotation: [0, 0, 0],
  isModalOpen: false,
  selectedPersona: null,
  webglError: false,

  setScrollProgress: (v) => set({ scrollProgress: v }),
  setCameraPreset: (route) => set({ cameraPreset: route }),
  setEggInteractive: (v) => set({ eggInteractive: v }),
  openModal: () => set({ isModalOpen: true }),
  closeModal: () => set({ isModalOpen: false, selectedPersona: null }),
  selectPersona: (p) => set({ selectedPersona: p }),
  setWebglError: (v) => set({ webglError: v }),
}));
