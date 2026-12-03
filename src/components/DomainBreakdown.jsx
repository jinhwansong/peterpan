import React from 'react';
import { DOMAIN_KEYS, DOMAIN_META } from '../data/gameData.js';

export default function DomainBreakdown({ domainStats }) {
  return (
    <div className="domain-grid">
      {DOMAIN_KEYS.map((key) => {
        const meta = DOMAIN_META[key];
        const stat = domainStats[key];
        const statusClass =
          stat.personal > 0
            ? 'is-mixed'
            : stat.deferred === 0
            ? 'is-handled'
            : stat.deferred >= 2
              ? 'is-deferred'
              : 'is-mixed';
        const statusText =
          stat.personal > 0
            ? `챙김 ${stat.handled} · 미룸 ${stat.deferred} · 취향과 표현 ${stat.personal}`
            : stat.deferred === 0
            ? `${stat.total}개 모두 챙김`
            : stat.deferred === stat.total
              ? `${stat.total}개 모두 미룸`
              : `챙김 ${stat.handled} · 미룸 ${stat.deferred}`;

        return (
          <div key={key} className={`domain-card ${statusClass}`}>
            <div className="domain-card-top">
              <div className="domain-title-wrap">
                <span aria-hidden="true">{meta.icon}</span>
                <strong className="domain-title">{meta.label}</strong>
              </div>
              <span className="domain-badge">{statusText}</span>
            </div>
            <p className="domain-desc">{meta.desc}</p>
            <ul className="domain-scene-list">
              {stat.scenes.map((scene) => (
                <li key={scene.episodeId} className={scene.status === 'personal' ? 'scene-personal' : scene.deferred ? 'scene-deferred' : 'scene-handled'}>
                  <span className="scene-pill">{scene.status === 'personal' ? '취향·표현' : scene.deferred ? '미룸' : '챙김'}</span>
                  <span>{scene.sceneSummary}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
