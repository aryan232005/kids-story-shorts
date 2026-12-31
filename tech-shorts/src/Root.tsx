import React from "react";
import { Composition } from "remotion";
import { episodes } from "./ep";
import scriptsJson from "./scripts.json";
import { EpisodeVideo, VerticalVideo, Sheet, dims, durationOf, sheetSize } from "./kit/Episode";
import { Logo, Banner } from "./brand/Brand";
import { Thumbnail } from "./kit/thumb";
import { movies } from "./ep3d";
import { MovieVideo, movieFrames, FPS3D } from "./kit3d/Video";
import { Intro, INTRO_FRAMES } from "./brand/Intro";

// Props must stay JSON (Remotion serializes them), so compositions get the episode id and look it up here.
const Video: React.FC<{ ep: string }> = ({ ep }) => <EpisodeVideo def={episodes[ep]} />;
const Vertical: React.FC<{ ep: string }> = ({ ep }) => <VerticalVideo def={episodes[ep]} title={(scriptsJson as Record<string, { title: string }>)[ep]?.title ?? ep} />;
const Film3D: React.FC<{ ep: string; captions: boolean; at: number[]; res: number }> = ({ ep, captions, at, res }) => <MovieVideo def={movies[ep]} captions={captions} at={at} res={res} />;
const ThumbOf: React.FC<{ ep: string; frame: number }> = ({ ep }) => <Thumbnail def={episodes[ep]} />;
const SheetOf: React.FC<{ ep: string; count: number }> = ({ ep, count }) => <Sheet def={episodes[ep]} count={count} />;

const scripts = scriptsJson as Record<string, { slug: string; title: string; lines: string[] }>;
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "untitled";

// Composition ids: "<ep>-<slug>" (the video, 1080x1920 @ 60fps, or 1920x1080 for wide episodes) and "sheet-<ep>" (contact sheet).
export const Root: React.FC = () => (
  <>
    <Composition id="brand-logo" component={Logo} durationInFrames={1} fps={60} width={800} height={800} />
    <Composition id="brand-intro" component={Intro} durationInFrames={INTRO_FRAMES} fps={60} width={1920} height={1080} />
    <Composition id="brand-banner" component={Banner} durationInFrames={1} fps={60} width={2560} height={1440} />
    {/* 3D films (src/ep3d): "<ep>-3d". `at` = list of seconds, for contact sheets (scripts/sheet3d.mjs). */}
    {Object.values(movies).map((m) => (
      <Composition key={m.id} id={`${m.id}-3d`} component={Film3D} durationInFrames={movieFrames(m)} fps={FPS3D} {...dims(m)} defaultProps={{ ep: m.id, captions: true, at: [] as number[], res: 1 }}
        calculateMetadata={({ props }) => (props.at.length ? { durationInFrames: props.at.length } : {})} />
    ))}
    {Object.values(episodes).map((def) => (
      <React.Fragment key={def.id}>
        <Composition id={`${def.id}-${slugify(scripts[def.id]?.slug ?? "untitled")}`} component={Video}
          durationInFrames={durationOf(def.timing)} fps={60} {...dims(def)} defaultProps={{ ep: def.id }} />
        <Composition id={`thumb-${def.id}`} component={ThumbOf} durationInFrames={durationOf(def.timing)} fps={60} {...dims(def)} defaultProps={{ ep: def.id, frame: def.thumb?.frame ?? 0 }} />
        {def.wide && <Composition id={`${def.id}-vertical`} component={Vertical} durationInFrames={durationOf(def.timing)} fps={60} width={1080} height={1920} defaultProps={{ ep: def.id }} />}
        <Composition id={`sheet-${def.id}`} component={SheetOf} durationInFrames={durationOf(def.timing)} fps={60} {...sheetSize(36, def.wide)}
          defaultProps={{ ep: def.id, count: 36 }}
          calculateMetadata={({ props }) => sheetSize(props.count, episodes[props.ep]?.wide)} />
      </React.Fragment>
    ))}
  </>
);
