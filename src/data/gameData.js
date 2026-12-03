export const DOMAIN_KEYS = ['tasks', 'collaboration', 'conversation', 'recovery'];

export const DOMAIN_META = {
  tasks: {
    label: '맡은 일과 기한',
    icon: '📋',
    desc: '공과금·마감·모임 약속처럼 하기로 한 일을 챙기는 방식'
  },
  collaboration: {
    label: '도움 요청과 역할 분담',
    icon: '🤝',
    desc: '서류·여행·새 방식 앞에서 묻고 역할을 조율하는 방식'
  },
  conversation: {
    label: '불편한 대화와 감정',
    icon: '💬',
    desc: '지치거나 미안하거나 욱할 때 대화를 다루는 방식'
  },
  recovery: {
    label: '일정·경계와 수습',
    icon: '🧭',
    desc: '겹친 예약, 놓친 기한, 부모님과의 의견 차이를 정리하는 방식'
  }
};

export const EPISODES = [
  {
    id: 1,
    domain: 'tasks',
    mood: 'payday',
    tag: 'DAY 1 · 월급날 밤',
    routeNote: '1번 정거장 · 불빛이 켜진 월급날 부두',
    motifTag: '하고 싶은 일만 & 지름 충동 (#7·#15)',
    title: 'EP1. 월급날, 오늘까지인 할인',
    desc: '내일 낼 공과금과 사고 싶던 물건의 할인 마감이 겹쳤다. 둘 다 결제하면 이번 달 생활비가 빠듯하다.',
    chatPrompt: {
      sender: '쇼핑앱 알림',
      time: '오후 10:15',
      text: '[오늘 자정 마감] 찜해둔 한정판 35% 할인! 지금 안 사면 품절 임박'
    },
    choices: [
      {
        text: '일단 자정 전에 결제부터 누르고, 내일 공과금은 며칠 뒤 어떻게든 메울 방법을 찾기로 한다.',
        chatReply: {
          sender: '단톡방 · 지훈',
          time: '오후 10:21',
          text: '야 벌써 삼?? 내일 관리비 낸다며 월급 스쳐지나간 거 실화냐 ㅋㅋ'
        },
        outcome: '사고 싶던 물건은 할인 가격에 챙겼지만, 내일 낼 공과금을 어떻게 처리할지는 뒤로 미뤄졌어요.',
        sceneSummary: '월급날 할인이 겹쳤을 때는 공과금 납부 계획 없이 물건부터 결제했어요.',
        deferred: true
      },
      {
        text: '공과금과 기본 생활비부터 다른 계좌로 빼 둔 뒤, 남은 금액 안에서 감당되면 결제한다.',
        chatReply: {
          sender: '단톡방 · 지훈',
          time: '오후 10:23',
          text: '오 공과금 먼저 빼놓고 지르는 건 인정이지 뭐 샀냐 사진 ㄱㄱ'
        },
        outcome: '낼 공과금을 먼저 챙겨 둔 덕분에, 남은 예산 안에서 부담 없이 선택할 수 있었어요.',
        sceneSummary: '월급날에는 공과금을 먼저 확보해 둔 뒤 남은 돈 안에서 구매를 결정했어요.',
        deferred: false
      },
      {
        text: '이번 달은 공과금부터 바로 송금해 두고, 할인 창은 그냥 닫는다.',
        chatReply: {
          sender: '단톡방 · 지훈',
          time: '오후 10:24',
          text: '너 왤케 평온함 나 방금 10초 남기고 지를 뻔했는데 장바구니 비웠네 ㅋㅋ'
        },
        outcome: '할인은 조금 아쉽지만, 내일 낼 공과금과 이번 달 생활비를 안정적으로 남겨 두었어요.',
        sceneSummary: '월급날에는 공과금부터 먼저 내고 이번 할인은 넘기기로 했어요.',
        deferred: false
      },
      {
        text: '단톡방에 "이거 오늘 안 사면 손해지?" 물어보며 분위기 타서 할부로 일단 결제한다.',
        chatReply: {
          sender: '단톡방 · 지훈',
          time: '오후 10:26',
          text: '우리가 사라고 했다고 진짜 할부 긁었네 내일의 나 파이팅이다 ㅋㅋㅋ'
        },
        outcome: '단톡방 분위기에 힘입어 결제는 마쳤지만, 다음 달 할부금과 내일 공과금이 겹쳐 남았어요.',
        sceneSummary: '월급날에는 공과금 계획을 미루고 단톡방 분위기에 맞춰 할부로 먼저 결제했어요.',
        deferred: true
      },
      {
        text: '공과금 먼저 결제해 두고, 사고 싶은 물건은 다음 달 예산 칸이나 중고 알림에 적어 둔다.',
        chatReply: {
          sender: '단톡방 · 지훈',
          time: '오후 10:25',
          text: '알림 걸어두고 존버하네 근데 다음 달에 더 싸게 뜨면 웃기겠다 ㅋㅋ'
        },
        outcome: '이번 달 공과금을 먼저 정리해 두고, 사고 싶은 물건은 다음 기회로 기한을 옮겨 두었어요.',
        sceneSummary: '월급날에는 공과금부터 결제하고 사고 싶은 물건은 다음 달 예산으로 미뤄 두었어요.',
        deferred: false
      }
    ]
  },
  {
    id: 2,
    domain: 'collaboration',
    mood: 'document',
    tag: 'DAY 2 · 제출 마감 주간',
    routeNote: '2번 정거장 · 낯선 빈칸이 놓인 책상',
    motifTag: '부족한 점 숨기기 & 낯선 서류 (#18·#20)',
    title: 'EP2. 처음 보는 서류, 약점 들키기 싫은 순간',
    desc: '금요일까지 제출할 처음 보는 서류에서 한 칸이 도무지 이해가 안 간다. 괜히 "이것도 몰라?" 소리 들을까 봐 묻기가 망설여진다.',
    chatPrompt: {
      sender: '동기 수빈',
      time: '오후 02:18',
      text: '야 금요일까지 내는 서류 다 썼어? 난 4번 칸 무슨 말인지 하나도 모르겠더라'
    },
    choices: [
      {
        text: '민망해도 담당자에게 바로 연락해 4번 칸에 뭘 써야 하는지 물어보고 직접 제출한다.',
        chatReply: {
          sender: '동기 수빈',
          time: '오후 02:35',
          text: '헐 물어보고 벌써 냈어?? 나도 방금 물어봤는데 진짜 별거 아니었네 고맙 ㅋㅋ'
        },
        outcome: '헷갈리던 항목을 확인하고 나니 생각보다 금방 채워져 기한 안에 제출을 마쳤어요.',
        sceneSummary: '서류가 막혔을 때는 담당자에게 먼저 물어보고 직접 제출했어요.',
        deferred: false
      },
      {
        text: '모르는 칸이 부담스러워서 파일을 닫아 두고 다른 익숙한 일부터 하기로 한다.',
        chatReply: {
          sender: '동기 수빈',
          time: '금요일 오후 06:10',
          text: '야 서류 마감 6시였는데 냈냐? 너 4번 칸 막힌 뒤로 조용해서 물어봄;'
        },
        outcome: '모르는 칸 하나가 계속 걸려 화면을 닫아 두다 보니, 어느새 제출 기한이 지나 버렸어요.',
        sceneSummary: '서류가 막혔을 때는 모르는 칸이 부담스러워 기한이 지나도록 열지 못했어요.',
        deferred: true
      },
      {
        text: '아는 항목부터 먼저 채워 두고, 수요일 오전에 확인해 마무리할 일정을 달력에 잡아 둔다.',
        chatReply: {
          sender: '동기 수빈',
          time: '오후 02:27',
          text: '오 일단 빈칸 빼고 채워두는 거 좋다 나도 내일 오전 알람 맞춰놓음 ㄱㅅㄱㅅ'
        },
        outcome: '할 수 있는 부분부터 적어 두니 막막함이 줄어들고, 확인할 시간도 미리 확보해 두었어요.',
        sceneSummary: '서류가 막혔을 때는 아는 부분부터 채워 두고 확인할 일정을 잡아 두었어요.',
        deferred: false
      },
      {
        text: '수빈이에게 "나도 4번 모르겠다, 같이 안내문 보고 담당자님께 물어보자"고 답장한다.',
        chatReply: {
          sender: '동기 수빈',
          time: '오후 02:29',
          text: 'ㅋㅋㅋ 나만 모르는 줄 알고 식은땀 났네 같이 물어보자 든든하다'
        },
        outcome: '혼자 모른다는 부담을 내려놓고 동료와 함께 확인해 기한 안에 제출을 마쳤어요.',
        sceneSummary: '서류가 막혔을 때는 동료에게도 모른다고 말하고 함께 확인해 제출했어요.',
        deferred: false
      },
      {
        text: '모르는 걸 들키기 싫어서 수빈이에겐 "아 대충 봤는데 별거 없던데?" 해 두고 서류는 손도 못 댄 채 둔다.',
        chatReply: {
          sender: '동기 수빈',
          time: '금요일 오후 05:45',
          text: '너 별거 없다며 아직도 제출 목록에 이름 없는데 괜찮음? 15분 남음 ㄷㄷ'
        },
        outcome: '괜찮은 척 넘기느라 묻지도 못하고 시간을 보내다가 결국 서류 제출 기한을 넘겼어요.',
        sceneSummary: '서류가 막혔을 때 모르는 걸 숨기며 괜찮은 척하다가 결국 기한을 넘겼어요.',
        deferred: true
      }
    ]
  },
  {
    id: 3,
    domain: 'tasks',
    mood: 'deadline',
    tag: 'DAY 3 · 밤 11시 42분',
    routeNote: '3번 정거장 · 밤 11시 42분 단톡방 알림',
    motifTag: '재미있는 거 무한 반복 (#7·#16)',
    title: 'EP3. 밤 11시 42분, 신작 초대장',
    desc: '내일 오전에 팀에 넘길 자료가 아직 절반 남았는데, 밤 11시 42분에 친구 단톡방에서 기다리던 신작 게임 초대 링크가 날아왔다.',
    chatPrompt: {
      sender: '민수',
      time: '오후 11:42',
      text: '야 서버 열림 ㅋㅋㅋㅋ 지금 안 들어오면 닉네임 다 털림 빨리 와'
    },
    choices: [
      {
        text: '닉네임만 선점하기 (게임은 안 하고 딱 3분만 이름 잡고 바로 끈다)',
        followUp: {
          alert: '이미 사용 중인 닉네임입니다.',
          desc: '늘 쓰던 닉네임이 이미 털렸다. 화면엔 커스터마이징 창이 열렸고, 단톡방 알림이 또 울린다.',
          chatPrompt: {
            sender: '민수',
            time: '오후 11:45',
            text: '야 어디감 아직도 닉네임 정함? 튜토리얼 10분이면 끝남 ㄱㄱ'
          },
          choices: [
            {
              text: '뒤에 아무 숫자나 붙여서 30초 만에 저장하고 바로 게임을 끈다.',
              chatReply: {
                sender: '민수',
                time: '오후 11:46',
                text: '닉네임 뒤에 7742 붙이고 바로 오프라인 떴네 진짜 광기다 ㅋㅋㅋ'
              },
              outcome: '닉네임만 급히 저장하고 작업 창으로 돌아와, 다음 날 오전 약속 시간에 맞춰 자료를 보냈어요.',
              sceneSummary: '닉네임이 중복됐을 때도 숫자만 붙여 바로 게임을 끄고 다음 날 자료를 제때 보냈어요.',
              deferred: false
            },
            {
              text: '이왕 켠 김에 안 겹치는 레어 닉네임 찾고 튜토리얼 한 판만 돌린다.',
              chatReply: {
                sender: '민수',
                time: '오전 09:12',
                text: '얘 새벽 3시까지 접속 중이던데 자료 보냈냐 생존신고 좀 ㅋㅋㅋ'
              },
              outcome: '레어 닉네임을 고르다 튜토리얼과 첫 퀘스트까지 이어졌고, 다음 날 오전 약속한 자료 전달 시간을 넘겼어요.',
              sceneSummary: '닉네임만 선점하려다 튜토리얼까지 이어져서 다음 날 오전 자료 전달 시간을 넘겼어요.',
              deferred: true
            }
          ]
        }
      },
      {
        text: '초대 링크는 일단 닫고, 내일 오전에 넘길 자료부터 마저 끝낸다.',
        chatReply: {
          sender: '민수',
          time: '오후 11:44',
          text: 'ㅇㅋ 내일 닉네임 \'김전사4829\' 남으면 그거 써라 ㅋㅋㅋ'
        },
        outcome: '유혹을 뒤로하고 밤에 자료를 마무리해 두어, 다음 날 오전 약속 시간에 그대로 전달했어요.',
        sceneSummary: '밤 11시 42분에 게임 초대가 왔을 때는 내일 넘길 자료부터 마저 끝내 제때 보냈어요.',
        deferred: false
      },
      {
        text: '지금 바로 접속해서 친구들이랑 첫 퀘스트부터 같이 달린다.',
        chatReply: {
          sender: '민수',
          time: '오전 09:08',
          text: '어제 보스 깬 건 레전드였는데 너 아침 자료 낸다며 지금 일어났냐 ㅋㅋ'
        },
        outcome: '친구들과 첫 퀘스트를 신나게 달리다 새벽을 넘겼고, 다음 날 오전 약속한 시간에 자료를 보내지 못했어요.',
        sceneSummary: '밤 11시 42분에 바로 게임에 접속해 플레이하다가 다음 날 오전 자료 전달 시간을 넘겼어요.',
        deferred: true
      },
      {
        text: '알람을 딱 40분 맞춰 두고 서버 구경만 짧게 한 뒤 작업 창으로 돌아온다.',
        chatReply: {
          sender: '민수',
          time: '오전 12:25',
          text: '진짜 알람 울리자마자 파티 탈퇴하고 일하러 가네 성실한 겜돌이 ㄷㄷ'
        },
        outcome: '정해 둔 시간만 짧게 구경한 뒤 남은 작업을 마무리해, 다음 날 오전 약속 시간에 맞춰 자료를 보냈어요.',
        sceneSummary: '밤 11시 42분에는 알람을 맞춰 잠깐 구경한 뒤 남은 작업을 끝내 제때 보냈어요.',
        deferred: false
      },
      {
        text: '접속은 안 하고 설치만 걸어둔 채, 기다리는 동안 직업 추천표랑 공략 영상을 하나씩 본다.',
        chatReply: {
          sender: '민수',
          time: '오전 09:15',
          text: '접속도 안 했으면서 밤새 공략 30개 정독했냐 ㅋㅋㅋ 자료는 어쨌어'
        },
        outcome: '게임에는 안 들어갔지만 공략 영상을 계속 이어 보느라 밤이 깊어졌고, 다음 날 오전 자료를 제때 보내지 못했어요.',
        sceneSummary: '게임 설치만 걸어두고 공략 영상을 계속 보다가 다음 날 오전 자료 전달 시간을 넘겼어요.',
        deferred: true
      }
    ]
  },
  {
    id: 4,
    domain: 'recovery',
    mood: 'calendar',
    tag: 'DAY 4 · 겹쳐 버린 일정',
    routeNote: '4번 정거장 · 일정표가 겹친 목요일 오후',
    motifTag: '귀찮음 미루기 & 연락 어색함 (#14·#8)',
    title: 'EP4. 겹쳐 버린 예약과 \'이따 연락하지 뭐\'',
    desc: '이미 잡아 둔 예약에 다른 일정이 겹쳤고, 지금 연락하면 변경하거나 취소할 수 있다.',
    chatPrompt: {
      sender: '예약 알림',
      time: '오전 11:05',
      text: '[내일 오후 3시 예약 안내] 일정 변경·취소는 오늘 오후 6시 전까지 연락 부탁드립니다.'
    },
    choices: [
      {
        text: '전화하기 어색해서 "이따 저녁에 연락하지 뭐" 하며 알림을 슬쩍 밀어 둔다.',
        chatReply: {
          sender: '예약 안내',
          time: '다음 날 오후 03:20',
          text: '안녕하세요, 예약 시간 지나서 연락드렸습니다. 다음 이용 시 변경 연락 부탁드려요.'
        },
        outcome: '이따 연락하자고 미루다 결국 오후 6시와 예약 시간이 지나가면서, 상대 쪽 일정도 비게 되었어요.',
        sceneSummary: '겹친 예약은 연락이 어색해 이따 하겠다고 미루다 예약 시간을 넘겼어요.',
        deferred: true
      },
      {
        text: '달력을 열어 가능한 날짜를 확인하고 지금 바로 새 날짜로 변경 연락을 넣는다.',
        chatReply: {
          sender: '예약 안내',
          time: '오전 11:12',
          text: '네 확인되었습니다! 다음 주 목요일 오후 4시로 변경 완료해 드렸습니다 :)'
        },
        outcome: '일정이 겹친 걸 확인하자마자 새 날짜를 잡아 두어 번거로움을 줄였어요.',
        sceneSummary: '겹친 예약은 가능한 날짜를 확인해 바로 새 날짜로 옮겨 두었어요.',
        deferred: false
      },
      {
        text: '다음 일정이 아직 확실하지 않아, 우선 이번 예약부터 취소하겠다고 미리 연락한다.',
        chatReply: {
          sender: '예약 안내',
          time: '오전 11:14',
          text: '미리 연락 주셔서 감사합니다! 취소 처리 완료했고, 편하실 때 다시 예약해 주세요.'
        },
        outcome: '새 날짜를 당장 못 정하더라도 먼저 취소 연락을 남겨 두어 빈자리가 생기지 않게 했어요.',
        sceneSummary: '겹친 예약은 다음 일정이 불확실해 우선 취소 연락을 미리 했어요.',
        deferred: false
      },
      {
        text: '막상 내일 되면 어떻게든 시간 날 수도 있겠지 싶어서 따로 연락하지 않고 내일까지 지켜본다.',
        chatReply: {
          sender: '예약 안내',
          time: '다음 날 오후 03:15',
          text: '예약 시간 15분 경과되어 노쇼로 자동 취소 처리되었습니다.'
        },
        outcome: '막연하게 될 거라 기대하며 연락을 안 하고 기다리다가 결국 예약 시간을 넘겨 버렸어요.',
        sceneSummary: '겹친 예약은 어떻게든 되겠지 하며 연락 없이 두었다가 노쇼가 되었어요.',
        deferred: true
      },
      {
        text: '전화가 부담스러우니 대신 문자나 앱 채팅으로 변경 가능한 시간대를 지금 바로 문의한다.',
        chatReply: {
          sender: '예약 안내',
          time: '오전 11:16',
          text: '채팅 문의 확인했습니다! 토요일 오전 11시 자리 남아 있어서 바로 옮겨드렸어요.'
        },
        outcome: '전화 대신 편한 연락 수단으로 바꿔 바로 변경을 마쳤어요.',
        sceneSummary: '겹친 예약은 전화가 부담스러워 문자·채팅으로 바로 일정을 변경했어요.',
        deferred: false
      }
    ]
  },
  {
    id: 5,
    domain: 'conversation',
    mood: 'talk',
    tag: 'DAY 5 · 지친 저녁',
    routeNote: '5번 정거장 · 바람이 잦아든 저녁 항구',
    motifTag: '밖에선 다정, 가까운 사람에겐 방전 (#5·#6·#8)',
    title: 'EP5. 밖에선 다정한데, 지친 저녁 가까운 사람 앞에서',
    desc: '낮에 밖에서는 웃으며 다정하게 대하느라 진이 다 빠졌는데, 집에 오자마자 가까운 사람이 같이 정해야 할 문제를 꺼냈다.',
    chatPrompt: {
      sender: '연우',
      time: '오후 09:30',
      text: '있잖아, 우리 다음 달 같이 정해야 할 거 얘기 좀 해도 돼? 아까 밖에서 통화할 땐 목소리 괜찮던데.'
    },
    choices: [
      {
        text: '"오늘은 밖에서 기운을 다 써서 잘 못 들을 것 같아. 내일 저녁에 산책하면서 내가 먼저 얘기 꺼낼게."라고 말한다.',
        chatReply: {
          sender: '연우',
          time: '오후 09:33',
          text: '아 밖에서 고생 많았네 ㅠ 알겠어 오늘은 푹 쉬고 내일 저녁에 걷자!'
        },
        outcome: '오늘 쉬어야 한다는 상태를 솔직히 알리고, 다음 날 약속한 시간에 먼저 대화를 열었어요.',
        sceneSummary: '지친 날 꺼내진 대화는 내일 시간을 정해 두고 다음 날 먼저 다시 꺼냈어요.',
        deferred: false
      },
      {
        text: '"아 나 지금 피곤해, 나중에 얘기하자."라고 넘긴 뒤, 상대가 다시 물을 때까지 먼저 꺼내지 않는다.',
        chatReply: {
          sender: '연우',
          time: '일요일 오후 04:10',
          text: '저번에 얘기하려던 거… 언제 시간 괜찮은지 내가 또 물어봐야 해?'
        },
        outcome: '그날의 부담은 잠시 피했지만, 같이 정해야 할 문제는 상대가 다시 꺼낼 때까지 미뤄진 채 남았어요.',
        sceneSummary: '지친 날 꺼내진 대화는 나중에 얘기하자고 넘긴 뒤 상대가 다시 꺼낼 때까지 기다렸어요.',
        deferred: true
      },
      {
        text: '"오늘 기운이 많이 없긴 한데, 꼭 정해야 하는 부분만 10분만 짧게 먼저 맞추자."며 가능한 만큼 이야기한다.',
        chatReply: {
          sender: '연우',
          time: '오후 09:45',
          text: '피곤할 텐데 핵심만 먼저 잡아줘서 고마워! 나머진 주말에 천천히 하자'
        },
        outcome: '컨디션이 완벽하진 않았지만, 지금 할 수 있는 범위 안에서 서로의 생각을 맞추었어요.',
        sceneSummary: '지친 날에도 지금 가능한 만큼 대화를 나누어 급한 부분부터 정리했어요.',
        deferred: false
      },
      {
        text: '"밖에서 일하느라 죽겠는데 왜 하필 지금 꺼내?"라며 짜증부터 내고 방으로 들어가 버린다.',
        chatReply: {
          sender: '연우',
          time: '오후 09:38',
          text: '나한테 화낼 일은 아니잖아… 기분 풀리면 얘기해.'
        },
        outcome: '낮에 쌓인 피로가 가까운 사람에게 튀면서 대화가 끊기고 문제도 그대로 남았어요.',
        sceneSummary: '지친 날 꺼내진 대화 앞에서 짜증부터 내고 자리를 피해 대화가 멈췄어요.',
        deferred: true
      },
      {
        text: '말할 기운은 없지만 피하고 싶지 않아, "오늘 밤엔 좀 쉬고 내일 점심때 메모로 내 생각 먼저 보내줄게"라고 정해 둔다.',
        chatReply: {
          sender: '연우',
          time: '오후 09:34',
          text: '오 메모로 정리해 주는 거 너무 좋지! 오늘 푹 자고 내일 점심에 보자~'
        },
        outcome: '말이 안 나오는 날에도 회피하지 않고 다음 날 먼저 공유할 방식과 시간을 정해 두었어요.',
        sceneSummary: '지친 날에는 다음 날 점심에 메모로 내 생각을 먼저 보내기로 정하고 공유했어요.',
        deferred: false
      }
    ]
  },
  {
    id: 6,
    domain: 'conversation',
    mood: 'apology',
    tag: 'DAY 6 · 놓쳐 버린 시간',
    routeNote: '6번 정거장 · 시계가 어긋난 토요일 광장',
    motifTag: '실수 변명 & 날짜·기념일 깜빡 (#1·#2)',
    title: 'EP6. 약속 시간을 착각했을 때 — 변명 vs 사과',
    desc: '약속 날짜와 시간을 내가 완전히 착각해서 친구가 카페에서 30분째 기다렸다. 머릿속엔 변명과 민망함이 동시에 올라온다.',
    chatPrompt: {
      sender: '도현',
      time: '오후 01:28',
      text: '야 너 어디야? 오늘 1시에 보기로 했잖아 나 카페에서 아아 반이나 마심 ㅠ'
    },
    choices: [
      {
        text: '변명 없이 시간을 착각해 기다리게 해서 미안하다고 담백하게 사과하고, 다시 만날 날짜를 잡는다.',
        chatReply: {
          sender: '도현',
          time: '오후 01:31',
          text: 'ㅇㅋ 사람인데 착각할 수도 있지 ㅋㅋ 다음 주 토요일엔 알람 3개 맞춰라'
        },
        outcome: '잘못을 솔직하게 전하고 새 일정을 바로 잡으면서 어색함을 길게 끌지 않았어요.',
        sceneSummary: '약속 시간을 착각했을 때는 담백하게 사과하고 다시 만날 약속을 잡았어요.',
        deferred: false
      },
      {
        text: '"내 머릿속 시계가 제멋대로 갔네, 진짜 미안해!"라며 평소처럼 유쾌하게 풀되 진심으로 사과하고 친구가 편한 시간을 묻는다.',
        chatReply: {
          sender: '도현',
          time: '오후 01:32',
          text: '머릿속 시계 ㅋㅋㅋㅋ 아 킹받는데 미안하다니까 봐준다 다음엔 커피 쏴라'
        },
        outcome: '평소 말투로 긴장을 조금 풀면서도 분명히 사과하고, 친구가 편한 시간에 맞춰 다시 약속을 잡았어요.',
        sceneSummary: '약속 시간을 착각했을 때는 평소처럼 유쾌하게 말하되 진심으로 사과하고 친구가 편한 시간을 물었어요.',
        deferred: false
      },
      {
        text: '너무 미안하고 민망해서 친구 메시지를 바로 열어보지 못한 채 시간만 보낸다.',
        chatReply: {
          sender: '도현',
          time: '오후 02:15',
          text: '야 1도 안 사라지네… 무슨 일 있는 거 아니면 답장 좀 줘 나 그냥 간다'
        },
        outcome: '어떻게 말해야 할지 막막해 메시지를 열어보지 못하는 사이, 친구의 기다림이 길어졌어요.',
        sceneSummary: '약속 시간을 착각했을 때는 미안하고 민망해 친구의 메시지를 계속 열어보지 못했어요.',
        deferred: true
      },
      {
        text: '미안하다는 말 대신 "네가 저번에 2시라고 하지 않았어? 카톡이 헷갈렸네"라며 상황 탓부터 늘어놓는다.',
        chatReply: {
          sender: '도현',
          time: '오후 01:33',
          text: '위에 스크롤 올려봐 내가 1시라고 두 번 썼잖아;; 미안하단 말이 그렇게 어렵냐'
        },
        outcome: '실수를 인정하기보다 변명부터 꺼내면서 사과도, 다음 약속 정리도 어긋나고 말았어요.',
        sceneSummary: '약속 시간을 착각했을 때는 사과 대신 상대 탓과 변명부터 늘어놓았어요.',
        deferred: true
      },
      {
        text: '바로 전화 걸어 진심으로 사과하고, 지금 달려갈 수 있는지 아니면 다음 약속으로 미룰지 친구 의사를 먼저 묻는다.',
        chatReply: {
          sender: '도현',
          time: '오후 01:34',
          text: '전화 바로 와서 깜짝 놀랐네 ㅋㅋ 나 3시까진 시간 되니까 천천히 와!'
        },
        outcome: '숨거나 변명하지 않고 바로 연락해 친구의 일정에 맞춰 수습했어요.',
        sceneSummary: '약속 시간을 착각했을 때는 바로 전화해 사과하고 친구 일정에 맞춰 조율했어요.',
        deferred: false
      }
    ]
  },
  {
    id: 7,
    domain: 'collaboration',
    mood: 'travel',
    tag: 'DAY 7 · 여행 준비',
    routeNote: '7번 정거장 · 지도를 펼쳐 둔 밤의 갑판',
    motifTag: '내 얘기만 & 역할 선 긋기 (#7·#9·#17)',
    title: 'EP7. 여행 숙소 예약 — \'누가 하겠지\' vs 역할 분담',
    desc: '친구들과 가는 여행에서 숙소 예약은 내가 맡았고 오늘까지 정하기로 했는데, 정작 하고 싶던 맛집 구경만 하다 숙소는 아직 못 골랐다.',
    chatPrompt: {
      sender: '여행방 · 하린',
      time: '오후 08:12',
      text: '다들 숙소 오늘까지 잡기로 했지! 너가 숙소 맡았잖아~ 괜찮은 데 골랐어?'
    },
    choices: [
      {
        text: '답장을 미루며 아무 말 없이 두다가, 결국 출발이 가까워질 때까지 미적거린다.',
        chatReply: {
          sender: '여행방 · 하린',
          time: '다음 날 오후 07:40',
          text: '방 다 나가서 그냥 내가 급하게 잡았어;; 다음엔 못 하면 미리 말해줘'
        },
        outcome: '미리 사정을 알리지 못한 채 시간이 흘러, 원래 내가 맡았던 일을 친구가 대신 떠안게 되었어요.',
        sceneSummary: '맡았던 여행 숙소 예약은 아무 말 없이 두다가 결국 친구가 대신 처리하게 되었어요.',
        deferred: true
      },
      {
        text: '단톡방에 친구들 조건을 물어본 뒤, 후보를 추려 오늘 안에 내가 직접 예약한다.',
        chatReply: {
          sender: '여행방 · 하린',
          time: '오후 09:15',
          text: '오 뷰 미쳤다!! 고생 많았어 결제 링크 보내줘 바로 정산할게 ㅎㅎ'
        },
        outcome: '서로 원하는 조건을 확인하고 맡은 역할을 기한 안에 깔끔하게 마쳤어요.',
        sceneSummary: '여행 숙소 예약은 친구 의견을 듣고 약속한 날에 내가 직접 마무리했어요.',
        deferred: false
      },
      {
        text: '이번 주 일정이 빠듯하다고 미리 말하고, 숙소 대신 교통·식당 정리를 맡기로 서로 합의해 역할을 바꾼다.',
        chatReply: {
          sender: '여행방 · 하린',
          time: '오후 08:25',
          text: '아 진짜? 그럼 숙소는 내가 볼 테니까 너가 기차표랑 맛집 싹 정리해 줘 콜!'
        },
        outcome: '혼자 버티거나 그냥 넘기지 않고, 미리 사정을 공유해 서로 납득하는 방식으로 역할을 나누었어요.',
        sceneSummary: '여행 숙소 예약이 어려워지자 미리 알리고 서로 합의해 다른 역할과 바꾸었어요.',
        deferred: false
      },
      {
        text: '숙소 얘기는 슬쩍 흘려듣고, 내가 찾아둔 맛집 링크만 잔뜩 올리며 자연스럽게 화제를 돌린다.',
        chatReply: {
          sender: '여행방 · 하린',
          time: '오후 08:20',
          text: '맛집 좋은데 그래서 우리 잠은 어디서 자냐고 ㅋㅋㅋ 숙소 얘기부터 하자'
        },
        outcome: '하고 싶은 맛집 얘기만 꺼내며 맡은 역할을 비껴가다 숙소 결정이 계속 밀렸어요.',
        sceneSummary: '여행 숙소 예약 질문은 흘려듣고 하고 싶은 맛집 얘기만 꺼내 화제를 돌렸어요.',
        deferred: true
      },
      {
        text: '"혼자 고르기엔 취향이 갈릴 것 같아, 후보 3개만 지금 올릴게 10시까지 투표해 줘 내가 바로 결제할게!"라고 올린다.',
        chatReply: {
          sender: '여행방 · 하린',
          time: '오후 10:04',
          text: '후보 3개 깔끔하다 2번 압승이네 ㅋㅋㅋ 바로 예약 가자!'
        },
        outcome: '의견을 모으는 방식까지 함께 제안하고 맡은 예약은 직접 마무리했어요.',
        sceneSummary: '여행 숙소 예약은 후보 3개를 추려 투표를 받은 뒤 오늘 안에 직접 결제했어요.',
        deferred: false
      }
    ]
  },
  {
    id: 8,
    domain: 'recovery',
    mood: 'overdue',
    tag: 'DAY 8 · 지나간 기한',
    routeNote: '8번 정거장 · 아침 안개가 걷히는 부두',
    motifTag: '괜찮은 척 둘러대기 & 약점 숨기기 (#1·#15·#18)',
    title: 'EP8. 이미 기한을 놓쳤다면 — \'괜찮은 척 숨기기\' vs 바로 수습',
    desc: '어제까지 보내기로 한 자료를 깜빡했다. 아침에야 알아차렸고, 부족한 상태로 보여주기 싫어 완벽히 끝낸 뒤 "원래 지금 보내려 했다"고 말하고 싶은 마음이 올라온다.',
    chatPrompt: {
      sender: '팀원 지민',
      time: '오전 09:05',
      text: '좋은 아침! 혹시 어제 보내주시기로 했던 자료 메일함에 안 보여서요~ 확인 부탁드려요!'
    },
    choices: [
      {
        text: '지금 완성한 부분부터 먼저 보내고, 나머지 분량을 언제까지 넘길지 바로 알린다.',
        chatReply: {
          sender: '팀원 지민',
          time: '오전 09:11',
          text: '먼저 보내주셔서 감사해요! 앞부분부터 보고 있을게요 나머지는 오후에 주세요~'
        },
        outcome: '실수를 숨기지 않고 현재 진행 상황을 먼저 공유해 상대가 다음 일정을 맞출 수 있게 했어요.',
        sceneSummary: '이미 기한을 놓친 자료는 완성한 부분부터 먼저 보내고 남은 일정을 바로 알렸어요.',
        deferred: false
      },
      {
        text: '완벽하게 끝낸 뒤 보내고 싶어서, 일단 답장을 미루고 상대가 다시 찾을 때까지 조용히 작업한다.',
        chatReply: {
          sender: '팀원 지민',
          time: '오전 11:40',
          text: '혹시 오전 중에 받기 어려울까요? 회의가 12시라서 진행 여부만이라도 알려주세요 ㅠ'
        },
        outcome: '잘 마무리해서 보내려는 마음이 컸지만, 연락이 없는 동안 상대는 진행 상황을 알 수 없었어요.',
        sceneSummary: '이미 기한을 놓친 자료는 완벽하게 끝낸 뒤 말하고 싶어 상대가 물을 때까지 알리지 않았어요.',
        deferred: true
      },
      {
        text: '마무리에 필요한 시간을 먼저 확인한 뒤, 솔직히 사과하고 새로 맞출 수 있는 기한을 협의한다.',
        chatReply: {
          sender: '팀원 지민',
          time: '오전 09:12',
          text: '말씀해 주셔서 감사해요! 그럼 오후 2시 기준으로 일정 맞춰 둘게요 파이팅!'
        },
        outcome: '무작정 기다리게 두지 않고, 현실적으로 끝낼 수 있는 새 기한을 함께 정해 수습했어요.',
        sceneSummary: '이미 기한을 놓친 자료는 필요한 시간을 확인해 사과하고 새 기한을 협의했어요.',
        deferred: false
      },
      {
        text: '"어? 어제 보냈는데 메일 오류 났나 보네요~" 하고 둘러댄 뒤, 그제야 급하게 파일을 열기 시작한다.',
        chatReply: {
          sender: '팀원 지민',
          time: '오전 09:18',
          text: '아 혹시 보낸 편지함 스크린샷이나 파일 다시 올려주실 수 있을까요? 지금 바로 필요해서요!'
        },
        outcome: '당장의 체면을 가리려 거짓말로 둘러댔다가 일정과 신뢰가 더 꼬여 버렸어요.',
        sceneSummary: '이미 기한을 놓친 자료를 메일 오류라고 둘러댄 뒤 급하게 작업을 시작했어요.',
        deferred: true
      },
      {
        text: '바로 사과하고 "지금 마무리 중인데, 오전 회의에 꼭 필요한 페이지부터 먼저 보내드릴까요?"라고 우선순위를 맞춘다.',
        chatReply: {
          sender: '팀원 지민',
          time: '오전 09:09',
          text: '앗 그럼 2장 요약 페이지만 먼저 주시면 회의 진행 딱 맞아요! 감사합니다!'
        },
        outcome: '실수를 인정하고 상대에게 당장 필요한 부분부터 조율해 막힘 없이 수습했어요.',
        sceneSummary: '이미 기한을 놓친 자료는 바로 사과한 뒤 상대에게 꼭 필요한 부분부터 먼저 보냈어요.',
        deferred: false
      }
    ]
  },
  {
    id: 9,
    domain: 'tasks',
    mood: 'party',
    tag: 'DAY 9 · 오랜만의 모임 밤',
    routeNote: '9번 정거장 · 불빛이 번쩍이는 모임 테이블',
    motifTag: '모임에서 돋보이기 & 허세·허풍 (#3·#15)',
    title: 'EP9. 오랜만의 모임, 분위기 타서 커지는 허세',
    desc: '오랜만에 모인 자리에서 다들 근황을 꺼낸다. 나도 돋보이고 싶어져, 다음 단체 모임 장소와 예약까지 내가 다 챙기겠다고 크게 약속하고 싶은 기분이 올라온다.',
    chatPrompt: {
      sender: '동창 단톡방 · 재원',
      time: '오후 10:08',
      text: '오 너 요즘 잘나간다며 ㅋㅋ 다음 달 단체 모임 장소랑 일정 네가 싹 잡아서 리드할래?'
    },
    choices: [
      {
        text: '"요즘 좀 바빠서 총무 전체는 어렵고, 식당 후보 3곳만 내가 찾아서 올려볼게!"라고 감당할 범위만 맡는다.',
        chatReply: {
          sender: '동창 단톡방 · 재원',
          time: '오후 10:11',
          text: '오 깔끔하네 ㅋㅋ 그럼 식당은 너한테 맡기고 예약이랑 정산은 내가 할게!'
        },
        outcome: '분위기에 휩쓸려 무리하지 않고, 내가 실제로 지킬 수 있는 범위만 분명하게 맡았어요.',
        sceneSummary: '모임 총무를 제안받았을 때 무리하지 않고 식당 후보 찾기까지만 맡기로 했어요.',
        deferred: false
      },
      {
        text: '분위기상 멋있어 보이고 싶어서 "당연하지 내가 싹 다 알아봐 둘게!" 하고 크게 약속부터 던져 둔다.',
        chatReply: {
          sender: '동창 단톡방 · 재원',
          time: '한 달 뒤 오후 02:15',
          text: '야 모임 이번 주 토요일인데 장소 공지 아직도 안 올라왔어… 혹시 깜빡함?;;'
        },
        outcome: '그 자리의 텐션에 맞춰 크게 약속해 놓고 정작 준비를 미루다 모임 직전까지 공지가 비었어요.',
        sceneSummary: '모임에서 돋보이려고 크게 약속부터 던져 두고 결국 준비를 미뤘어요.',
        deferred: true
      },
      {
        text: '"내가 요즘 여유가 없어서 이번엔 패스할게, 대신 당일에 회비 정산은 내가 도울게!"라고 솔직하게 말한다.',
        chatReply: {
          sender: '동창 단톡방 · 재원',
          time: '오후 10:12',
          text: '오키 솔직해서 좋다 ㅋㅋ 정산만 도와줘도 개꿀이지'
        },
        outcome: '거절하기 민망한 분위기에서도 솔직히 선을 긋고 가능한 역할로 도왔어요.',
        sceneSummary: '모임 총무는 여유가 없다고 솔직히 말하고 당일 정산만 돕기로 했어요.',
        deferred: false
      },
      {
        text: '진짜 맡아 보고 싶어서 "좋아, 이번 주 일요일까지 날짜 투표 올리고 내가 예약까지 챙길게!" 하고 일정까지 정한다.',
        chatReply: {
          sender: '동창 단톡방 · 재원',
          time: '오후 10:13',
          text: '와 추진력 미쳤다 ㅋㅋㅋㅋ 일요일에 투표 기다릴게!'
        },
        outcome: '말로만 끝내지 않고 첫 단계 기한까지 정해 두어 약속을 실제로 지켜 냈어요.',
        sceneSummary: '모임 총무를 맡기로 하고 일요일까지 투표 일정을 정해 끝까지 챙겼어요.',
        deferred: false
      },
      {
        text: '"내가 아는 역대급 프라이빗 룸 있어 거기 내가 뚫어볼게~" 하고 살짝 과장해 던져 두고 정작 알아보진 않는다.',
        chatReply: {
          sender: '동창 단톡방 · 재원',
          time: '2주 뒤 오후 07:40',
          text: '야 그 역대급 프라이빗 룸 어떻게 됨?? 다들 기대하고 있는데 연락이 없네 ㅋㅋ'
        },
        outcome: '이야기를 부풀려 분위기를 띄워 놓고 실행은 뒤로 미루면서 친구들의 기대가 붕 떴어요.',
        sceneSummary: '모임에서 과장된 허세로 장소를 잡겠다고 해 놓고 정작 알아보지 않았어요.',
        deferred: true
      }
    ]
  },
  {
    id: 10,
    domain: 'conversation',
    mood: 'spark',
    tag: 'DAY 10 · 열기 오른 단톡방',
    routeNote: '10번 정거장 · 알림이 연속으로 울리는 톡방',
    motifTag: '배려 없는 말투 & 쉽게 욱함 (#4·#11·#19)',
    title: 'EP10. 사소한 한마디에 욱 올라온 단톡방',
    desc: '프로젝트 피드백 중에 가까운 동료가 "이 부분은 생각보다 좀 대충 하신 것 같아요"라고 툭 던졌다. 순간 얼굴이 화끈거리고 센 말투로 바로 받아치고 싶어진다.',
    chatPrompt: {
      sender: '프로젝트방 · 현우',
      time: '오후 03:42',
      text: '이 표 정리한 거 보니까 좀 대충 급하게 하신 느낌인데… 다시 손보셔야 할 듯요'
    },
    choices: [
      {
        text: '욱하는 마음에 "그럼 직접 하시든가요, 말투가 참 곱네요"라고 날 선 답장을 바로 쏴 버리고 알림을 끈다.',
        chatReply: {
          sender: '프로젝트방 · 현우',
          time: '오후 03:45',
          text: '…제가 표현이 짧았네요. 감정적으로 나오시니 일단 얘기 나중에 하죠.'
        },
        outcome: '순간의 감정이 거친 말투로 터져 나오면서 피드백 조율이 그대로 멈춰 버렸어요.',
        sceneSummary: '날 선 피드백에 순간 욱해서 거친 답장을 보내고 대화가 끊겼어요.',
        deferred: true
      },
      {
        text: '바로 답장하지 않고 5분만 숨을 고른 뒤, "표현이 조금 서운하긴 한데, 구체적으로 어떤 항목을 보완하면 좋을까요?"라고 묻는다.',
        chatReply: {
          sender: '프로젝트방 · 현우',
          time: '오후 03:49',
          text: '앗 제가 말을 너무 툭 던졌네요 죄송해요 ㅠ 3열 수치 기준만 맞추면 될 것 같아요!'
        },
        outcome: '서운한 감정은 솔직히 짚되 공격적으로 번지지 않게 조절해 수정 포인트를 깔끔히 끌어냈어요.',
        sceneSummary: '서운한 피드백에도 5분 숨을 고른 뒤 구체적인 보완 항목을 차분히 물었어요.',
        deferred: false
      },
      {
        text: '"대충 한 건 아니고 기준을 다르게 잡았어요. 통화로 3분만 맞춰볼까요?"라며 감정을 덜어내고 조율한다.',
        chatReply: {
          sender: '프로젝트방 · 현우',
          time: '오후 03:46',
          text: '아 제가 오해했네요! 지금 바로 전화드릴게요 죄송합니다!'
        },
        outcome: '텍스트로 감정싸움하기보다 짧은 통화로 오해를 바로 풀었어요.',
        sceneSummary: '피드백으로 오해가 생겼을 때 감정싸움 대신 짧은 통화로 기준을 맞췄어요.',
        deferred: false
      },
      {
        text: '너무 화가 나서 읽고도 아무 대답 없이 단톡방 알림을 꺼 두고, 수정 요청도 그대로 덮어 둔다.',
        chatReply: {
          sender: '프로젝트방 · 현우',
          time: '다음 날 오전 10:15',
          text: '어제 이후로 말씀이 없으셔서요… 표 수정 진행되고 있는지 확인 부탁드립니다.'
        },
        outcome: '화가 난 감정을 풀지 못한 채 침묵으로 넘기면서 작업 진행까지 함께 멈췄어요.',
        sceneSummary: '피드백에 화가 나서 단톡방 알림을 끄고 아무 답장 없이 수정 요청을 덮어 두었어요.',
        deferred: true
      },
      {
        text: '"아이고 제가 급하게 넣다 놓쳤나 봐요 ㅋㅋ 어느 부분이 걸리셨는지 콕 집어주시면 바로 고칠게요!"라며 유쾌하게 넘기고 수정 포인트를 확인한다.',
        chatReply: {
          sender: '프로젝트방 · 현우',
          time: '오후 03:47',
          text: '제가 너무 딱딱하게 말했죠 ㅠㅠ 2번 행 단위만 통일하면 완벽할 것 같아요!'
        },
        outcome: '유쾌한 톤으로 분위기를 누그러뜨리면서도 수정할 내용을 정확히 확인했어요.',
        sceneSummary: '딱딱한 피드백을 유쾌하게 받아넘기며 수정할 부분을 바로 확인했어요.',
        deferred: false
      }
    ]
  },
  {
    id: 11,
    domain: 'recovery',
    mood: 'family',
    tag: 'DAY 11 · 엄마의 장문 카톡',
    routeNote: '11번 정거장 · 오래된 집의 현관 불빛',
    motifTag: '부모님과의 거리 & 진로·연애 갈등 (#10·#12·#13)',
    title: 'EP11. "네 진로랑 만나는 사람, 엄마는 걱정돼"',
    desc: '요즘 준비하는 일과 만나는 사람에 대해 부모님이 "안정적인 길로 가야지, 그 사람도 엄마는 영 걱정된다"며 장문 카톡을 보냈다. 답장하기가 턱 막히고 괜히 피하고 싶어진다.',
    chatPrompt: {
      sender: '엄마',
      time: '오전 10:22',
      text: '네가 하고 싶다는 일도 걱정되고 요즘 만나는 친구도 엄마 눈엔 좀 불안하다. 그냥 안정적인 쪽으로 준비하면 안 되겠니?'
    },
    choices: [
      {
        text: '"걱정하는 마음은 알겠는데, 내 선택이라 내가 책임지고 해보고 싶어. 이번 주말에 밥 먹으면서 차분히 설명할게."라고 답한다.',
        chatReply: {
          sender: '엄마',
          time: '오전 10:34',
          text: '네가 그렇게까지 생각하고 있는 줄 몰랐네. 알았어, 주말에 얼굴 보고 얘기하자.'
        },
        outcome: '어색한 주제를 피하지 않고 내 선택의 주도권과 대화할 자리를 분명하게 전했어요.',
        sceneSummary: '부모님의 걱정 카톡에 내 선택을 설명하고 주말에 차분히 이야기하기로 정했어요.',
        deferred: false
      },
      {
        text: '장문 카톡을 보는 순간 숨이 막혀서 읽지도 않고 며칠째 알림만 띄워 둔 채 연락을 피한다.',
        chatReply: {
          sender: '엄마',
          time: '나흘 뒤 오후 08:10',
          text: '카톡 왜 아직도 안 보니? 무슨 일 있는 거 아니지? 전화라도 좀 받아라.'
        },
        outcome: '불편한 잔소리를 피하려 연락을 미루다 보니 오히려 부모님의 걱정과 갈등이 더 커졌어요.',
        sceneSummary: '부모님의 장문 카톡이 부담스러워 며칠째 읽지 않고 연락을 피했어요.',
        deferred: true
      },
      {
        text: '"지금 바로 길게 쓰긴 어렵고, 오늘 저녁 8시에 전화로 내 계획이랑 생각을 편하게 얘기해 드릴게요!"라고 시간을 정한다.',
        chatReply: {
          sender: '엄마',
          time: '오전 10:29',
          text: '그래, 바쁠 텐데 저녁 8시에 통화하자. 밥은 챙겨 먹고 다니니?'
        },
        outcome: '당장 장문으로 답하기 벅찰 때 숨 쉴 시간을 확보하면서도 대화 약속을 직접 잡았어요.',
        sceneSummary: '부모님의 카톡에 당장 답하기 벅차 저녁 8시 통화 시간을 먼저 정해 두었어요.',
        deferred: false
      },
      {
        text: '"내가 억지로 다른 길 가면 나중에 더 후회할 것 같아. 6개월만 내 방식대로 해보고 결과로 보여줄게."라며 구체적인 선을 긋는다.',
        chatReply: {
          sender: '엄마',
          time: '오전 10:38',
          text: '기한까지 정해서 해본다니 마음이 좀 놓이네. 알았다, 한번 밀어붙여 봐.'
        },
        outcome: '기대에 떠밀려 싫은 일을 맡지 않고, 구체적인 계획으로 내 기준을 세웠어요.',
        sceneSummary: '부모님의 기대에 떠밀리지 않고 6개월 계획을 설명하며 내 기준을 분명히 전했어요.',
        deferred: false
      },
      {
        text: '부딪히기 싫어서 일단 "알았어 엄마 말대로 생각해 볼게"라고 떠밀리듯 답해 놓고, 속으로는 계속 불만만 쌓아 둔다.',
        chatReply: {
          sender: '엄마',
          time: '2주 뒤 오전 11:05',
          text: '그때 말한 안정적인 시험 원서 접수 시작했더라! 접수했지?'
        },
        outcome: '당장의 갈등을 피하려 원치 않는 방향에 얼버무렸다가, 더 큰 부담으로 되돌아왔어요.',
        sceneSummary: '부모님과 부딪히기 싫어 원치 않는 방향에 얼버무리고 넘겼다가 부담이 커졌어요.',
        deferred: true
      }
    ]
  },
  {
    id: 12,
    domain: 'collaboration',
    mood: 'compass',
    tag: 'DAY 12 · 새로운 시도 제안',
    routeNote: '12번 정거장 · 새 항로가 열린 마지막 부두',
    motifTag: '성실함·작심삼일 & 새로운 변화 (#14·#20)',
    title: 'EP12. "이번엔 새 방식으로 해볼까요?"',
    desc: '같이 스터디(또는 팀 작업)를 하는 사람들이 매번 하던 방식 대신 새 툴과 루틴으로 바꿔 보자고 제안했다. 익숙한 방식이 깨지는 게 귀찮고 작심삼일로 끝날까 봐 시작하기 싫어진다.',
    chatPrompt: {
      sender: '스터디방 · 태오',
      time: '오후 04:15',
      text: '우리 다음 주부터 공유 보드 새 툴로 옮겨서 주 2회 인증해 볼까요? 훨씬 깔끔할 것 같은데 어때요?'
    },
    choices: [
      {
        text: '새로운 거 배우기 귀찮아서 투표도 안 하고 조용히 잠수 타다가, 다음 주 모임까지 기존 방식만 고집한다.',
        chatReply: {
          sender: '스터디방 · 태오',
          time: '다음 주 화요일 오후 09:10',
          text: '다들 새 보드에 올려두셨는데 혹시 초대 링크 못 보셨나요? 아직 가입이 안 되어 있어서요!'
        },
        outcome: '변화가 귀찮아 의견도 안 내고 미루다 결국 팀 흐름에서 혼자 동떨어지게 되었어요.',
        sceneSummary: '새로운 방식 제안이 귀찮아 답장 없이 미루다가 팀 진행을 놓쳤어요.',
        deferred: true
      },
      {
        text: '낯설긴 하지만 "좋아요! 처음 써봐서 초반엔 헤맬 수 있는데, 첫날 세팅만 10분 같이 봐주실 수 있나요?"라고 묻는다.',
        chatReply: {
          sender: '스터디방 · 태오',
          time: '오후 04:19',
          text: '당연하죠! 저도 어제 처음 만져봤어요 ㅋㅋ 월요일에 10분 일찍 만나서 같이 세팅해요!'
        },
        outcome: '낯선 변화를 피하지 않고 필요한 도움만 가볍게 요청해 자연스럽게 합류했어요.',
        sceneSummary: '새로운 툴 제안에 초반 세팅 도움을 먼저 요청하고 함께 시작했어요.',
        deferred: false
      },
      {
        text: '"주 2회 인증은 내가 꾸준히 못 지킬 것 같아 솔직히 부담돼요. 주 1회부터 시험 삼아 2주만 해보면 어떨까요?"라고 조율한다.',
        chatReply: {
          sender: '스터디방 · 태오',
          time: '오후 04:21',
          text: '오 오히려 현실적이네요! 주 1회로 가볍게 2주 돌려보고 괜찮으면 늘려봐요 👍'
        },
        outcome: '무리한 루틴에 휩쓸리지 않고 실제로 이어갈 수 있는 속도를 먼저 제안해 합의했어요.',
        sceneSummary: '새 루틴이 부담될 때 주 1회 시범 운영으로 현실적인 속도를 조율했어요.',
        deferred: false
      },
      {
        text: '"오 완전 좋아요 저 매일 올릴게요!" 하고 의욕만 크게 던져 놓은 뒤, 막상 툴 가입도 안 하고 첫 주를 통째로 넘긴다.',
        chatReply: {
          sender: '스터디방 · 태오',
          time: '일요일 오후 10:05',
          text: '매일 올리신다더니 아직 빈칸이네요 ㅋㅋㅋ 작심삼일 발동하신 거 아니죠?'
        },
        outcome: '의욕 넘치게 답해 놓고 정작 첫 단계를 미루면서 첫 주 인증을 통째로 놓쳤어요.',
        sceneSummary: '새 루틴에 매일 올리겠다고 큰소리쳐 놓고 첫 주 가입과 인증을 미뤘어요.',
        deferred: true
      },
      {
        text: '일단 오늘 15분만 투자해 새 툴 계정을 만들어 보고, 내게 맞는 사용법인지 직접 확인한 뒤 의견을 남긴다.',
        chatReply: {
          sender: '스터디방 · 태오',
          time: '오후 04:42',
          text: '벌써 써보셨어요?? 사용 후기까지 정리해 주셔서 정리하기 훨씬 쉬워졌네요 감사합니다!'
        },
        outcome: '막연한 거부감 대신 15분만 직접 써 보고 경험에 바탕을 둔 의견을 나눴어요.',
        sceneSummary: '새 방식 제안을 15분만 먼저 써 보고 직접 느낀 의견을 스터디방에 공유했어요.',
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
      '이번 12개 단톡방 장면에서는 공과금·서류·마감·사과·부모님과의 대화·새로운 시도까지 모두 스스로 매듭을 지었어요. 취미를 즐기거나 휴식을 정해 두는 순간에도 하기로 한 약속의 선을 놓치지 않는 플레이 스타일이 드러납니다.'
  },
  {
    id: 'moment_detour',
    icon: '🌙',
    title: '한 템포 쉬어가는 밤하늘 항해사',
    subtitle: 'Starlight Detour Navigator',
    stamp: 'PLAY STYLE · BRIEF DETOUR',
    summary:
      '대부분의 약속과 역할은 제때 정리했지만, 특정 한두 장면에서는 마음이 무거워 잠시 뒤로 물러났어요. 어떤 상황에서 유독 손이 멈췄는지 그 장면만 짚어 보면 다음엔 훨씬 수월하게 넘길 수 있어요.'
  },
  {
    id: 'quiet_harbor',
    icon: '💬',
    title: '말문이 막히는 항구 여행자',
    subtitle: 'Quiet Harbor Traveler',
    stamp: 'PLAY STYLE · CONVERSATION PAUSE',
    summary:
      '할 일과 일정은 비교적 잘 챙기는 편이지만, 지치거나 미안하거나 욱하는 감정이 섞이는 대화 장면 앞에서는 말이 막히거나 톡방을 덮어 두는 흐름이 보였어요. 완벽한 말 대신 "잠깐 정리하고 내일 얘기할게"처럼 시간만 먼저 정해 두면 부담이 한결 줄어듭니다.'
  },
  {
    id: 'paperwork_drifter',
    icon: '📋',
    title: '일정표 앞의 별빛 표류자',
    subtitle: 'Schedule Star Drifter',
    stamp: 'PLAY STYLE · TASK DRIFT',
    summary:
      '여러 상황 중에서 막막하거나 귀찮거나 체면이 걸리는 장면 몇 곳에서 결정을 뒤로 미뤘어요. 처음부터 완벽하게 해내려 하기보다 모르는 부분을 묻거나 가능한 범위부터 먼저 알리는 쪽이 다음 단계로 넘어가기 쉬워집니다.'
  },
  {
    id: 'neverland_harbor',
    icon: '✦',
    title: '네버랜드로 잠시 피신한 항해자',
    subtitle: 'Neverland Shelter Voyager',
    stamp: 'PLAY STYLE · HARBOR SHELTER',
    summary:
      '이번 플레이에서는 공과금·서류·예약·대화·새로운 시도처럼 부담이 올라오는 장면 다수에서 일단 덮어 두거나 변명·잠수로 넘기는 선택이 이어졌어요. 지금 가장 크게 걸리는 한 가지만 골라 "어디까지 할 수 있는지 먼저 알리기"부터 시도해 보세요.'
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

export function resolveEpisodeAnswer(episode, answer) {
  if (answer === null || answer === undefined) {
    return {
      isComplete: false,
      isAwaitingFollowUp: false,
      choiceIdx: null,
      followUpIdx: null,
      choice: null,
      finalNode: null
    };
  }

  if (typeof answer === 'number') {
    const choice = episode.choices[answer] || null;
    if (!choice) {
      return {
        isComplete: false,
        isAwaitingFollowUp: false,
        choiceIdx: null,
        followUpIdx: null,
        choice: null,
        finalNode: null
      };
    }
    if (choice.followUp) {
      const fallbackSub = choice.followUp.choices[0] || null;
      return {
        isComplete: Boolean(fallbackSub),
        isAwaitingFollowUp: false,
        choiceIdx: answer,
        followUpIdx: fallbackSub ? 0 : null,
        choice,
        finalNode: fallbackSub
      };
    }
    return {
      isComplete: true,
      isAwaitingFollowUp: false,
      choiceIdx: answer,
      followUpIdx: null,
      choice,
      finalNode: choice
    };
  }

  const choiceIdx = typeof answer.choiceIdx === 'number' ? answer.choiceIdx : null;
  const followUpIdx = typeof answer.followUpIdx === 'number' ? answer.followUpIdx : null;
  const choice = choiceIdx !== null ? episode.choices[choiceIdx] || null : null;

  if (!choice) {
    return {
      isComplete: false,
      isAwaitingFollowUp: false,
      choiceIdx: null,
      followUpIdx: null,
      choice: null,
      finalNode: null
    };
  }

  if (choice.followUp) {
    const subChoice = followUpIdx !== null ? choice.followUp.choices[followUpIdx] || null : null;
    return {
      isComplete: subChoice !== null,
      isAwaitingFollowUp: subChoice === null,
      choiceIdx,
      followUpIdx,
      choice,
      finalNode: subChoice
    };
  }

  return {
    isComplete: true,
    isAwaitingFollowUp: false,
    choiceIdx,
    followUpIdx: null,
    choice,
    finalNode: choice
  };
}

export function calculateHudCounts(answers) {
  let handled = 0;
  let deferred = 0;

  EPISODES.forEach((ep, idx) => {
    const resolved = resolveEpisodeAnswer(ep, answers[idx]);
    if (!resolved.isComplete || !resolved.finalNode) return;
    if (resolved.finalNode.deferred) {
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
    if (domainStats.conversation.deferred >= 2) {
      chosenDeferred = deferredScenes.find((s) => s.domain === 'conversation') || deferredScenes[0];
    }

    const preferredOrder = [2, 1, 3, 9, 7, 12, 4, 8, 11, 5, 6, 10];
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
    const pickA = sceneRecords.find((s) => s.episodeId === 2) || sceneRecords[0];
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
  const sceneRecords = EPISODES.map((ep, idx) => {
    const rawAnswer = answers[idx];
    const resolved = resolveEpisodeAnswer(ep, rawAnswer !== null && rawAnswer !== undefined ? rawAnswer : 0);
    const chosen = resolved.finalNode || ep.choices[0];

    return {
      episodeId: ep.id,
      title: ep.title,
      tag: ep.tag,
      domain: ep.domain,
      deferred: Boolean(chosen.deferred),
      choiceText: chosen.text,
      sceneSummary: chosen.sceneSummary
    };
  });
  return summarizePlay(answers, sceneRecords, ENDINGS);
}

export function summarizePlay(answers, sceneRecords, endings) {
  const domainStats = Object.fromEntries(DOMAIN_KEYS.map((key) =>
    [key, { handled: 0, deferred: 0, personal: 0, total: 0, scenes: [] }]
  ));
  for (const scene of sceneRecords) {
    const domain = domainStats[scene.domain];
    const status = scene.status ?? (scene.deferred ? 'deferred' : 'handled');
    domain[status]++;
    domain.total++;
    domain.scenes.push(scene);
  }
  const actions = sceneRecords.filter((scene) => scene.status !== 'personal');
  const totalPersonal = sceneRecords.length - actions.length;
  const totalDeferred = actions.filter((scene) => scene.deferred).length;
  const totalHandled = actions.length - totalDeferred;

  let ending;
  if (totalDeferred === 0) {
    ending = endings[0];
  } else if (totalDeferred >= 7) {
    ending = endings[4];
  } else if (domainStats.conversation.deferred >= 2) {
    ending = endings[2];
  } else if (totalDeferred <= 2) {
    ending = endings[1];
  } else {
    ending = endings[3];
  }

  const repeatedDeferredDomains = DOMAIN_KEYS.filter((k) => domainStats[k].deferred >= 2).map((k) => ({
    key: k,
    label: DOMAIN_META[k].label,
    deferredCount: domainStats[k].deferred,
    totalCount: domainStats[k].total,
    scenes: domainStats[k].scenes.filter((s) => s.deferred)
  }));

  const spotlightScenes = buildSpotlightScenes(actions, domainStats, totalHandled, totalDeferred);

  return {
    answers: answers.slice(),
    ending,
    totalHandled,
    totalDeferred,
    totalPersonal,
    domainStats,
    sceneRecords,
    spotlightScenes,
    repeatedDeferredDomains,
    showReflection: totalDeferred > 0
  };
}

export function buildShareText(result) {
  const total = result.sceneRecords.length;
  const lines = [
    `[✦ 네버랜드행 티켓 — ${total}개 일상 장면 리포트]`,
    `플레이 스타일: ${result.ending.icon} ${result.ending.title} (${result.ending.subtitle})`,
    `• 챙긴 장면: ${result.totalHandled}개 / 미룬 장면: ${result.totalDeferred}개`,
    ...(result.totalPersonal ? [`• 취향과 표현: ${result.totalPersonal}개`] : []),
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
      lines.push(`- ${d.label} (${d.deferredCount}/${d.totalCount}): ${titles}`);
    });
  }

  lines.push('');
  lines.push('[영역별 선택 기록]');
  DOMAIN_KEYS.forEach((k) => {
    const stat = result.domainStats[k];
    const personal = stat.personal ? ` · 취향과 표현 ${stat.personal}` : '';
    lines.push(`- ${DOMAIN_META[k].label}: 챙김 ${stat.handled} · 미룸 ${stat.deferred}${personal}`);
  });

  lines.push('');
  lines.push('※ 일상에서의 선택을 돌아보는 상황극입니다. 의학적 진단을 제공하지 않습니다.');

  return lines.join('\n');
}
