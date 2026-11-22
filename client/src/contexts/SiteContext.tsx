import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CONTENT, type Content, type Lang } from "@/data/content";
import type { SpriteStyle } from "@/data/sprites";

export type Theme = "light" | "dark";
export type SoundCue = "blip" | "open" | "close" | "toggle";

interface SiteContextValue {
  lang: Lang;
  content: Content;
  dir: "rtl" | "ltr";
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  toggleTheme: () => void;
  sound: boolean;
  toggleSound: () => void;
  play: (cue?: SoundCue) => void;
  character: SpriteStyle;
  setCharacter: (style: SpriteStyle) => void;
}

const SiteContext = createContext<SiteContextValue | undefined>(undefined);

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw && (allowed as readonly string[]).includes(raw)) return raw as T;
  } catch {
    /* storage unavailable */
  }
  return fallback;
}

function store(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => readStored("lama.lang", ["ar", "en"] as const, "ar"));
  const [theme, setTheme] = useState<Theme>(() => readStored("lama.theme", ["light", "dark"] as const, "light"));
  const [sound, setSound] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem("lama.sound") === "on";
    } catch {
      return false;
    }
  });
  const [character, setCharacterState] = useState<SpriteStyle>(() =>
    readStored("lama.character", ["scarf", "hair"] as const, "scarf"),
  );

  const audioRef = useRef<AudioContext | null>(null);
  const soundRef = useRef(sound);
  soundRef.current = sound;

  const content = CONTENT[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    store("lama.lang", lang);
    document.title = content.meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", content.meta.description);
  }, [lang, dir, content]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    store("lama.theme", theme);
  }, [theme]);

  useEffect(() => {
    store("lama.sound", sound ? "on" : "off");
  }, [sound]);

  useEffect(() => {
    store("lama.character", character);
  }, [character]);

  const play = useCallback((cue: SoundCue = "blip") => {
    if (!soundRef.current) return;
    try {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      if (!audioRef.current) audioRef.current = new Ctor();
      const ctx = audioRef.current;
      if (ctx.state === "suspended") void ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const table: Record<SoundCue, [number, number, number]> = {
        blip: [520, 780, 0.07],
        open: [380, 620, 0.1],
        close: [300, 180, 0.09],
        toggle: [660, 440, 0.06],
      };
      const [from, to, duration] = table[cue];
      osc.type = "square";
      osc.frequency.setValueAtTime(from, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(to, ctx.currentTime + duration);
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      /* audio unavailable */
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState(prev => (prev === "ar" ? "en" : "ar"));
    play("toggle");
  }, [play]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
    play("toggle");
  }, [play]);

  const toggleSound = useCallback(() => {
    setSound(prev => !prev);
  }, []);

  const setCharacter = useCallback(
    (next: SpriteStyle) => {
      setCharacterState(next);
      play("blip");
    },
    [play],
  );

  const value = useMemo<SiteContextValue>(
    () => ({
      lang,
      content,
      dir,
      setLang,
      toggleLang,
      theme,
      toggleTheme,
      sound,
      toggleSound,
      play,
      character,
      setCharacter,
    }),
    [lang, content, dir, setLang, toggleLang, theme, toggleTheme, sound, toggleSound, play, character, setCharacter],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
