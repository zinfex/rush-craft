import { create } from "zustand";

export type BlockType = "grass" | "monster" | "lava";

export interface Block {
  id: number;
  type: BlockType;
  position: [number, number, number];
}

export interface GameState {
  score: number;
  isPlaying: boolean;
  isGameOver: boolean;
  blocks: Block[];
  playerPosition: [number, number, number];
  playerAction: "idle" | "walking" | "attacking" | "jumping";
  blockIndex: number;
  actionPerformed: "jump" | "attack" | null;
  clearedBlocks: Set<number>;
  gameOverReason: string | null;
  incrementScore: () => void;
  setGameOver: (reason?: string | null) => void;
  resetGame: () => void;
  addBlock: (block: Block) => void;
  removeBlock: (id: number) => void;
  setPlayerAction: (
    action: "idle" | "walking" | "attacking" | "jumping",
  ) => void;
  setActionPerformed: (action: "jump" | "attack" | null) => void;
  advance: () => void;
  jump: () => void;
}

const randomBlockType = (): BlockType => {
  const r = Math.random();
  if (r < 0.7) return "grass";
  if (r < 0.85) return "monster";
  return "lava";
};

export const useGameStore = create<GameState>((set, get) => ({
  score: 0,
  isPlaying: true,
  isGameOver: false,
  gameOverReason: null,
  blocks: [],
  playerPosition: [0, 0, 0],
  playerAction: "idle",
  blockIndex: 0,
  actionPerformed: null,
  clearedBlocks: new Set<number>(),
  incrementScore: () => set((state) => ({ score: state.score + 1 })),

  setGameOver: (reason: string | null = null) =>
    set({ isPlaying: false, isGameOver: true, gameOverReason: reason }),
  resetGame: () => {
    const initialBlocks: Block[] = Array.from({ length: 10 }, (_, i) => ({
      id: i,
      type: randomBlockType(),
      position: [i, 0, 0],
    }));
    return set({
      score: 0,
      isPlaying: true,
      isGameOver: false,
      gameOverReason: null,
      blocks: initialBlocks,
      playerPosition: [0, 0, 0],
      playerAction: "idle",
      blockIndex: 0,
      actionPerformed: null,
      clearedBlocks: new Set<number>(),
    });
  },
  addBlock: (block) => set((state) => ({ blocks: [...state.blocks, block] })),
  removeBlock: (id) =>
    set((state) => ({ blocks: state.blocks.filter((b) => b.id !== id) })),
  setPlayerAction: (action) => set({ playerAction: action }),
  setActionPerformed: (action) => {
    if (action === "attack") {
      const state = get();
      const nextIndex = state.blockIndex + 1;
      const nextBlock = state.blocks.find((b) => b.id === nextIndex);
      if (nextBlock && nextBlock.type === "monster") {
        const nextCleared = new Set(state.clearedBlocks);
        nextCleared.add(nextIndex);
        set({ clearedBlocks: nextCleared, actionPerformed: action });
        return;
      }
    }
    set({ actionPerformed: action });
  },
  advance: () => {
    const state = get();
    const nextIndex = state.blockIndex + 1;
    const nextBlock = state.blocks.find((b) => b.id === nextIndex);
    if (!nextBlock) return;

    if (nextBlock.type === "lava") {
      get().setGameOver("lava");
      return;
    }

    if (nextBlock.type === "monster" && !state.clearedBlocks.has(nextIndex)) {
      get().setGameOver("monster");
      return;
    }

    set((state) => ({
      blockIndex: nextIndex,
      playerPosition: [nextIndex, 0, 0],
      score: state.score + 1,
      actionPerformed: null,
    }));

    const maxId = Math.max(...state.blocks.map((b) => b.id));
    const VIEW_DISTANCE = 20;
    const HISTORY_DISTANCE = 12;

    if (maxId < nextIndex + VIEW_DISTANCE) {
      for (let i = maxId + 1; i <= nextIndex + VIEW_DISTANCE; i++) {
        get().addBlock({
          id: i,
          type: randomBlockType(),
          position: [i, 0, 0],
        });
      }
    }

    set((state) => ({
      blocks: state.blocks.filter(
        (b) =>
          b.id >= nextIndex - HISTORY_DISTANCE &&
          b.id <= nextIndex + VIEW_DISTANCE,
      ),
    }));
  },
  jump: () => {
    const state = get();
    const nextIndex = state.blockIndex + 1;
    const nextBlock = state.blocks.find((b) => b.id === nextIndex);

    if (!nextBlock || nextBlock.type !== "lava") {
      return;
    }

    const jumpTo = state.blockIndex + 2;
    set((state) => ({
      blockIndex: jumpTo,
      playerPosition: [jumpTo, 0, 0],
      score: state.score + 1,
      actionPerformed: null,
    }));

    // add new blocks if needed
    const maxId = Math.max(...state.blocks.map((b) => b.id));
    const VIEW_DISTANCE = 20;
    const HISTORY_DISTANCE = 12;

    if (maxId < jumpTo + VIEW_DISTANCE) {
      for (let i = maxId + 1; i <= jumpTo + VIEW_DISTANCE; i++) {
        get().addBlock({
          id: i,
          type: randomBlockType(),
          position: [i, 0, 0],
        });
      }
    }

    set((state) => ({
      blocks: state.blocks.filter(
        (b) =>
          b.id >= jumpTo - HISTORY_DISTANCE && b.id <= jumpTo + VIEW_DISTANCE,
      ),
    }));
  },
}));
