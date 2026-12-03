import React, { useState } from 'react';
import { ENDINGS } from '../data/gameData.js';

export default function EndingCollection({ unlockedEndings, currentEndingId = null, endings = ENDINGS }) {
  const [selectedId, setSelectedId] = useState(null);

  const activePreview =
    selectedId && unlockedEndings.includes(selectedId)
      ? endings.find((e) => e.id === selectedId) || null
      : null;

  return (
    <div className="collection-wrap">
      <div className="collection-grid">
        {endings.map((ending) => {
          const unlocked = unlockedEndings.includes(ending.id);
          const isCurrent = currentEndingId === ending.id;
          const isSelected = selectedId === ending.id;

          return (
            <button
              key={ending.id}
              type="button"
              disabled={!unlocked}
              aria-expanded={unlocked ? isSelected : undefined}
              className={`collection-badge${unlocked ? ' unlocked is-clickable' : ''}${isCurrent ? ' is-current' : ''}${isSelected ? ' is-previewing' : ''}`}
              onClick={() => {
                if (!unlocked) return;
                setSelectedId((prev) => (prev === ending.id ? null : ending.id));
              }}
            >
              <span className="collection-icon">{unlocked ? ending.icon : '🔒'}</span>
              <span>{unlocked ? ending.title : '???'}</span>
            </button>
          );
        })}
      </div>

      {activePreview && (
        <div className="collection-preview" aria-live="polite">
          <div className="collection-preview-top">
            <span className="collection-preview-title">
              {activePreview.icon} {activePreview.title}
            </span>
            <span className="collection-preview-sub">{activePreview.subtitle}</span>
          </div>
          <p className="collection-preview-summary">{activePreview.summary}</p>
        </div>
      )}
    </div>
  );
}
