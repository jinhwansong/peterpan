import React from 'react';
import DomainBreakdown from './DomainBreakdown.jsx';

export default function PlayReport({ result, headingRef }) {
  return (
    <>
      <article className="passport-card glass-card">
        <div className="passport-top">
          <span className="passport-stamp">{result.ending.stamp}</span>
          <div className="result-badge-icon" aria-hidden="true">{result.ending.icon}</div>
        </div>
        <div className="passport-headline">
          <p className="result-subtitle">{result.ending.subtitle}</p>
          <h2 ref={headingRef} tabIndex={-1} id="result-title" className="result-title">{result.ending.title}</h2>
          <p className="result-summary">{result.ending.summary}</p>
        </div>
        <div className="ticket-divider" aria-hidden="true" />
        <div className="result-stats-row result-stats-two">
          <div className="stat-box stat-mint">
            <span className="stat-label">✓ 내가 직접 챙긴 장면</span>
            <strong className="stat-num">{result.totalHandled} / {result.sceneRecords.length}</strong>
          </div>
          <div className="stat-box stat-gold">
            <span className="stat-label">⏸ 뒤로 미룬 장면</span>
            <strong className="stat-num">{result.totalDeferred} / {result.sceneRecords.length}</strong>
          </div>
        </div>
        {result.totalPersonal > 0 && <p className="section-sub report-personal">나머지 {result.totalPersonal}개 장면에는 취향과 표현 방식을 기록했어요.</p>}
      </article>

      <section className="insight-card glass-card" aria-labelledby="spotlight-heading">
        <h3 id="spotlight-heading" className="section-heading">내 플레이에서 드러난 두 장면</h3>
        {!result.totalPersonal && <p className="insight-lead spotlight-lead">{result.spotlightScenes.map((scene) => scene.sceneSummary).join(' ')}</p>}
        <div className="spotlight-grid">
          {result.spotlightScenes.map((scene) => (
            <div key={scene.episodeId} className={`spotlight-item ${scene.deferred ? 'is-deferred' : 'is-handled'}`}>
              <div className="spotlight-meta">
                <span className="spotlight-role">{scene.role}</span>
                <span className="spotlight-ep">{scene.title}</span>
              </div>
              <p className="spotlight-summary">{scene.sceneSummary}</p>
            </div>
          ))}
        </div>

        {result.repeatedDeferredDomains.length > 0 && (
          <div className="repeated-callout">
            {result.repeatedDeferredDomains.map((dom) => (
              <div key={dom.key} className="repeated-domain-item">
                <strong>
                  특히 &apos;{dom.label}&apos; 영역에서는 {dom.totalCount}장면 중 {dom.deferredCount}장면에서
                  미루는 선택이 나왔어요.
                </strong>
                <p>{dom.scenes.map((s) => `${s.title}(“${s.sceneSummary}”)`).join(' · ')}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="analysis-card glass-card" aria-labelledby="analysis-heading">
        <h3 id="analysis-heading" className="section-heading">4가지 일상 영역별 선택 기록</h3>
        <p className="section-sub">
          각 장면에서 고른 말과 행동을 영역별로 모았어요.
        </p>
        <DomainBreakdown domainStats={result.domainStats} />
      </section>
    </>
  );
}
