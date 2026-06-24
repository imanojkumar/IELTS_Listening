'use client';

import * as React from 'react';

export interface AudioPlayerState {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  playing: boolean;
  duration: number;
  currentTime: number;
  rate: number;
  ready: boolean;
  error: boolean;
  toggle: () => void;
  seek: (time: number) => void;
  skip: (delta: number) => void;
  setRate: (rate: number) => void;
}

/** Wraps a single <audio> element with React state for the sticky player. */
export function useAudioPlayer(): AudioPlayerState {
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = React.useState(false);
  const [duration, setDuration] = React.useState(0);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [rate, setRateState] = React.useState(1);
  const [ready, setReady] = React.useState(false);
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const onLoaded = () => {
      setDuration(el.duration || 0);
      setReady(true);
    };
    const onTime = () => setCurrentTime(el.currentTime);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);
    const onError = () => {
      setError(true);
      setReady(false);
    };

    el.addEventListener('loadedmetadata', onLoaded);
    el.addEventListener('timeupdate', onTime);
    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);
    el.addEventListener('ended', onEnded);
    el.addEventListener('error', onError);

    return () => {
      el.removeEventListener('loadedmetadata', onLoaded);
      el.removeEventListener('timeupdate', onTime);
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('ended', onEnded);
      el.removeEventListener('error', onError);
    };
  }, []);

  const toggle = React.useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => setError(true));
    else el.pause();
  }, []);

  const seek = React.useCallback((time: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.min(Math.max(time, 0), el.duration || time);
    setCurrentTime(el.currentTime);
  }, []);

  const skip = React.useCallback((delta: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.min(Math.max(el.currentTime + delta, 0), el.duration || 0);
    setCurrentTime(el.currentTime);
  }, []);

  const setRate = React.useCallback((r: number) => {
    const el = audioRef.current;
    if (el) el.playbackRate = r;
    setRateState(r);
  }, []);

  return {
    audioRef,
    playing,
    duration,
    currentTime,
    rate,
    ready,
    error,
    toggle,
    seek,
    skip,
    setRate,
  };
}
