import React from 'react';
import { REFLECTION_OPTIONS, REFLECTION_QUESTION } from '../data/gameData.js';

export default function ReflectionCheck({ selectedId, onSelect }) {
  const selectedOption = REFLECTION_OPTIONS.find((opt) => opt.id === selectedId) || null;

  return (
    <section className="reflection-card glass-card" aria-labelledby="reflection-heading">
      <div className="reflection-eyebrow">선택형 체크 · 점수·엔딩에 반영되지 않아요</div>
      <h3 id="reflection-heading" className="section-heading">
        게임 밖 최근 한 달과 맞닿는 부분이 있었나요?
      </h3>
      <p className="reflection-question">{REFLECTION_QUESTION}</p>

      <div className="reflection-options" role="group" aria-label="최근 한 달 돌아보기 선택지">
        {REFLECTION_OPTIONS.map((opt) => {
          const isSelected = selectedId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={`reflection-opt-btn${isSelected ? ' is-selected' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(opt.id)}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {selectedOption && (
        <div className="reflection-note" aria-live="polite">
          {selectedOption.note}
        </div>
      )}
    </section>
  );
}
