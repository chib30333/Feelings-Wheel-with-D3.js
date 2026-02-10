export interface EmotionNode {
    id: string,
    name: string,
    color?: string,
    description?: string,
    experience?: string,
    children?: EmotionNode[],
    emoji?: string
}

export interface FeelingsWheelProps {
  selection: boolean;
  selectedEmotion: EmotionNode | null;
  onSelectEmotion: (emotion: EmotionNode) => void;
}