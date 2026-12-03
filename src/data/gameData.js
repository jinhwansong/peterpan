export const DOMAIN_KEYS = ['tasks', 'collaboration', 'conversation', 'recovery'];

export const DOMAIN_META = {
  tasks: {
    label: '맡은 일과 기한',
    icon: '📋',
    desc: '해야 할 일과 마감 약속을 챙기는 방식'
  },
  collaboration: {
    label: '도움 요청과 역할 분담',
    icon: '🤝',
    desc: '막히거나 바쁠 때 묻고 역할을 조율하는 방식'
  },
  conversation: {
    label: '불편한 대화',
    icon: '💬',
    desc: '지치거나 미안할 때 대화를 다루는 방식'
  },
  recovery: {
    label: '일정 변경과 수습',
    icon: '🧭',
    desc: '일정이 겹치거나 기한을 놓쳤을 때 정리하는 방식'
  }
};

export const EPISODES = [
  {
    id: 1,
    domain: 'tasks',
    mood: 'payday',
    tag: '월요일 · 월급날 밤',
    routeNote: '1번 정거장 · 불빛이 켜진 월급날 부두',
    title: 'EP1. 월급날, 오늘까지인 할인',
    desc: '내일 낼 공과금과 사고 싶던 물건의 할인 마감이 겹쳤다. 둘 다 결제하면 이번 달 생활비가 빠듯하다.',
    choices: [
      {
        text: '일단 할인 마감 전에 물건부터 결제하고, 내일 낼 공과금은 며칠 뒤 카드나 남은 돈으로 어떻게든 메우기로 한다.',
        outcome: '사고 싶던 물건은 할인 가격에 챙겼지만, 내일 낼 공과금을 어떻게 처리할지는 뒤로 미뤄졌어요.',
        sceneSummary: '월급날 할인이 겹쳤을 때는 공과금 납부 계획 없이 물건부터 결제했어요.',
        deferred: true
      },
      {
        text: '공과금과 기본 생활비를 먼저 따로 빼 둔 뒤, 남은 금액 안에서 감당할 수 있으면 물건을 산다.',
        outcome: '낼 공과금을 먼저 챙겨 둔 덕분에, 남은 예산 안에서 부담 없이 선택할 수 있었어요.',
        sceneSummary: '월급날에는 공과금을 먼저 확보해 둔 뒤 남은 돈 안에서 구매를 결정했어요.',
        deferred: false
      },
      {
        text: '이번 달은 공과금부터 먼저 내고, 할인 중인 물건은 이번엔 사지 않기로 한다.',
        outcome: '할인은 조금 아쉽지만, 내일 낼 공과금과 이번 달 생활비를 안정적으로 남겨 두었어요.',
        sceneSummary: '월급날에는 공과금부터 먼저 내고 이번 할인은 넘기기로 했어요.',
        deferred: false
      }
    ]
  },
  {
    id: 2,
    domain: 'collaboration',
    mood: 'document',
    tag: '화요일 · 제출 마감 주간',
    routeNote: '2번 정거장 · 낯선 빈칸이 놓인 책상',
    title: 'EP2. 처음 보는 서류',
    desc: '금요일까지 제출할 서류가 있는데, 한 칸을 어떻게 써야 할지 도무지 모르겠다.',
    choices: [
      {
        text: '담당자에게 연락해 그 칸에 무엇을 적어야 하는지 물어본 뒤 직접 제출한다.',
        outcome: '헷갈리던 항목을 확인하고 나니 생각보다 금방 채워져 기한 안에 제출을 마쳤어요.',
        sceneSummary: '서류가 막혔을 때는 담당자에게 먼저 물어보고 직접 제출했어요.',
        deferred: false
      },
      {
        text: '모르는 칸이 부담스러워 파일을 닫아 두고, 결국 금요일 기한이 지날 때까지 다시 열지 못한다.',
        outcome: '모르는 칸 하나가 계속 걸려 화면을 닫아 두다 보니, 어느새 제출 기한이 지나 버렸어요.',
        sceneSummary: '서류가 막혔을 때는 모르는 칸이 부담스러워 기한이 지나도록 열지 못했어요.',
        deferred: true
      },
      {
        text: '아는 항목부터 먼저 채워 두고, 수요일 오전에 확인하고 마무리할 일정을 잡아 둔다.',
        outcome: '할 수 있는 부분부터 적어 두니 막막함이 줄어들고, 확인할 시간도 미리 확보해 두었어요.',
        sceneSummary: '서류가 막혔을 때는 아는 부분부터 채워 두고 확인할 일정을 잡아 두었어요.',
        deferred: false
      }
    ]
  },
  {
    id: 3,
    domain: 'tasks',
    mood: 'deadline',
    tag: '수요일 · 마감 전날 밤',
    routeNote: '3번 정거장 · 자정이 가까워진 게임 불빛',
    title: 'EP3. 마감 전날, 기다리던 신작',
    desc: '내일 오전에 팀에 넘길 작업이 남았는데, 오래 기다려온 게임이 마침 오늘 출시됐다.',
    choices: [
      {
        text: '오늘 맡은 작업 분량을 먼저 끝내 두고, 남은 저녁 시간에 게임을 즐긴다.',
        outcome: '넘길 작업을 먼저 마무리해 둔 뒤, 마음 편히 신작을 실행했어요.',
        sceneSummary: '마감 전날 신작이 나왔을 때는 맡은 작업을 먼저 끝낸 뒤 게임을 즐겼어요.',
        deferred: false
      },
      {
        text: '저녁에 한두 시간 먼저 게임을 즐긴 뒤, 남은 작업을 마쳐 내일 오전 약속 시간에 맞춰 전달한다.',
        outcome: '기다리던 신작도 맛보고, 팀에 넘기기로 한 오전 시간도 그대로 지켰어요.',
        sceneSummary: '마감 전날 신작을 잠깐 먼저 즐긴 뒤, 남은 작업을 마쳐 약속 시간에 맞춰 전달했어요.',
        deferred: false
      },
      {
        text: '조금만 더 하려다 밤늦게까지 플레이를 이어 갔고, 결국 내일 오전 약속한 전달 시간을 넘긴다.',
        outcome: '신작에 빠져 시간을 보내다 보니, 다음 날 오전 팀에 넘기기로 한 약속 시간을 놓치고 말았어요.',
        sceneSummary: '마감 전날 게임을 계속하다가 팀과 약속한 전달 시간을 넘겼어요.',
        deferred: true
      }
    ]
  },
  {
    id: 4,
    domain: 'recovery',
    mood: 'calendar',
    tag: '목요일 · 겹쳐 버린 일정',
    routeNote: '4번 정거장 · 일정표가 겹친 목요일 오후',
    title: 'EP4. 갈 수 없게 된 예약',
    desc: '이미 잡아 둔 예약에 다른 일정이 겹쳤고, 지금 연락하면 변경하거나 취소할 수 있다.',
    choices: [
      {
        text: '연락하는 게 번거롭고 불편해서 미루다가, 결국 예약 시간이 지날 때까지 아무 연락도 하지 못한다.',
        outcome: '연락을 미루다 예약 시간이 그대로 지나가면서, 상대 쪽 일정도 비게 되었어요.',
        sceneSummary: '겹친 예약은 연락이 불편해 예약 시간이 지날 때까지 그대로 두었어요.',
        deferred: true
      },
      {
        text: '가능한 날짜를 확인해 지금 바로 연락해서 예약을 새 날짜로 옮겨 둔다.',
        outcome: '일정이 겹친 걸 확인하자마자 새 날짜를 잡아 두어 번거로움을 줄였어요.',
        sceneSummary: '겹친 예약은 가능한 날짜를 확인해 바로 새 날짜로 옮겨 두었어요.',
        deferred: false
      },
      {
        text: '다음 일정이 아직 확실하지 않아, 우선 이번 예약을 취소하겠다고 미리 연락해 둔다.',
        outcome: '새 날짜를 당장 못 정하더라도 먼저 취소 연락을 남겨 두어 빈자리가 생기지 않게 했어요.',
        sceneSummary: '겹친 예약은 다음 일정이 불확실해 우선 취소 연락을 미리 했어요.',
        deferred: false
      }
    ]
  },
  {
    id: 5,
    domain: 'conversation',
    mood: 'talk',
    tag: '금요일 · 지친 저녁',
    routeNote: '5번 정거장 · 바람이 잦아든 저녁 항구',
    title: 'EP5. 오늘은 대화할 여유가 없다',
    desc: '가까운 사람이 같이 정해야 할 문제를 꺼냈는데, 오늘은 하루 종일 지쳐서 머리가 잘 안 돌아간다.',
    choices: [
      {
        text: '"오늘은 얘기를 잘 못 들을 것 같아. 내일 저녁에 산책하면서 얘기할까?"라고 말하고, 다음 날 내가 먼저 말을 꺼낸다.',
        outcome: '오늘 쉬어야 한다는 상태를 솔직히 알리고, 다음 날 약속한 시간에 먼저 대화를 열었어요.',
        sceneSummary: '지친 날 꺼내진 대화는 내일 시간을 정해 두고 다음 날 먼저 다시 꺼냈어요.',
        deferred: false
      },
      {
        text: '"지금은 좀 힘들어서 나중에 얘기하자."라고 넘긴 뒤, 상대가 다시 꺼낼 때까지 그 이야기를 먼저 하지 않는다.',
        outcome: '그날의 부담은 잠시 피했지만, 같이 정해야 할 문제는 상대가 다시 꺼낼 때까지 미뤄진 채 남았어요.',
        sceneSummary: '지친 날 꺼내진 대화는 나중에 얘기하자고 넘긴 뒤 상대가 다시 꺼낼 때까지 기다렸어요.',
        deferred: true
      },
      {
        text: '"오늘은 기운이 많이 없지만, 꼭 정해야 하는 부분만 지금 짧게라도 같이 얘기해 보자."라며 가능한 만큼 이야기한다.',
        outcome: '컨디션이 완벽하진 않았지만, 지금 할 수 있는 범위 안에서 서로의 생각을 맞추었어요.',
        sceneSummary: '지친 날에도 지금 가능한 만큼 대화를 나누어 급한 부분부터 정리했어요.',
        deferred: false
      }
    ]
  },
  {
    id: 6,
    domain: 'conversation',
    mood: 'apology',
    tag: '토요일 · 놓쳐 버린 시간',
    routeNote: '6번 정거장 · 시계가 어긋난 토요일 광장',
    title: 'EP6. 내가 잊어버린 약속',
    desc: '만나기로 한 시간을 내가 잘못 기억해서 친구가 약속 장소에서 기다렸다.',
    choices: [
      {
        text: '시간을 착각해 기다리게 해서 미안하다고 담백하게 사과하고, 다시 만날 날짜를 잡는다.',
        outcome: '잘못을 솔직하게 전하고 새 일정을 바로 잡으면서 어색함을 길게 끌지 않았어요.',
        sceneSummary: '약속 시간을 착각했을 때는 담백하게 사과하고 다시 만날 약속을 잡았어요.',
        deferred: false
      },
      {
        text: '"내 머릿속 시계가 제멋대로 갔네, 진짜 미안해."라며 평소처럼 유쾌하게 풀되 진심으로 사과하고 친구가 편한 시간을 묻는다.',
        outcome: '평소 말투로 긴장을 조금 풀면서도 분명히 사과하고, 친구가 편한 시간에 맞춰 다시 약속을 잡았어요.',
        sceneSummary: '약속 시간을 착각했을 때는 평소처럼 유쾌하게 말하되 진심으로 사과하고 친구가 편한 시간을 물었어요.',
        deferred: false
      },
      {
        text: '미안하고 민망한 마음이 커서 친구에게서 온 메시지를 계속 열어보지 못한 채 시간을 보낸다.',
        outcome: '어떻게 말해야 할지 막막해 메시지를 열어보지 못하는 사이, 친구의 기다림이 길어졌어요.',
        sceneSummary: '약속 시간을 착각했을 때는 미안하고 민망해 친구의 메시지를 계속 열어보지 못했어요.',
        deferred: true
      }
    ]
  },
  {
    id: 7,
    domain: 'collaboration',
    mood: 'travel',
    tag: '토요일 밤 · 여행 준비',
    routeNote: '7번 정거장 · 지도를 펼쳐 둔 밤의 갑판',
    title: 'EP7. 여행 예약은 누가 하지?',
    desc: '친구와 가는 여행에서 숙소 예약은 내가 맡았고, 오늘까지 결정하기로 했다.',
    choices: [
      {
        text: '결정을 미루며 아무 말 없이 두다가, 결국 출발이 가까워진 시점에 친구가 숙소를 대신 예약하게 된다.',
        outcome: '미리 사정을 알리지 못한 채 시간이 흘러, 원래 내가 맡았던 일을 친구가 대신 떠안게 되었어요.',
        sceneSummary: '맡았던 여행 숙소 예약은 아무 말 없이 두다가 결국 친구가 대신 처리하게 되었어요.',
        deferred: true
      },
      {
        text: '친구의 의견을 들은 뒤 후보를 추려 오늘 안에 내가 직접 숙소를 예약한다.',
        outcome: '서로 원하는 조건을 확인하고 맡은 역할을 기한 안에 깔끔하게 마쳤어요.',
        sceneSummary: '여행 숙소 예약은 친구 의견을 듣고 약속한 날에 내가 직접 마무리했어요.',
        deferred: false
      },
      {
        text: '이번 주 사정이 생겨 시간이 부족하다고 미리 말하고, 숙소 대신 교통·식당 정리를 맡기로 서로 합의해 역할을 바꾼다.',
        outcome: '혼자 버티거나 그냥 넘기지 않고, 미리 사정을 공유해 서로 납득하는 방식으로 역할을 나누었어요.',
        sceneSummary: '여행 숙소 예약이 어려워지자 미리 알리고 서로 합의해 다른 역할과 바꾸었어요.',
        deferred: false
      }
    ]
  },
  {
    id: 8,
    domain: 'recovery',
    mood: 'overdue',
    tag: '일요일 아침 · 지나간 기한',
    routeNote: '8번 정거장 · 아침 안개가 걷히는 부두',
    title: 'EP8. 이미 기한을 놓쳤다면',
    desc: '내가 맡은 자료를 어제까지 보내기로 했는데 깜빡했다. 아침에야 그 사실을 알아차렸다.',
    choices: [
      {
        text: '지금까지 완성한 부분부터 먼저 보내고, 나머지 분량을 언제까지 넘길지 바로 알린다.',
        outcome: '실수를 숨기지 않고 현재 진행 상황을 먼저 공유해 상대가 다음 일정을 맞출 수 있게 했어요.',
        sceneSummary: '이미 기한을 놓친 자료는 완성한 부분부터 먼저 보내고 남은 일정을 바로 알렸어요.',
        deferred: false
      },
      {
        text: '완벽하게 끝낸 뒤 말하고 싶어서, 상대가 진행 상황을 물어볼 때까지 따로 알리지 않고 작업한다.',
        outcome: '잘 마무리해서 보내려는 마음이 컸지만, 연락이 없는 동안 상대는 진행 상황을 알 수 없었어요.',
        sceneSummary: '이미 기한을 놓친 자료는 완벽하게 끝낸 뒤 말하고 싶어 상대가 물을 때까지 알리지 않았어요.',
        deferred: true
      },
      {
        text: '마무리에 필요한 시간을 먼저 확인한 뒤, 사과와 함께 새로 맞출 수 있는 기한을 협의한다.',
        outcome: '무작정 기다리게 두지 않고, 현실적으로 끝낼 수 있는 새 기한을 함께 정해 수습했어요.',
        sceneSummary: '이미 기한을 놓친 자료는 필요한 시간을 확인해 사과하고 새 기한을 협의했어요.',
        deferred: false
      }
    ]
  }
];

