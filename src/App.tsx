import { useState } from 'react';
import './App.css';
import { FeelingsWheel } from './components/FeelingsWheel';
import type { EmotionNode } from './lib/types';

function App() {
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionNode | null>(null);
  return (
    <>
      <FeelingsWheel
        selection={true}
        selectedEmotion={selectedEmotion}
        onSelectEmotion={(emotion) => {
          setSelectedEmotion(emotion)
        }}
      />
    </>
  )
}

export default App
