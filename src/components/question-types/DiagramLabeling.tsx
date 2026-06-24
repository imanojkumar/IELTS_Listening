'use client';
import { LabelingBlock } from './LabelingBlock';
import type { DiagramLabelingBlock } from '@/types';

export function DiagramLabeling({ block }: { block: DiagramLabelingBlock }) {
  return <LabelingBlock block={block} />;
}
