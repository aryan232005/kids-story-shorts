// Registry of every episode. Add one import + one entry per new episode.
import type { EpisodeDef } from "../kit";
import e01 from "./e01";
import e02 from "./e02";

export const episodes: Record<string, EpisodeDef> = { e01, e02 };
