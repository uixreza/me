/* eslint-disable */
import { create } from "zustand";

type PlayerState = {
  currentSong: string | null;
  isPlaying: boolean;
  audio: HTMLAudioElement | null;
  play: (songUrl?: string) => void;
  pause: () => void;
  togglePlay: () => void;
  setVolume: (volume: number) => void;
};

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentSong: null,
  isPlaying: false,
  audio: null,

  play: (songUrl) => {
    const { audio, currentSong } = get();

    // If a new song is selected
    if (songUrl && songUrl !== currentSong) {
      if (audio) {
        audio.pause();
      }

      const newAudio = new Audio(songUrl);

      // ✅ When song finishes, update state to hide controller
      newAudio.addEventListener("ended", () => {
        set({ isPlaying: false });
      });

      newAudio.play();
      set({ currentSong: songUrl, isPlaying: true, audio: newAudio });
    } else {
      if (audio) {
        audio.play();
        set({ isPlaying: true });
      }
    }
  },

  pause: () => {
    const { audio } = get();
    if (audio) {
      audio.pause();
      set({ isPlaying: false });
    }
  },

  togglePlay: () => {
    const { isPlaying, play, pause, currentSong } = get();
    if (!currentSong) {
      play("/assets/sound/song.mp3");
    } else {
      isPlaying ? pause() : play();
    }
  },

  setVolume: (volume) => {
    const { audio } = get();
    if (audio) audio.volume = volume;
  },
}));
