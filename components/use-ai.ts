"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { aiReady } from "@/lib/ai";
import {
  getSettingsServerSnapshot,
  getSettingsSnapshot,
  subscribeSettings,
} from "@/lib/storage";

export interface EnvStatus {
  envConfigured: boolean;
  envModel: string | null;
  envBaseUrl: string | null;
  envEmbeddingModel: string | null;
}

const emptyEnv: EnvStatus = {
  envConfigured: false,
  envModel: null,
  envBaseUrl: null,
  envEmbeddingModel: null,
};

export function useAiStatus() {
  const settings = useSyncExternalStore(subscribeSettings, getSettingsSnapshot, getSettingsServerSnapshot);
  const [env, setEnv] = useState<EnvStatus>(emptyEnv);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/ai/status")
      .then((response) => response.json() as Promise<EnvStatus>)
      .then((data) => {
        if (!cancelled) setEnv({ ...emptyEnv, ...data });
      })
      .catch(() => {
        if (!cancelled) setEnv(emptyEnv);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    settings,
    env,
    ready: true,
    configured: aiReady(settings, env.envConfigured),
    call: { settings, envActive: env.envConfigured },
  };
}
