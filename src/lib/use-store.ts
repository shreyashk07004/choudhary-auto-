"use client";

import { useEffect, useState } from "react";
import { BUSINESS } from "@/config/business";
import type { Car, Enquiry, Settings } from "@/types";
import { getCars, getEnquiries, getSettings, subscribe } from "./store";

/** React bindings for the store. `ready` is false until localStorage has been read (SSR-safe). */
export function useCars(): { cars: Car[]; ready: boolean } {
  const [state, setState] = useState<{ cars: Car[]; ready: boolean }>({ cars: [], ready: false });
  useEffect(() => {
    const load = () => setState({ cars: getCars(), ready: true });
    load();
    return subscribe(load);
  }, []);
  return state;
}

export function useEnquiries(): { enquiries: Enquiry[]; ready: boolean } {
  const [state, setState] = useState<{ enquiries: Enquiry[]; ready: boolean }>({ enquiries: [], ready: false });
  useEffect(() => {
    const load = () => setState({ enquiries: getEnquiries(), ready: true });
    load();
    return subscribe(load);
  }, []);
  return state;
}

export function useSettings(): Settings {
  const [settings, setSettings] = useState<Settings>(BUSINESS);
  useEffect(() => {
    const load = () => setSettings(getSettings());
    load();
    return subscribe(load);
  }, []);
  return settings;
}