export const ENDINGS = [
  {
    id: 'steady_helmsman',
    icon: '🧭',
    title: '항로를 챙기는 조타수',
    subtitle: 'Steady Helmsman',
    stamp: 'PLAY STYLE · ROUTE CHECKED',
    summary:
      '이번 8개 장면에서는 할 일·요청·대화·일정 변경까지 모두 스스로 매듭을 지었어요. 취미를 즐기거나 휴식을 정해 두는 순간에도 하기로 한 약속의 선을 놓치지 않는 플레이 스타일이 드러납니다.'
  },
  {
    id: 'moment_detour',
    icon: '🌙',
    title: '한 템포 쉬어가는 밤하늘 항해사',
    subtitle: 'Starlight Detour Navigator',
    stamp: 'PLAY STYLE · ONE DETOUR',
    summary:
      '대부분의 약속과 역할은 제때 정리했지만, 특정한 한 장면에서는 마음이 무거워 잠시 뒤로 물러났어요. 어떤 상황에서 유독 손이 멈췄는지 한 장면만 짚어 보면 다음엔 훨씬 수월하게 넘길 수 있어요.'
  },
  {
    id: 'quiet_harbor',
    icon: '💬',
    title: '말문이 막히는 항구 여행자',
    subtitle: 'Quiet Harbor Traveler',
    stamp: 'PLAY STYLE · CONVERSATION PAUSE',
    summary:
      '할 일과 일정은 비교적 잘 챙기는 편이지만, 지치거나 미안한 감정이 섞이는 대화 장면 앞에서는 말을 꺼내지 못하고 멈추는 흐름이 보였어요. 말투가 서툴러도 "내일 이야기하자"처럼 시간만 먼저 정해 두면 부담이 한결 줄어듭니다.'
  },
  {
    id: 'paperwork_drifter',
    icon: '📋',
    title: '일정표 앞의 별빛 표류자',
    subtitle: 'Schedule Star Drifter',
    stamp: 'PLAY STYLE · TASK DRIFT',
    summary:
      '여러 상황 중에서 막막하거나 연락이 번거롭게 느껴지는 장면 몇 곳에서 결정을 뒤로 미뤘어요. 처음부터 완벽하게 끝내려 하기보다 모르는 부분을 묻거나 가능한 범위부터 먼저 알리는 쪽이 다음 단계로 넘어가기 쉬워집니다.'
  },
  {
    id: 'neverland_harbor',
    icon: '✦',
    title: '네버랜드로 잠시 피신한 항해자',
    subtitle: 'Neverland Shelter Voyager',
    stamp: 'PLAY STYLE · HARBOR SHELTER',
    summary:
      '이번 플레이에서는 공과금·서류·예약·대화처럼 부담이 올라오는 장면 다수에서 일단 덮어 두거나 연락을 미루는 선택이 이어졌어요. 지금 가장 크게 걸리는 한 가지만 골라 "어디까지 할 수 있는지 먼저 알리기"부터 시도해 보세요.'
  }
];

