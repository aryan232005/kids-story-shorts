// 3D films, one per episode id. Add a new one here (see src/kit3d and HOW-TO-3D.md).
import type { Movie3D } from "../kit3d/movie";
import e32 from "./e32";
import e33 from "./e33";
import x17 from "./x17";
import x18 from "./x18";
import e34 from "./e34";

export const movies: Record<string, Movie3D> = { e32, e33, x17, x18, e34 };
