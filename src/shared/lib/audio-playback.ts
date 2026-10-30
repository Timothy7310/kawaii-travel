import { defineStore } from "pinia";

export interface AudioTrack {
  src: string;
  title: string;
}

export function formatAudioTime(seconds: number) {
  const value = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;
}

export const useAudioPlaybackStore = defineStore("audio-playback", () => {
  const activeTrack = ref<AudioTrack | null>(null);
  const isPlaying = ref(false);
  const currentTime = ref(0);
  const duration = ref(0);
  const volume = ref(1);
  const errorMessage = ref("");

  // The app-level host owns the element; drawer controls never dispose it.
  let player: HTMLAudioElement | null = null;
  let playRequest = 0;
  let lastVolume = 1;

  function pause() {
    playRequest++;
    player?.pause();
    isPlaying.value = false;
  }

  function stop() {
    pause();
    activeTrack.value = null;
    currentTime.value = 0;
    duration.value = 0;
    errorMessage.value = "";
    if (player) {
      player.removeAttribute("src");
      player.load();
    }
  }

  function attachPlayer(element: HTMLAudioElement) {
    if (player && player !== element) stop();
    player = element;
    element.volume = volume.value;

    const sync = () => {
      if (player !== element) return;
      currentTime.value = Number.isFinite(element.currentTime) ? element.currentTime : 0;
      duration.value = Number.isFinite(element.duration) ? element.duration : 0;
      isPlaying.value = !element.paused && !element.ended;
    };
    const finish = () => {
      if (player === element && element.ended) stop();
    };
    const fail = () => {
      if (player !== element || !activeTrack.value) return;
      isPlaying.value = false;
      errorMessage.value = "Не удалось воспроизвести запись. Попробуйте ещё раз.";
    };
    const events: [keyof HTMLMediaElementEventMap, EventListener][] = [
      ["loadedmetadata", sync], ["durationchange", sync], ["timeupdate", sync],
      ["play", sync], ["pause", sync], ["emptied", sync],
      ["ended", finish], ["error", fail],
    ];
    for (const [name, listener] of events) element.addEventListener(name, listener);

    return () => {
      for (const [name, listener] of events) element.removeEventListener(name, listener);
      if (player === element) {
        stop();
        player = null;
      }
    };
  }

  async function play(track: AudioTrack) {
    const element = player;
    if (!element) {
      errorMessage.value = "Аудиоплеер ещё загружается. Попробуйте ещё раз.";
      return;
    }
    const request = ++playRequest;
    errorMessage.value = "";
    if (activeTrack.value?.src !== track.src) {
      element.pause();
      activeTrack.value = { ...track };
      currentTime.value = 0;
      duration.value = 0;
      element.src = track.src;
    }
    try {
      await element.play();
      if (request === playRequest && player === element) isPlaying.value = !element.paused;
    } catch {
      if (request !== playRequest) return;
      isPlaying.value = false;
      errorMessage.value = "Не удалось воспроизвести запись. Попробуйте ещё раз.";
    }
  }

  async function toggle(track: AudioTrack) {
    if (activeTrack.value?.src === track.src && isPlaying.value) pause();
    else await play(track);
  }

  function seek(seconds: number) {
    if (!player || !activeTrack.value || !duration.value || !Number.isFinite(seconds)) return;
    currentTime.value = Math.min(duration.value, Math.max(0, seconds));
    player.currentTime = currentTime.value;
  }

  function setVolume(value: number) {
    if (!Number.isFinite(value)) return;
    volume.value = Math.min(1, Math.max(0, value));
    if (volume.value > 0) lastVolume = volume.value;
    if (player) player.volume = volume.value;
  }

  function toggleMute() {
    setVolume(volume.value === 0 ? lastVolume : 0);
  }

  return {
    activeTrack, isPlaying, currentTime, duration, volume, errorMessage,
    attachPlayer, play, pause, stop, toggle, seek, setVolume, toggleMute,
  };
});
