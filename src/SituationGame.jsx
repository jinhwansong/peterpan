import React, { useEffect, useRef, useState } from 'react';
import LegacyGame from './App.jsx';
import EndingCollection from './components/EndingCollection.jsx';
import PlayReport from './components/PlayReport.jsx';
import ReflectionCheck from './components/ReflectionCheck.jsx';
import SceneArt from './components/SceneArt.jsx';
import { computeSituationResult, episodes, situationEndings } from './data/situationEpisodes.js';
import { buildShareText } from './data/gameData.js';
import { playChime, safeGetStorage, safeSetStorage, STORAGE_ENDINGS_KEY, STORAGE_SFX_KEY } from './utils/sfx.js';
import './situationGame.css';

const archiveKey = 'neverland_situations_v2';
const total = episodes.length;

function readSaved(key) {
  try {
    return JSON.parse(safeGetStorage(key));
  } catch {
    return null;
  }
}

function readArchive() {
  const saved = readSaved(archiveKey);
  const result = computeSituationResult(saved?.last) || computeSituationResult(readSaved('neverland_situations_v1')?.last);
  const earlierCharacters = readSaved(STORAGE_ENDINGS_KEY);
  const earned = new Set([
    ...(Array.isArray(earlierCharacters) ? earlierCharacters : []),
    ...(Array.isArray(saved?.unlocked) ? saved.unlocked : []),
    result?.ending.id
  ]);
  return { last: result?.answers ?? null, unlocked: situationEndings.map((ending) => ending.id).filter((id) => earned.has(id)) };
}

async function copyTicket(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const field = document.createElement('textarea');
    field.value = text;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    const previousFocus = document.activeElement;
    document.body.appendChild(field);
    try {
      field.select();
      if (!document.execCommand('copy')) throw new Error('copy failed');
    } finally {
      field.remove();
      previousFocus?.focus();
    }
  }
}

