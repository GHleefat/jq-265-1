import React from 'react';
import type { Character as CharacterType } from '@/store/typewriter';

interface TypeCharProps {
  character: CharacterType;
  isLatest: boolean;
}

export const TypeChar: React.FC<TypeCharProps> = ({ character, isLatest }) => {
  const colorClass = character.color === 'red' ? 'text-ink-red' : 'text-ink-black';
  const animClass = isLatest ? 'animate-type-strike' : '';

  return (
    <span
      className={`inline-block font-typewriter ${colorClass} ${animClass} ink-spread ink-faded`}
      style={{
        letterSpacing: '0.02em',
      }}
    >
      {character.value === ' ' ? '\u00A0' : character.value}
    </span>
  );
};