export const REFLECTION_QUESTION =
  '최근 한 달을 떠올려 보세요. 이번 게임에서 미룬 것과 비슷한 일을 실제로 미뤄 기한을 놓치거나 다른 사람이 대신 맡은 적이 있나요?';

export const REFLECTION_OPTIONS = [
  {
    id: 'no_similar',
    label: '비슷한 상황이 없었어요',
    note: '최근 한 달에는 비슷한 부담 상황이 없었군요. 다음번에 비슷한 장면이 왔을 때 이번 플레이에서 챙겼던 선택을 떠올려 볼 수 있어요.'
  },
  {
    id: 'did_not_defer',
    label: '그런 상황은 있었지만 그러지 않았어요',
    note: '게임에서는 다른 선택을 눌러 봤더라도, 실제 일상에서는 그 일을 직접 마무리했네요. 실제로 챙겼던 그 방법이 나에게 잘 맞는 기준일 수 있어요.'
  },
  {
    id: 'once',
    label: '한 번 있었어요',
    note: '가끔 부담이 겹칠 때 한 번쯤 멈칫하는 일은 누구에게나 생겨요. 그때 혼자 안고 있다가 놓쳤는지, 먼저 연락하기가 어려웠는지 돌아보면 도움이 됩니다.'
  },
  {
    id: 'several',
    label: '여러 번 있었어요',
    note: '비슷한 상황이 반복되었다면 의지 문제라기보다 시작 문턱이나 연락 방식이 무겁게 느껴졌을 가능성이 커요. 한 영역에서만이라도 "부분 진행 알리기"를 연습해 보세요.'
  },
  {
    id: 'skip',
    label: '건너뛰기',
    note: '답변을 건너뛰었어요. 필요할 때 언제든 다시 돌아보셔도 괜찮아요.'
  }
];

