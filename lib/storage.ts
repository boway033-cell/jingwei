import { parseEntry } from "./schema";
import { entryKey, type Entry, type Kind } from "./types";

export interface AiSettings {
  providerId: string;
  baseUrl: string;
  model: string;
  embeddingModel: string;
  apiKey: string;
  useEnv: boolean;
}

export const defaultSettings: AiSettings = {
  providerId: "openai",
  baseUrl: "https://api.openai.com/v1",
  model: "gpt-4o-mini",
  embeddingModel: "",
  apiKey: "",
  useEnv: false,
};

export interface LibraryState {
  version: 1;
  overrides: Record<string, Entry>;
  updatedAt: string;
}

export interface EmbeddingIndex {
  model: string;
  stamp: string;
  vectors: Record<string, number[]>;
}

const SETTINGS_KEY = "jingwei.settings.v1";
const LIBRARY_KEY = "jingwei.library.v1";
const EMBEDDINGS_KEY = "jingwei.embeddings.v1";
const CHAT_KEY = "jingwei.chat.v1";

export const emptyLibrary = (): LibraryState => ({
  version: 1,
  overrides: {},
  updatedAt: new Date(0).toISOString(),
});

function readJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

const SETTINGS_EVENT = "jingwei-settings-change";
const LIBRARY_EVENT = "jingwei-library-change";
const EMBEDDINGS_EVENT = "jingwei-embeddings-change";
const CHAT_EVENT = "jingwei-chat-change";

const serverLibrary: LibraryState = { version: 1, overrides: {}, updatedAt: "" };
const serverChat: StoredMessage[] = [];

let settingsCache: { raw: string | null; value: AiSettings } = { raw: null, value: defaultSettings };
let libraryCache: { raw: string | null; value: LibraryState } = { raw: null, value: serverLibrary };
let chatCache: { raw: string | null; value: StoredMessage[] } = { raw: null, value: serverChat };

function emit(name: string) {
  window.dispatchEvent(new Event(name));
}

function listen(name: string, onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener(name, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(name, handler);
    window.removeEventListener("storage", handler);
  };
}

export function loadSettings(): AiSettings {
  const saved = readJson<Partial<AiSettings>>(SETTINGS_KEY);
  return { ...defaultSettings, ...saved, apiKey: saved?.apiKey ?? "" };
}

export function getSettingsSnapshot(): AiSettings {
  const raw = window.localStorage.getItem(SETTINGS_KEY);
  if (settingsCache.raw === raw) return settingsCache.value;
  const value = raw ? loadSettings() : defaultSettings;
  settingsCache = { raw, value };
  return value;
}

export function getSettingsServerSnapshot(): AiSettings {
  return defaultSettings;
}

export function subscribeSettings(onStoreChange: () => void) {
  return listen(SETTINGS_EVENT, onStoreChange);
}

export function saveSettings(settings: AiSettings) {
  const raw = JSON.stringify(settings);
  window.localStorage.setItem(SETTINGS_KEY, raw);
  settingsCache = { raw, value: settings };
  emit(SETTINGS_EVENT);
}

export function loadLibrary(): LibraryState {
  const saved = readJson<LibraryState>(LIBRARY_KEY);
  if (!saved || saved.version !== 1 || !saved.overrides) return emptyLibrary();
  const overrides: Record<string, Entry> = {};
  for (const [key, value] of Object.entries(saved.overrides)) {
    const parsed = parseEntry(value);
    if (parsed.entry) overrides[key] = { ...parsed.entry, local: true, updatedAt: value.updatedAt };
  }
  return { version: 1, overrides, updatedAt: saved.updatedAt || new Date(0).toISOString() };
}

export function getLibrarySnapshot(): LibraryState {
  const raw = window.localStorage.getItem(LIBRARY_KEY);
  if (libraryCache.raw === raw) return libraryCache.value;
  if (!raw) {
    libraryCache = { raw, value: serverLibrary };
    return serverLibrary;
  }
  const value = loadLibrary();
  libraryCache = { raw, value };
  return value;
}

export function getLibraryServerSnapshot(): LibraryState {
  return serverLibrary;
}

export function subscribeLibrary(onStoreChange: () => void) {
  return listen(LIBRARY_EVENT, onStoreChange);
}

export function saveLibrary(library: LibraryState) {
  const raw = JSON.stringify(library);
  window.localStorage.setItem(LIBRARY_KEY, raw);
  libraryCache = { raw, value: library };
  emit(LIBRARY_EVENT);
}

export function mergeCorpus(seed: Entry[], library: LibraryState): Entry[] {
  const map = new Map(seed.map((entry) => [entryKey(entry.kind, entry.slug), entry]));
  for (const [key, entry] of Object.entries(library.overrides)) {
    map.set(key, { ...entry, local: true });
  }
  return [...map.values()];
}

export function hasSeedOverride(library: LibraryState, kind: Kind, slug: string, seedSlugs: Set<string>) {
  return seedSlugs.has(entryKey(kind, slug)) && Boolean(library.overrides[entryKey(kind, slug)]);
}

export function loadEmbeddings(): EmbeddingIndex | null {
  const saved = readJson<EmbeddingIndex>(EMBEDDINGS_KEY);
  if (!saved?.model || !saved.stamp || !saved.vectors) return null;
  return saved;
}

export function saveEmbeddings(index: EmbeddingIndex) {
  writeJson(EMBEDDINGS_KEY, index);
  emit(EMBEDDINGS_EVENT);
}

export function clearEmbeddings() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(EMBEDDINGS_KEY);
  emit(EMBEDDINGS_EVENT);
}

export function getEmbeddingModelSnapshot(): string {
  return loadEmbeddings()?.model ?? "";
}

export function subscribeEmbeddings(onStoreChange: () => void) {
  return listen(EMBEDDINGS_EVENT, onStoreChange);
}

export interface StoredMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: { kind: Kind; slug: string; note: string }[];
  beyondCorpus?: boolean;
  beyondNote?: string;
  error?: string;
}

export function getChatSnapshot(): StoredMessage[] {
  const raw = window.sessionStorage.getItem(CHAT_KEY);
  if (chatCache.raw === raw) return chatCache.value;
  if (!raw) {
    chatCache = { raw, value: serverChat };
    return serverChat;
  }
  try {
    const parsed = JSON.parse(raw) as StoredMessage[];
    const value = Array.isArray(parsed) ? parsed : serverChat;
    chatCache = { raw, value };
    return value;
  } catch {
    chatCache = { raw, value: serverChat };
    return serverChat;
  }
}

export function getChatServerSnapshot(): StoredMessage[] {
  return serverChat;
}

export function subscribeChat(onStoreChange: () => void) {
  return listen(CHAT_EVENT, onStoreChange);
}

export function saveChat(messages: StoredMessage[]) {
  const value = messages.slice(-40);
  const raw = JSON.stringify(value);
  window.sessionStorage.setItem(CHAT_KEY, raw);
  chatCache = { raw, value };
  emit(CHAT_EVENT);
}

export function clearChat() {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(CHAT_KEY);
  chatCache = { raw: null, value: serverChat };
  emit(CHAT_EVENT);
}
