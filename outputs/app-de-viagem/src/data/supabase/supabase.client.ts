import { createClient } from "@supabase/supabase-js";
import type { PlaceRow } from "../../domain/places/place.types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const hasSupabaseConfig = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = hasSupabaseConfig
  ? createClient<{ public: { Tables: { places: { Row: PlaceRow } } } }>(
      supabaseUrl,
      supabaseAnonKey,
    )
  : null;

