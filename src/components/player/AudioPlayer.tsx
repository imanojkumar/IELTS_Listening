'use client';

import * as React from 'react';
import { Pause, Play, RotateCcw, RotateCw, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn, formatTime, assetPath } from '@/lib/utils';
import type { AudioPlayerState } from '@/hooks/useAudioPlayer';

const RATES = [1, 1.25, 1.5];

/** Sticky audio player that sits directly below the header on the test page. */
export function AudioPlayer({
  src,
  player,
}: {
  src: string;
  player: AudioPlayerState;
}) {
  const { audioRef, playing, duration, currentTime, rate, ready, error, toggle, seek, skip, setRate } =
    player;
  const remaining = Math.max(duration - currentTime, 0);

  return (
    <div className="sticky top-16 z-30 border-b border-border bg-card/95 backdrop-blur-md">
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio ref={audioRef} src={assetPath(src)} preload="metadata" />
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="icon" aria-label="Back 10 seconds" onClick={() => skip(-10)} disabled={!ready}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            aria-label={playing ? 'Pause audio' : 'Play audio'}
            onClick={toggle}
            disabled={!ready}
            className={cn('h-11 w-11 rounded-full', playing && 'animate-pulse-ring')}
          >
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
          </Button>
          <Button variant="ghost" size="icon" aria-label="Forward 10 seconds" onClick={() => skip(10)} disabled={!ready}>
            <RotateCw className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex min-w-[200px] flex-1 items-center gap-3">
          <span className="w-11 text-right font-mono text-xs tabular-nums text-muted-foreground">
            {formatTime(currentTime)}
          </span>
          <Slider
            value={[currentTime]}
            max={duration || 100}
            step={1}
            onValueChange={([v]) => seek(v)}
            disabled={!ready}
            aria-label="Seek audio"
            className="flex-1"
          />
          <span className="w-11 font-mono text-xs tabular-nums text-muted-foreground">
            -{formatTime(remaining)}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-secondary p-0.5">
          {RATES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRate(r)}
              className={cn(
                'rounded-md px-2.5 py-1 text-xs font-semibold transition-colors',
                rate === r ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {r}×
            </button>
          ))}
        </div>

        {error && (
          <span className="flex items-center gap-1.5 text-xs font-medium text-accent">
            <AlertCircle className="h-4 w-4" />
            Add the audio file to <code className="rounded bg-secondary px-1">/public{src}</code>
          </span>
        )}
      </div>
    </div>
  );
}
