import { create } from "zustand"
import type { PlayerResult } from "../types/quiz"

type RoomState = {
  playerName: string
  roomCode: string
  joined: boolean
  results: PlayerResult[]
  setPlayerName: (name: string) => void
  setRoomCode: (code: string) => void
  join: () => void
  leave: () => void
}

export const useRoomStore = create<RoomState>((set) => ({
  playerName: "Player",
  roomCode: "TOP777",
  joined: false,
  results: [],
  setPlayerName: (playerName) => set({ playerName }),
  setRoomCode: (roomCode) => set({ roomCode }),
  join: () => set({ joined: true }),
  leave: () => set({ joined: false }),
}))