export default function SituationGame() {
  const [screen, setScreen] = useState('home');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(() => Array(total).fill(null));
  const [archive, setArchive] = useState({ last: null, unlocked: [] });
  const [sound, setSound] = useState(true);
  const [copyStatus, setCopyStatus] = useState('');
  const [reflectionChoice, setReflectionChoice] = useState(null);
  const heading = useRef(null);
  const guide = useRef(null);
  const reply = useRef(null);
  const nextButton = useRef(null);
  const current = episodes[index];
  const selected = answers[index];
  const chosen = current.choices[selected];
  const result = screen === 'result' ? computeSituationResult(answers) : null;
  const progress = answers.map((answer, position) => episodes[position].choices[answer]?.status);

  useEffect(() => {
    setArchive(readArchive());
    setSound(safeGetStorage(STORAGE_SFX_KEY) !== 'off');
  }, []);

  useEffect(() => {
    if (screen === 'legacy') return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (screen !== 'home') heading.current?.focus({ preventScroll: true });
  }, [screen, index]);

  function startGame() {
    setIndex(0);
    setAnswers(Array(total).fill(null));
    setCopyStatus('');
    setReflectionChoice(null);
    setScreen('play');
    playChime('next', sound);
  }

  function choose(choiceIndex) {
    setAnswers((previous) => {
      const updated = previous.slice();
      updated[index] = choiceIndex;
      return updated;
    });
    playChime('choice', sound);
  }

  function next() {
    if (!chosen) return;
    if (index < total - 1) {
      setIndex(index + 1);
      playChime('next', sound);
      return;
    }
    const completedResult = computeSituationResult(answers);
    if (!completedResult) return;
    const unlocked = [...new Set([...readArchive().unlocked, ...archive.unlocked, completedResult.ending.id])];
    const completed = { last: answers.slice(), unlocked };
    safeSetStorage(archiveKey, JSON.stringify(completed));
    safeSetStorage(STORAGE_ENDINGS_KEY, JSON.stringify(unlocked));
    setArchive(completed);
    setScreen('result');
    playChime('ending', sound);
  }

  useEffect(() => {
    if (screen !== 'play') return;
    function onKeyDown(event) {
      if (guide.current?.open || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
      if (/^[1-5]$/.test(event.key)) {
        event.preventDefault();
        choose(Number(event.key) - 1);
        requestAnimationFrame(() => nextButton.current?.focus());
      } else if (event.key === 'Enter' && chosen && !event.target.closest?.('button, summary, a')) {
        event.preventDefault();
        next();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  });

  async function share() {
    if (!result) return;
    try {
      await copyTicket(buildShareText(result));
      setCopyStatus('결과 요약을 복사했어요.');
    } catch {
      setCopyStatus('복사가 어려워요. 위의 티켓 문구를 선택해 복사해 주세요.');
    }
  }

  if (screen === 'legacy') {
    return <LegacyGame onHome={() => { setArchive(readArchive()); setSound(safeGetStorage(STORAGE_SFX_KEY) !== 'off'); setScreen('home'); }} />;
  }

  return (
    <>
      <div className="sky-backdrop" aria-hidden="true"><div className="stars stars-sm" /><div className="stars stars-lg" /></div>
      <header className="topbar situation-header">
        <div className="topbar-inner">
          <button className="brand-btn" id="btn-home" type="button" onClick={() => setScreen('home')} aria-label="네버랜드행 티켓 처음으로">
            <span className="brand-star" aria-hidden="true">✦</span><span>네버랜드행 티켓</span>
          </button>
          <div className="topbar-actions">
            <button className="nav-pill-btn" id="btn-guide" type="button" onClick={() => guide.current?.showModal()}>게임 안내</button>
            <button className="nav-pill-btn" id="btn-sfx" type="button" aria-pressed={sound} onClick={() => {
              safeSetStorage(STORAGE_SFX_KEY, sound ? 'off' : 'on');
              setSound(!sound);
              if (!sound) playChime('choice', true);
            }}>효과음 {sound ? '켜짐' : '꺼짐'}</button>
          </div>
        </div>
      </header>

      <main className="app-shell situation-shell">
        {screen === 'home' && (
          <section className="screen" id="screen-title" aria-labelledby="title-heading">
            <div className="hero-card glass-card">
              <div className="ticket-strip"><span>일상 출발</span><span>네버랜드 도착</span></div>
              <div className="ticket-divider" aria-hidden="true" />
              <h1 id="title-heading" className="hero-title">피터팬 증후군 테스트</h1>
              <p className="hero-desc">서울역에서 열어 본 기차표가 부산 출발이라면, 친구에게 뭐라고 할까요? 네버랜드행 티켓은 일상 속 20개 장면에서 다섯 가지 답 중 하나를 고르는 무료 상황형 게임이에요. 완주하면 항해 캐릭터와 내가 고른 두 장면을 함께 볼 수 있어요.</p>
              <div className="hero-cta-row">
                <button id="btn-start" className="btn-primary" type="button" onClick={startGame}>20문항 시작하기 →</button>
                {archive.last && <button id="btn-last-result" className="btn-secondary" type="button" onClick={() => {
                  setAnswers(archive.last.slice()); setCopyStatus(''); setReflectionChoice(null); setScreen('result');
                }}>지난 선택 기록 보기</button>}
              </div>
              <button className="previous-edition" type="button" onClick={() => {
                const unlocked = [...new Set([...readArchive().unlocked, ...archive.unlocked])];
                if (unlocked.length) safeSetStorage(STORAGE_ENDINGS_KEY, JSON.stringify(unlocked));
                setScreen('legacy');
              }}>이전 단톡방 편 · 12개 에피소드</button>
            </div>
            <section className="collection-card glass-card" aria-labelledby="home-collection">
              <div className="collection-header"><h2 id="home-collection" className="collection-title">엔딩 도감</h2></div>
              <EndingCollection endings={situationEndings} unlockedEndings={archive.unlocked} />
            </section>
            <section className="glass-card situation-log" aria-labelledby="test-about">
              <h2 className="section-heading" id="test-about">테스트 결과는 어떻게 읽나요?</h2>
              <p>맡은 일과 기한, 도움 요청과 역할 분담, 불편한 대화와 감정, 일정·경계와 수습을 어떻게 대했는지 돌아봐요. 음악을 반복해서 듣는 취향이나 가족과의 거리에는 회피 점수를 매기지 않아요.</p>
              <a className="test-guide-link" href="/guide/">피터팬 증후군의 뜻과 실제 문항 예시 보기 →</a>
            </section>
          </section>
        )}

        {screen === 'play' && (
          <section className="screen" id="screen-game" aria-labelledby="question-title">
            <div className="hud-panel glass-card situation-progress">
              <div className="hud-top">
                <span className="ep-badge">문항 {index + 1} / {total}</span>
                <button id="btn-prev" className="btn-ghost-sm" type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>← 이전 문항</button>
              </div>
              <div className="constellation-route situation-route" aria-label="20개 정거장 진행 항로">
                {episodes.map((episode, position) => (
                  <div key={episode.id} aria-current={position === index ? 'step' : undefined}
                    title={episode.setting} className={`route-node ${progress[position] ? 'is-' + progress[position] : ''} ${position === index ? 'is-current' : ''}`}>
                    <span className="route-dot">{position === index ? '✦' : position + 1}</span>
                  </div>
                ))}
              </div>
              <div className="situation-counts" aria-label="지금까지의 선택 기록">
                <span>챙긴 장면 <b>{progress.filter((value) => value === 'handled').length}</b></span>
                <span>미룬 장면 <b>{progress.filter((value) => value === 'deferred').length}</b></span>
                <span>남은 장면 <b>{progress.filter((value) => !value).length}</b></span>
              </div>
            </div>
            <article key={current.id} className="scene-card scene-enter glass-card" data-mood={current.mood}>
              <div className="scene-stage">
                <div className="scene-art" aria-hidden="true"><SceneArt mood={current.mood} /></div>
                <div className="scene-copy">
                  <div className="route-note">{current.setting}</div>
                  <h2 className="scene-title" id="question-title" tabIndex={-1} ref={heading}>{current.title}</h2>
                  <p className="scene-desc">{current.scene}</p>
                </div>
              </div>
              <div className="choices-list" role="group" aria-label="내가 고를 말이나 행동">
                {current.choices.map((choice, number) => (
                  <button key={choice.text} type="button" aria-pressed={selected === number}
                    className={`choice-btn${selected === number ? ' is-selected' : ''}`}
                    onClick={() => {
                      choose(number);
                      if (selected === null) requestAnimationFrame(() => reply.current?.scrollIntoView({ block: 'nearest' }));
                    }}>
                    <span className="choice-key" aria-hidden="true">{number + 1}</span><span>{choice.text}</span>
                  </button>
                ))}
              </div>
              <div aria-live="polite" ref={reply}>
                {chosen && <p className="outcome-panel situation-reply">{chosen.reply}</p>}
              </div>
              <div className="outcome-actions">
                <button id="btn-next" ref={nextButton} className="btn-primary" type="button" disabled={!chosen} onClick={next}>
                  {index === total - 1 ? '내 플레이 결과 보기' : '다음 문항 →'}
                </button>
              </div>
            </article>
          </section>
        )}

        {screen === 'result' && result && (
          <section className="screen" id="screen-result" aria-labelledby="result-title">
            <PlayReport result={result} headingRef={heading} />
            <details className="glass-card situation-log">
              <summary>내가 고른 답 {total}개 다시 보기</summary>
              <ol>{episodes.map((episode, number) => (
                <li key={episode.id}><strong>{episode.title}</strong><p>{episode.choices[answers[number]].text}</p></li>
              ))}</ol>
            </details>
            <section className="collection-card glass-card" aria-labelledby="result-collection">
              <div className="collection-header"><h2 id="result-collection" className="collection-title">나의 엔딩 도감</h2>
                <span className="collection-hint">{archive.unlocked.length} / {situationEndings.length} 수집 완료</span></div>
              <EndingCollection endings={situationEndings} unlockedEndings={archive.unlocked} currentEndingId={result.ending.id} />
            </section>
            {result.showReflection && <ReflectionCheck selectedId={reflectionChoice} onSelect={setReflectionChoice} />}
            <div className="result-actions">
              <button type="button" id="btn-copy" className="btn-secondary" onClick={share}>결과 요약 복사하기</button>
              <button type="button" id="btn-replay" className="btn-primary" onClick={startGame}>다시 플레이 ↻</button>
            </div>
            <p className="situation-copy-status" role="status">{copyStatus}</p>
          </section>
        )}
      </main>
      <footer className="site-footer"><p>일상 속 선택을 돌아보는 상황극입니다. 피터팬 증후군을 의학적으로 판정하는 검사가 아닙니다.</p></footer>
      <dialog className="glass-card situation-guide" ref={guide} aria-labelledby="guide-title">
        <h2 id="guide-title" className="section-heading">게임 안내</h2>
        <p>피터팬 증후군 체크리스트에 나오는 문장을 장면의 제목으로 썼어요. 상황을 읽고 평소의 나와 가장 가까운 답을 하나 골라보세요.</p>
        <p>선택마다 짧은 뒷이야기가 펼쳐져요. 다음 문항으로 넘어가기 전에 답을 바꾸거나, 이전 문항으로 돌아갈 수도 있어요.</p>
        <p>완주하면 맡은 일과 기한, 도움 요청과 역할 분담, 불편한 대화와 감정, 일정·경계와 수습을 돌아봐요. 챙기거나 뒤로 둔 행동을 모아 항해 캐릭터를 정하고, 취향과 감정 표현은 고른 그대로 기록해요.</p>
        <p>키보드에서는 1~5로 고르고 Enter로 넘어가세요.</p>
        <form method="dialog"><button type="submit" className="btn-secondary">닫기</button></form>
      </dialog>
    </>
  );
}
