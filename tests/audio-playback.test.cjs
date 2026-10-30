const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");
const { ref } = require("vue");
const { createPinia } = require("pinia");

// Supply Nuxt's auto-imported ref while exercising the real Pinia store.
const filename = path.resolve(__dirname, "../src/shared/lib/audio-playback.ts");
const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const moduleContext = { exports: {} };
vm.runInNewContext(compiled, {
  module: moduleContext, exports: moduleContext.exports, require, ref,
}, { filename });
const { useAudioPlaybackStore, formatAudioTime } = moduleContext.exports;

class Media extends EventTarget {
  paused = true;
  ended = false;
  currentTime = 0;
  duration = NaN;
  volume = 1;
  sourceChanges = [];
  _src = "";
  get src() { return this._src; }
  set src(value) {
    this._src = value;
    this.sourceChanges.push(value);
    this.currentTime = 0;
    this.duration = NaN;
    this.ended = false;
  }
  async play() {
    this.duration = 60;
    this.paused = false;
    this.ended = false;
    this.dispatchEvent(new Event("loadedmetadata"));
    this.dispatchEvent(new Event("play"));
  }
  pause() { this.paused = true; this.dispatchEvent(new Event("pause")); }
  removeAttribute(name) { if (name === "src") this._src = ""; }
  load() {
    this.currentTime = 0;
    this.duration = NaN;
    this.ended = false;
    this.dispatchEvent(new Event("emptied"));
  }
  advance(time) { this.currentTime = time; this.dispatchEvent(new Event("timeupdate")); }
  finish() {
    this.currentTime = this.duration;
    this.ended = true;
    this.paused = true;
    this.dispatchEvent(new Event("ended"));
  }
}
const first = { src: "/first.mp3", title: "First stop" };
const second = { src: "/second.mp3", title: "Second stop" };
function setup() {
  const pinia = createPinia();
  const store = useAudioPlaybackStore(pinia);
  const media = new Media();
  const disconnect = store.attachPlayer(media);
  return { store, media, pinia, disconnect };
}

test("new controls share playback and resume without reloading the source", async () => {
  const { store, media, pinia } = setup();
  await store.play(first);
  media.advance(13);
  const reopenedControls = useAudioPlaybackStore(pinia);
  assert.equal(reopenedControls.currentTime, 13);
  assert.equal(reopenedControls.isPlaying, true);
  await reopenedControls.toggle(first);
  assert.equal(store.isPlaying, false);
  await reopenedControls.toggle(first);
  assert.equal(store.currentTime, 13);
  assert.equal(media.sourceChanges.length, 1);
  assert.equal(store.isPlaying, true);
});

test("starting another stop replaces the current recording on the same element", async () => {
  const { store, media } = setup();
  await store.play(first);
  media.advance(20);
  await store.play(second);
  assert.equal(store.activeTrack.src, second.src);
  assert.equal(media.src, second.src);
  assert.equal(store.currentTime, 0);
  assert.equal(media.sourceChanges.length, 2);
  assert.equal(store.isPlaying, true);
});

test("the recording ending clears the persistent player", async () => {
  const { store, media } = setup();
  await store.play(first);
  media.finish();
  assert.equal(store.activeTrack, null);
  assert.equal(store.isPlaying, false);
  assert.equal(store.currentTime, 0);
  assert.equal(media.src, "");
});

test("stop wins over an outstanding play request", async () => {
  const { store, media } = setup();
  let rejectPlay;
  media.play = () => new Promise((_, reject) => { rejectPlay = reject; });
  const pending = store.play(first);
  store.stop();
  rejectPlay(new Error("play interrupted"));
  await pending;
  assert.equal(store.activeTrack, null);
  assert.equal(store.isPlaying, false);
  assert.equal(store.errorMessage, "");
});

test("playback failures are recoverable and do not become unhandled rejections", async () => {
  const { store, media } = setup();
  media.play = async () => { throw new Error("unavailable audio"); };
  await store.play(first);
  assert.equal(store.isPlaying, false);
  assert.ok(store.errorMessage);
  media.play = Media.prototype.play;
  await store.toggle(first);
  assert.equal(store.errorMessage, "");
  assert.equal(store.isPlaying, true);
});

test("seek and volume controls keep their shared state within valid bounds", async () => {
  const { store, media } = setup();
  await store.play(first);
  store.seek(100);
  assert.equal(media.currentTime, 60);
  store.seek(-10);
  assert.equal(media.currentTime, 0);
  store.setVolume(0.4);
  store.toggleMute();
  assert.equal(media.volume, 0);
  store.toggleMute();
  assert.equal(media.volume, 0.4);
  assert.equal(formatAudioTime(NaN), "00:00");
  assert.equal(formatAudioTime(65.2), "01:05");
});

test("application disposal releases playback and independent app stores stay isolated", async () => {
  const { store, media, disconnect } = setup();
  const otherApp = useAudioPlaybackStore(createPinia());
  await store.play(first);
  assert.equal(otherApp.activeTrack, null);
  disconnect();
  media.advance(40);
  assert.equal(store.activeTrack, null);
  assert.equal(store.currentTime, 0);
  assert.equal(media.paused, true);
});