export function calculateHudCounts(answers) {
  let handled = 0;
  let deferred = 0;

  EPISODES.forEach((ep, idx) => {
    const choiceIdx = answers[idx];
    if (choiceIdx === null || choiceIdx === undefined) return;
    const chosen = ep.choices[choiceIdx];
    if (chosen && chosen.deferred) {
      deferred += 1;
    } else {
      handled += 1;
    }
  });

  return {
    handled,
    deferred,
    remaining: EPISODES.length - (handled + deferred)
  };
}

function buildSpotlightScenes(sceneRecords, domainStats, totalHandled, totalDeferred) {
  if (totalHandled > 0 && totalDeferred > 0) {
    const deferredScenes = sceneRecords.filter((s) => s.deferred);
    const handledScenes = sceneRecords.filter((s) => !s.deferred);

    let chosenDeferred = deferredScenes[0];
    if (domainStats.conversation.deferred === 2) {
      chosenDeferred = deferredScenes.find((s) => s.domain === 'conversation') || deferredScenes[0];
    }

    const preferredOrder = [2, 1, 3, 7, 4, 8, 5, 6];
    let chosenHandled = handledScenes.find((s) => s.domain !== chosenDeferred.domain);
    if (!chosenHandled) {
      for (const epId of preferredOrder) {
        const match = handledScenes.find((s) => s.episodeId === epId);
        if (match) {
          chosenHandled = match;
          break;
        }
      }
    }
    if (!chosenHandled) {
      chosenHandled = handledScenes[0];
    }

    return [
      { role: '챙긴 장면', ...chosenHandled },
      { role: '미룬 장면', ...chosenDeferred }
    ];
  }

  if (totalDeferred === 0) {
    const pickA =
      sceneRecords.find((s) => s.episodeId === 2) || sceneRecords[0];
    const pickB =
      sceneRecords.find((s) => s.episodeId === 5) ||
      sceneRecords.find((s) => s.domain !== pickA.domain) ||
      sceneRecords[1];

    return [
      { role: '챙긴 장면 1', ...pickA },
      { role: '챙긴 장면 2', ...pickB }
    ];
  }

  const pickA = sceneRecords.find((s) => s.episodeId === 1) || sceneRecords[0];
  const pickB =
    sceneRecords.find((s) => s.episodeId === 5) ||
    sceneRecords.find((s) => s.domain !== pickA.domain) ||
    sceneRecords[1];

  return [
    { role: '미룬 장면 1', ...pickA },
    { role: '미룬 장면 2', ...pickB }
  ];
}

