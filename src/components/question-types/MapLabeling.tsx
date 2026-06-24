'use client';
import { LabelingBlock } from './LabelingBlock';
import type { MapLabelingBlock } from '@/types';

export function MapLabeling({ block }: { block: MapLabelingBlock }) {
  return <LabelingBlock block={block} />;
}
