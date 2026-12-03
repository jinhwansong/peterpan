import React, { useEffect, useRef } from 'react';

export default function GuideModal({ isOpen, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen && closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      id="guide-modal"
      className="modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-panel glass-card">
        <div className="modal-header">
          <h2 id="guide-modal-title" className="modal-title">
            🧭 이 게임이 바라보는 기준
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            id="btn-close-guide"
            className="modal-close-btn"
            aria-label="가이드 닫기"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-lead">
            <strong>피터팬 증후군</strong>은 1983년 댄 카일리(Dan Kiley)의 책에서 널리 쓰이기 시작한 표현일 뿐,
            정신의학 매뉴얼(DSM-5)에 등재된 공식 진단명이 아닙니다. 이 게임은 흔히 떠도는 20문항 체크리스트의
            점수 판정 대신, 그 소재들을 <strong>12개 단톡방 상황극(5지선다)</strong>으로 풀어내어 내가 부담스러운
            순간에 어떤 행동을 선택하는지 돌아보도록 만들었습니다.
          </p>

          <h3 className="modal-subhead">12개 장면에서 살펴보는 4가지 일상 영역</h3>
          <ul className="criteria-list">
            <li>
              <strong>1. 맡은 일과 기한:</strong> 공과금·마감·모임 약속처럼 하기로 한 일을 챙기는지
            </li>
            <li>
              <strong>2. 도움 요청과 역할 분담:</strong> 낯선 서류·여행 숙소·새 방식 앞에서 묻고 조율하는지
            </li>
            <li>
              <strong>3. 불편한 대화와 감정:</strong> 지치거나 미안하거나 욱하는 순간 대화를 어떻게 다루는지
            </li>
            <li>
              <strong>4. 일정·경계와 수습:</strong> 겹친 예약, 놓친 기한, 부모님과의 의견 차이를 어떻게 정리하는지
            </li>
          </ul>

          <h3 className="modal-subhead">미룸으로 보지 않는 선택들</h3>
          <div className="compare-grid">
            <div className="compare-col compare-good">
              <h4>✓ 스타일·휴식·조율의 영역</h4>
              <p>
                할 일을 챙긴 뒤 게임을 즐기는 것, 담당자에게 묻는 것, 오늘 쉬고 내일 다시 말을 꺼내는 것,
                유쾌한 말투로 사과하는 것, 합의해 역할을 바꾸거나 현실적인 범위를 조율하는 것은 모두 챙긴 선택으로
                봅니다.
              </p>
            </div>
            <div className="compare-col compare-caution">
              <h4>⏸ 다음으로 넘겨진 장면</h4>
              <p>
                계획 없이 결제·약속을 던져 두거나, 변명·화내기·잠수로 서류·예약·대화·마감 수습을 덮어 둔 경우에만
                해당 장면을 미룬 선택으로 기록합니다.
              </p>
            </div>
          </div>

          <div className="wendy-note">
            <strong>안내</strong>
            본 게임은 일상 속 선택 습관을 가볍게 돌아보는 시뮬레이터이며, 의학적·심리학적 진단 도구가 아닙니다.
          </div>
        </div>
      </div>
    </div>
  );
}