export function computePlayResult(answers) {
  const domainStats = {};
  DOMAIN_KEYS.forEach((k) => {
    domainStats[k] = { handled: 0, deferred: 0, scenes: [] };
  });

  const sceneRecords = EPISODES.map((ep, idx) => {
    const rawChoiceIdx = answers[idx];
    const choiceIdx = rawChoiceIdx !== null && rawChoiceIdx !== undefined ? rawChoiceIdx : 0;
    const chosen = ep.choices[choiceIdx];

    const record = {
      episodeId: ep.id,
      title: ep.title,
      tag: ep.tag,
      domain: ep.domain,
      deferred: Boolean(chosen.deferred),
      choiceText: chosen.text,
      sceneSummary: chosen.sceneSummary
    };

    if (record.deferred) {
      domainStats[ep.domain].deferred += 1;
    } else {
      domainStats[ep.domain].handled += 1;
    }
    domainStats[ep.domain].scenes.push(record);

    return record;
  });

  const totalDeferred = sceneRecords.filter((s) => s.deferred).length;
  const totalHandled = EPISODES.length - totalDeferred;

  let ending;
  if (totalDeferred === 0) {
    ending = ENDINGS[0];
  } else if (totalDeferred >= 5) {
    ending = ENDINGS[4];
  } else if (domainStats.conversation.deferred === 2) {
    ending = ENDINGS[2];
  } else if (totalDeferred === 1) {
    ending = ENDINGS[1];
  } else {
    ending = ENDINGS[3];
  }

  const repeatedDeferredDomains = DOMAIN_KEYS.filter((k) => domainStats[k].deferred === 2).map((k) => ({
    key: k,
    label: DOMAIN_META[k].label,
    scenes: domainStats[k].scenes
  }));

  const spotlightScenes = buildSpotlightScenes(sceneRecords, domainStats, totalHandled, totalDeferred);

  return {
    answers: answers.slice(),
    ending,
    totalHandled,
    totalDeferred,
    domainStats,
    sceneRecords,
    spotlightScenes,
    repeatedDeferredDomains,
    showReflection: totalDeferred > 0
  };
}

