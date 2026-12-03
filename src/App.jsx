import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ENDINGS,
  EPISODES,
  buildShareText,
  calculateHudCounts,
  computePlayResult
} from './data/gameData.js';
import {
  STORAGE_ENDINGS_KEY,
  STORAGE_LAST_KEY,
  STORAGE_SFX_KEY,
  playChime,
  safeGetStorage,
  safeSetStorage
} from './utils/sfx.js';
import SceneArt from './components/SceneArt.jsx';
import DomainBreakdown from './components/DomainBreakdown.jsx';
import EndingCollection from './components/EndingCollection.jsx';
import GuideModal from './components/GuideModal.jsx';
import ReflectionCheck from './components/ReflectionCheck.jsx';

const CHOICE_KEYS = ['1', '2', '3'];

function loadInitialSfx() {
  return safeGetStorage(STORAGE_SFX_KEY) !== 'off';
}

function loadInitialEndings() {
  const raw = safeGetStorage(STORAGE_ENDINGS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialLastResult() {
  const raw = safeGetStorage(STORAGE_LAST_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.answers) && parsed.answers.length === EPISODES.length) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [screen, setScreen] = useState('title');
  const [currentEpIndex, setCurrentEpIndex] = useState(0);
  const [answers, setAnswers] = useState(() => new Array(EPISODES.length).fill(null));
  const [sfxEnabled, setSfxEnabled] = useState(loadInitialSfx);
  const [unlockedEndings, setUnlockedEndings] = useState(loadInitialEndings);
  const [lastSavedResult, setLastSavedResult] = useState(loadInitialLastResult);
  const [guideOpen, setGuideOpen] = useState(false);
  const [reflectionChoice, setReflectionChoice] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const toastTimerRef = useRef(null);
  const guideBtnRef = useRef(null);
  const nextBtnRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg('');
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const currentEpisode = EPISODES[currentEpIndex];
  const currentPicked = answers[currentEpIndex];

  const hudCounts = useMemo(() => calculateHudCounts(answers), [answers]);

  const finalResult = useMemo(() => {
    if (screen !== 'result') return null;
    return computePlayResult(answers);
  }, [screen, answers]);

  const startNewGame = useCallback(() => {
    playChime('next', sfxEnabled);
    setCurrentEpIndex(0);
    setAnswers(new Array(EPISODES.length).fill(null));
    setReflectionChoice(null);
    setScreen('game');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [sfxEnabled]);

  const handleOpenLastResult = useCallback(() => {
    if (!lastSavedResult) return;
    setAnswers(lastSavedResult.answers.slice());
    setReflectionChoice(null);
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lastSavedResult]);

  const handleSelectChoice = useCallback(
    (choiceIdx) => {
      setAnswers((prev) => {
        if (prev[currentEpIndex] !== null) return prev;
        const next = prev.slice();
        next[currentEpIndex] = choiceIdx;
        return next;
      });
      if (answers[currentEpIndex] === null) {
        playChime('choice', sfxEnabled);
      }
    },
    [currentEpIndex, answers, sfxEnabled]
  );

  const handlePrevEpisode = useCallback(() => {
    if (currentEpIndex <= 0) return;
    const prevIdx = currentEpIndex - 1;
    setAnswers((prev) => {
      const next = prev.slice();
      next[prevIdx] = null;
      return next;
    });
    setCurrentEpIndex(prevIdx);
  }, [currentEpIndex]);

  const handleNextEpisode = useCallback(() => {
    if (answers[currentEpIndex] === null) return;
    if (currentEpIndex < EPISODES.length - 1) {
      playChime('next', sfxEnabled);
      setCurrentEpIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const result = computePlayResult(answers);
    setUnlockedEndings((prev) => {
      if (prev.includes(result.ending.id)) return prev;
      const updated = [...prev, result.ending.id];
      safeSetStorage(STORAGE_ENDINGS_KEY, JSON.stringify(updated));
      return updated;
    });

    const toSave = {
      answers: result.answers,
      endingId: result.ending.id,
      totalHandled: result.totalHandled,
      totalDeferred: result.totalDeferred,
      timestamp: Date.now()
    };
    setLastSavedResult(toSave);
    safeSetStorage(STORAGE_LAST_KEY, JSON.stringify(toSave));
    setReflectionChoice(null);
    playChime('ending', sfxEnabled);
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [answers, currentEpIndex, sfxEnabled]);

  const handleToggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      safeSetStorage(STORAGE_SFX_KEY, next ? 'on' : 'off');
      if (next) playChime('choice', true);
      return next;
    });
  }, []);

  const handleCloseGuide = useCallback(() => {
    setGuideOpen(false);
    if (guideBtnRef.current) {
      guideBtnRef.current.focus();
    }
  }, []);

  const fallbackCopy = useCallback(
    (text) => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('결과 요약이 클립보드에 복사되었어요!');
      } catch {
        showToast('복사에 실패했습니다. 직접 화면을 확인해 주세요.');
      }
    },
    [showToast]
  );

  const handleCopyResult = useCallback(() => {
    if (!finalResult) return;
    const text = buildShareText(finalResult);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('결과 요약이 클립보드에 복사되었어요!'))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }, [finalResult, showToast, fallbackCopy]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && guideOpen) {
        handleCloseGuide();
        return;
      }

      if (guideOpen || screen !== 'game') return;

      if (e.key === '1' || e.key === '2' || e.key === '3') {
        const idx = parseInt(e.key, 10) - 1;
        if (answers[currentEpIndex] === null) {
          handleSelectChoice(idx);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (answers[currentEpIndex] !== null) {
          if (document.activeElement === nextBtnRef.current) return;
          e.preventDefault();
          handleNextEpisode();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [guideOpen, screen, answers, currentEpIndex, handleCloseGuide, handleSelectChoice, handleNextEpisode]);

  const pickedChoiceObj = currentPicked !== null ? currentEpisode.choices[currentPicked] : null;
  const answeredTotal = hudCounts.handled + hudCounts.deferred;

  return (
    <>
      <div className="sky-backdrop" aria-hidden="true">
        <div className="stars stars-sm" />
        <div className="stars stars-lg" />
        <div className="nebula-glow" />
      </div>

      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            id="btn-home"
            className="brand-btn"
            aria-label="타이틀 화면으로 돌아가기"
            onClick={() => {
              setScreen('title');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="brand-star" aria-hidden="true">
              ✦
            </span>
            <span className="brand-text">네버랜드행 티켓</span>
          </button>

          <div className="topbar-actions">
            <button
              ref={guideBtnRef}
              type="button"
              id="btn-guide"
              className="nav-pill-btn"
              onClick={() => setGuideOpen(true)}
            >
              <span aria-hidden="true">🧭</span>
              <span>기준 보기</span>
            </button>

            <button
              type="button"
              id="btn-sfx"
              className="nav-pill-btn"
              aria-pressed={sfxEnabled}
              title="효과음 켜기/끄기"
              onClick={handleToggleSfx}
            >
              <span aria-hidden="true">{sfxEnabled ? '🔊' : '🔇'}</span>
              <span className="sfx-label">효과음</span>
            </button>
          </div>
        </div>
      </header>

      <main className="app-shell">
        {screen === 'title' && (
          <section id="screen-title" className="screen" aria-labelledby="title-heading">
            <div className="hero-card glass-card">
              <div className="ticket-strip" aria-hidden="true">
                <span>DEPARTURE · 오늘의 일상</span>
                <span className="ticket-strip-dots">✦ ── ✦</span>
                <span>ROUTE · 8개 정거장</span>
              </div>
              <div className="ticket-divider" aria-hidden="true" />
              <div className="eyebrow-badge">일상 선택 미니게임 · 8개 에피소드 · 약 2분</div>
              <h1 id="title-heading" className="hero-title">
                부담스러운 순간이 오면,
                <br />
                나는 <span className="gold-accent">어떤 선택</span>을 할까
              </h1>
              <p className="hero-desc">
                월급날 할인부터 이미 놓친 마감까지, 8가지 현실 에피소드를 직접 지나가 보세요. 어떤 말투나 취미를
                골랐는지가 아니라 <strong>하기로 한 일을 어떻게 처리했는지</strong>를 중심으로 내 플레이 스타일과
                엔딩 캐릭터를 확인해 볼 수 있어요.
              </p>

              <div className="hero-cta-row">
                <button type="button" id="btn-start" className="btn-primary" onClick={startNewGame}>
                  <span>게임 시작하기</span>
                  <span aria-hidden="true">→</span>
                </button>
                {lastSavedResult && (
                  <button
                    type="button"
                    id="btn-last-result"
                    className="btn-secondary"
                    onClick={handleOpenLastResult}
                  >
                    <span>이전 플레이 결과 보기</span>
                  </button>
                )}
              </div>

              <div className="title-pillars">
                <div className="pillar-chip">
                  <span>📋</span> 맡은 일과 기한
                </div>
                <div className="pillar-chip">
                  <span>🤝</span> 도움 요청과 역할 분담
                </div>
                <div className="pillar-chip">
                  <span>💬</span> 불편한 대화
                </div>
                <div className="pillar-chip">
                  <span>🧭</span> 일정 변경과 수습
                </div>
              </div>
            </div>

            <section className="collection-card glass-card" aria-labelledby="title-collection-heading">
              <div className="collection-header">
                <h2 id="title-collection-heading" className="collection-title">
                  ✦ 엔딩 도감
                </h2>
                <span className="collection-hint">수집한 배지를 누르면 설명을 볼 수 있어요</span>
              </div>
              <EndingCollection unlockedEndings={unlockedEndings} />
            </section>
          </section>
        )}

        {screen === 'game' && (
          <section id="screen-game" className="screen" aria-label="에피소드 플레이">
            <div className="hud-panel glass-card">
              <div className="hud-top">
                <div className="hud-ep-info">
                  <span className="ep-badge">
                    EPISODE {currentEpIndex + 1} / {EPISODES.length}
                  </span>
                  <span className="ep-tag">{currentEpisode.tag}</span>
                </div>
                <button
                  type="button"
                  id="btn-prev"
                  className="btn-ghost-sm"
                  disabled={currentEpIndex === 0}
                  onClick={handlePrevEpisode}
                >
                  ← 이전 장면
                </button>
              </div>

              <div className="constellation-route" aria-label="8개 정거장 진행 항로">
                {EPISODES.map((ep, idx) => {
                  const ans = answers[idx];
                  const isCurrent = idx === currentEpIndex;
                  let nodeClass = 'route-node';
                  if (isCurrent) nodeClass += ' is-current';
                  if (ans !== null) {
                    nodeClass += ep.choices[ans].deferred ? ' is-deferred' : ' is-handled';
                  }
                  return (
                    <div key={ep.id} className={nodeClass} title={ep.routeNote}>
                      <span className="route-dot">{isCurrent ? '✦' : idx + 1}</span>
                    </div>
                  );
                })}
              </div>

              <div className="meters-grid" aria-label="지금까지의 선택 기록">
                <div className="meter-item meter-reality">
                  <div className="meter-label-row">
                    <span>✓ 챙긴 장면</span>
                    <strong>{hudCounts.handled}개</strong>
                  </div>
                  <div className="meter-track">
                    <div
                      className="meter-bar"
                      style={{
                        width: `${answeredTotal > 0 ? (hudCounts.handled / EPISODES.length) * 100 : 0}%`
                      }}
                    />
                  </div>
                </div>
                <div className="meter-item meter-neverland">
                  <div className="meter-label-row">
                    <span>⏸ 미룬 장면</span>
                    <strong>{hudCounts.deferred}개</strong>
                  </div>
                  <div className="meter-track">
                    <div
                      className="meter-bar"
                      style={{
                        width: `${answeredTotal > 0 ? (hudCounts.deferred / EPISODES.length) * 100 : 0}%`
                      }}
                    />
                  </div>
                </div>
                <div className="meter-item meter-play">
                  <div className="meter-label-row">
                    <span>✦ 남은 항로</span>
                    <strong>{hudCounts.remaining}개</strong>
                  </div>
                  <div className="meter-track">
                    <div
                      className="meter-bar"
                      style={{ width: `${(hudCounts.remaining / EPISODES.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <article key={currentEpisode.id} className="scene-card scene-enter glass-card" data-mood={currentEpisode.mood}>
              <div className="scene-stage">
                <div className="scene-art" aria-hidden="true">
                  <SceneArt mood={currentEpisode.mood} />
                </div>
                <div className="scene-copy">
                  <div className="route-note">{currentEpisode.routeNote}</div>
                  <h2 className="scene-title">{currentEpisode.title}</h2>
                  <p className="scene-desc">{currentEpisode.desc}</p>
                </div>
              </div>

              <div className="choices-list" role="group" aria-label="행동 선택지">
                {currentEpisode.choices.map((choice, cIdx) => {
                  const isPicked = currentPicked === cIdx;
                  const isDimmed = currentPicked !== null && !isPicked;
                  return (
                    <button
                      key={cIdx}
                      type="button"
                      className={`choice-btn${isPicked ? ' is-selected' : ''}${isDimmed ? ' is-dimmed' : ''}`}
                      disabled={currentPicked !== null}
                      onClick={() => handleSelectChoice(cIdx)}
                    >
                      <span className="choice-key">{CHOICE_KEYS[cIdx]}</span>
                      <span>{choice.text}</span>
                    </button>
                  );
                })}
              </div>

              {pickedChoiceObj && (
                <div className="outcome-panel" aria-live="polite">
                  <div className="outcome-meta">
                    <span className="outcome-picked">선택 {currentPicked + 1}번의 흐름</span>
                    <div className="outcome-deltas">
                      {pickedChoiceObj.deferred ? (
                        <span className="delta-chip delta-gold">⏸ 결정 뒤로 미룸</span>
                      ) : (
                        <span className="delta-chip delta-mint">✓ 약속·조율 챙김</span>
                      )}
                    </div>
                  </div>
                  <p className="outcome-text">{pickedChoiceObj.outcome}</p>
                  <div className="outcome-actions">
                    <button
                      ref={nextBtnRef}
                      type="button"
                      id="btn-next"
                      className="btn-primary btn-next-ep"
                      onClick={handleNextEpisode}
                    >
                      <span>
                        {currentEpIndex === EPISODES.length - 1 ? '플레이 결과 보기 →' : '다음 에피소드로 →'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </article>
          </section>
        )}

        {screen === 'result' && finalResult && (
          <section id="screen-result" className="screen" aria-labelledby="result-title">
            <article className="passport-card glass-card">
              <div className="passport-top">
                <span className="passport-stamp">{finalResult.ending.stamp}</span>
                <div className="result-badge-icon" aria-hidden="true">
                  {finalResult.ending.icon}
                </div>
              </div>

              <div className="passport-headline">
                <p className="result-subtitle">{finalResult.ending.subtitle}</p>
                <h2 id="result-title" className="result-title">
                  {finalResult.ending.title}
                </h2>
                <p className="result-summary">{finalResult.ending.summary}</p>
              </div>

              <div className="ticket-divider" aria-hidden="true" />

              <div className="result-stats-row result-stats-two">
                <div className="stat-box stat-mint">
                  <span className="stat-label">✓ 내가 직접 챙긴 장면</span>
                  <strong className="stat-num">
                    {finalResult.totalHandled} / {EPISODES.length}
                  </strong>
                </div>
                <div className="stat-box stat-gold">
                  <span className="stat-label">⏸ 뒤로 미룬 장면</span>
                  <strong className="stat-num">
                    {finalResult.totalDeferred} / {EPISODES.length}
                  </strong>
                </div>
              </div>
            </article>

            <section className="insight-card glass-card" aria-labelledby="spotlight-heading">
              <h3 id="spotlight-heading" className="section-heading">
                내 플레이에서 드러난 두 장면
              </h3>
              <p className="insight-lead spotlight-lead">
                {finalResult.spotlightScenes[0].sceneSummary} {finalResult.spotlightScenes[1].sceneSummary}
              </p>

              <div className="spotlight-grid">
                {finalResult.spotlightScenes.map((scene) => (
                  <div
                    key={scene.episodeId}
                    className={`spotlight-item ${scene.deferred ? 'is-deferred' : 'is-handled'}`}
                  >
                    <div className="spotlight-meta">
                      <span className="spotlight-role">{scene.role}</span>
                      <span className="spotlight-ep">{scene.title}</span>
                    </div>
                    <p className="spotlight-summary">{scene.sceneSummary}</p>
                  </div>
                ))}
              </div>

              {finalResult.repeatedDeferredDomains.length > 0 && (
                <div className="repeated-callout">
                  {finalResult.repeatedDeferredDomains.map((dom) => (
                    <div key={dom.key} className="repeated-domain-item">
                      <strong>
                        특히 &apos;{dom.label}&apos; 영역에서는 두 장면 모두 미루는 선택이 나왔어요.
                      </strong>
                      <p>
                        {dom.scenes.map((s) => `${s.title}(“${s.sceneSummary}”)`).join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="analysis-card glass-card" aria-labelledby="analysis-heading">
              <h3 id="analysis-heading" className="section-heading">
                4가지 일상 영역별 선택 기록
              </h3>
              <p className="section-sub">
                말투·취미·도움 요청 여부가 아니라, 각 장면에서 하기로 한 일을 어떻게 처리했는지 기준으로 정리했어요.
              </p>
              <DomainBreakdown domainStats={finalResult.domainStats} />
            </section>

            <section className="collection-card glass-card" aria-labelledby="result-collection-heading">
              <div className="collection-header">
                <h3 id="result-collection-heading" className="collection-title">
                  ✦ 나의 엔딩 도감
                </h3>
                <span className="collection-hint">
                  {unlockedEndings.length} / {ENDINGS.length} 수집 완료
                </span>
              </div>
              <EndingCollection
                unlockedEndings={unlockedEndings}
                currentEndingId={finalResult.ending.id}
              />
            </section>

            {finalResult.showReflection && (
              <ReflectionCheck selectedId={reflectionChoice} onSelect={setReflectionChoice} />
            )}

            <div className="result-actions">
              <button type="button" id="btn-copy" className="btn-secondary" onClick={handleCopyResult}>
                <span>📋 결과 요약 복사하기</span>
              </button>
              <button type="button" id="btn-replay" className="btn-primary" onClick={startNewGame}>
                <span>다른 선택으로 다시 플레이 ↻</span>
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <p>
          본 게임은 부담스러운 상황에서 내가 주로 어떤 선택을 하는지 돌아보는 미니게임이며, 의학적·심리학적 진단
          도구가 아닙니다.
        </p>
      </footer>

      <GuideModal isOpen={guideOpen} onClose={handleCloseGuide} />

      <div className={`toast${toastMsg ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