export function buildShareText(result) {
  const lines = [
    '[✦ 네버랜드행 티켓 — 플레이 리포트]',
    `플레이 스타일: ${result.ending.icon} ${result.ending.title} (${result.ending.subtitle})`,
    `• 챙긴 장면: ${result.totalHandled}개 / 미룬 장면: ${result.totalDeferred}개`,
    '',
    '[내 선택의 두 장면]',
    `- ${result.spotlightScenes[0].sceneSummary}`,
    `- ${result.spotlightScenes[1].sceneSummary}`
  ];

  if (result.repeatedDeferredDomains.length > 0) {
    lines.push('');
    lines.push('[같은 영역에서 반복된 선택]');
    result.repeatedDeferredDomains.forEach((d) => {
      const titles = d.scenes.map((s) => s.title).join(', ');
      lines.push(`- ${d.label}: ${titles} 두 장면 모두 미루는 선택을 했어요.`);
    });
  }

  lines.push('');
  lines.push('[영역별 선택 기록]');
  DOMAIN_KEYS.forEach((k) => {
    const stat = result.domainStats[k];
    lines.push(`- ${DOMAIN_META[k].label}: 챙김 ${stat.handled}/2 · 미룸 ${stat.deferred}/2`);
  });

  return lines.join('\n');
}
