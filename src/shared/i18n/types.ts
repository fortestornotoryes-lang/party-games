export type Lang = 'ru' | 'en';

/** Сигнатура функции перевода из LanguageContext — для передачи t() вне компонентов */
export type TranslateFn = (path: string, vars?: Record<string, string | number>) => string;

/** Базовые переводы — common-строки, используемые везде */
export interface CommonTranslations {
  back: string;
  done: string;
  next: string;
  start: string;
  correct: string;
  skip: string;
  rematch: string;
  stopGame: string;
  round: string;
  roundN: string; // "Раунд {{n}}"
  score: string;
  winner: string;
  draw: string;
  player: string;
  players: string;
  team: string;
  teams: string;
  passPhone: string; // "Передай телефон"
  yourTurn: string;
  gameOver: string;
  win: string;
  wins: string; // "{{n}} побед"
  vs: string;
  difficulty: {
    easy: string;
    medium: string;
    hard: string;
  };
  /** Короткие подписи кнопок сложности (Setup, UniversalGameSettings, Settings) */
  difficultyShort: {
    easy: string; // 'Легко'
    medium: string; // 'Норма'
    hard: string; // 'Профи'
  };
  loading: string; // 'Загрузка...'
  add: string; // 'Добавить'
  participants: string; // 'Участники'
  difficultyLabel: string; // 'Сложность'
  modeLabel: string; // 'Мод'
  explains: string; // '{{player}} объясняет'
  secondsShort: string; // '{{n}}с'
  scoreTable: string; // 'Счёт'
  teamN: string; // 'Команда {{n}}'
  youDraw: string; // 'Рисуешь'
  /** PassPhoneCard: подсказка под картой и кнопка — альтернатива смахиванию */
  passSwipeHint: string; // 'Смахни карту вверх, когда телефон у тебя'
  passTakeCard: string; // 'Взять карту'
  /** SecretWordCard: содержимое видно, пока палец на карточке */
  peekHint: string; // 'Держи палец на карточке, чтобы увидеть'
  peekRelease: string; // 'Отпусти, и всё снова спрячется'
  secretCard: string; // 'Секретная карта' — одна подпись для всех ролей раздачи
}

/** Главное меню (MainMenu) */
export interface MenuTranslations {
  tagline: string; // '{{n}} игр · Вечеринка начинается'
  playersCount: string; // '{{players}} игроков'
  play: string; // 'Играть'
  balanceDebug: string; // 'Баланс · Бункер'
}

/** Страница настроек (widget/settings) */
export interface SettingsPageTranslations {
  title: string; // 'Настройки'
  tabGeneral: string; // 'Общие'
  tabWords: string; // 'Слова'
  effectsSection: string; // 'Эффекты и отклик'
  visualEffects: string;
  visualEffectsDesc: string;
  vibration: string;
  vibrationDesc: string;
  sounds: string;
  soundsDesc: string;
  storageSection: string; // 'Хранилище'
  storageActive: string; // 'Активно'
  storageDesc: string;
  aboutSection: string; // 'О приложении'
  aboutText: string;
  truth: string; // 'Правда'
  dare: string; // 'Действие'
  todShort: string; // 'П/Действие' — чип игры в списке
  progress: string; // 'Прогресс'
  usedCount: string; // '{{n}} пройдено'
  noUsed: string; // 'Нет пройденных'
  reset: string; // 'Сброс'
  confirmReset: string; // 'Сбросить прогресс для этой игры?'
  addSection: string; // 'Добавить'
  addTo: string; // 'Добавить в:'
  errMinLetters: string; // 'Минимум 3 буквы'
  errDuplicate: string; // 'Уже добавлено'
  customTruths: string; // 'Свои правды'
  customDares: string; // 'Свои действия'
  customWords: string; // 'Свои слова'
  nothingAdded: string; // 'Ничего не добавлено'
  searchPlaceholder: string; // 'Поиск...'
  nothingFound: string; // 'Ничего не найдено'
}

// ─── Реестр игр (карточки меню, Setup, режимы, настройки) ─────────────────────

export interface RegistryModeText {
  name: string;
  description: string;
}

export interface RegistryOptionText {
  label: string;
  sublabel?: string;
}

export interface RegistrySettingText {
  label: string;
  /** Ключ — String(option.value) из GAMES_REGISTRY */
  options: Record<string, RegistryOptionText>;
}

export interface RegistryGameText {
  title: string;
  subtitle: string;
  description: string;
  placeholder: string;
  /** Ключ — id режима из *_MODES */
  modes?: Record<string, RegistryModeText>;
  /** Ключ — GameSettingKey */
  settings?: Record<string, RegistrySettingText>;
  /** Своё название шкалы сложности и её уровней (напр. острота в Правде или Действии) */
  difficulty?: {
    label: string;
    options: Record<'easy' | 'medium' | 'hard', string>;
  };
}

export interface RegistryTranslations {
  /** Подписи под кнопками сложности (difficultySublabel в реестре) */
  sublabels: {
    cardsLeft: string; // '{{n}} карт'
    wordsLeft: string; // '{{n}} сл'
    minutes: string; // '{{n}} мин'
    seconds: string; // '{{n}} сек'
    shapes: string; // '{{n}} фиг.'
  };
  games: Record<string, RegistryGameText>;
}

export interface TabooTranslations {
  passInstruction: string; // "Только ты должен видеть карточку с запрещёнными словами"
  explainerBadge: string; // "Объяснять"
  forbiddenWords: string; // "Запрещённые слова"
  wordToGuess: string; // "Загаданное слово"
  wordGuessed: string; // "СЛОВО УГАДАНО!"
  forbiddenHint: string; // "Запрещённые слова произносить нельзя"
  timeOut: string; // "Время вышло!"
  whoGuessed: string; // "Кто угадал?"
  noOneGuessed: string; // "Никто не угадал"
  saidForbidden: string; // "{{player}} произнёс запрещённое слово"
  penaltyHint: string; // "Штраф объяснявшему"
  playerWon: string; // "{{player}} победил!"
  gameEnded: string; // "Игра завершена"
  backToMenu: string; // "В МЕНЮ"
}

export interface BunkerTranslations {
  // BunkerGame.tsx — subtitles
  subtitleCatastrophe: string;
  subtitleDirector: string;
  roundOf: string; // 'Раунд {{current}} из {{total}}'
  subtitleDiscussion: string; // 'Обсуждение · Раунд {{n}}'
  subtitleVoting: string;
  subtitleTribunal: string;
  subtitleSurvival: string;
  subtitleResults: string;
  subtitleFullReveal: string;

  // BriefingPhase
  emergencyAlert: string;
  playersInGroup: string;
  bunkerSpots: string;
  wontEnter: string; // 'Не попадут: {{n}}'
  willEnter: string; // 'Войдут: {{n}}'
  distributeCards: string;

  // DictatorRevealPhase
  modeDictator: string;
  directorElected: string;
  directorDesc: string;
  tapToRevealDirector: string;
  guaranteedSpot: string;
  notInVoting: string;
  toRevealTraits: string;

  // RevealPhase
  roundOrdinals: {
    first: string;
    second: string;
    third: string;
    fourth: string;
    fifth: string;
  };
  playerOf: string; // '{{current}} из {{total}}'
  passPhoneTo: string; // 'Передайте телефон'
  tapToSeeTrait: string;
  onlyPlayerSees: string; // 'Только {{player}} должен видеть экран'
  announceAloud: string;
  allAnnouncedBtn: string;
  announcedNextBtn: string;

  // DiscussionPhase
  discussionOf: string; // 'ОБСУЖДЕНИЕ'
  discussionRoundNames: {
    r1: string;
    r2: string;
    r3: string;
    r4: string;
    r5: string;
    r6: string;
    r7: string;
  };
  revealedThisRound: string;
  revealedBefore: string;
  resourceContribution: string; // 'Ресурсный вклад'
  toVoting: string;
  nextRoundBtn: string; // 'СЛЕДУЮЩИЙ РАУНД ({{next}}/{{total}})'

  // Character card meta — Reveal/Discussion/Tribunal/Survival/FullReveal
  ageShort: string; // '{{n}} л'

  // VotingPhase
  votingLabel: string;
  whoWontEnter: string;
  selectMore: string; // 'Выберите ещё {{n}} для исключения'
  selectionDone: string; // '✓ Выбрано {{n}} — подтвердите решение'
  directorProtected: string;
  eliminatedBadge: string;
  confirmVoteBtn: string;

  // TribunalPhase
  tribunalLabel: string;
  eliminatedCanAppeal: string;
  tribunalDesc: string;
  eliminatedPlayers: string;
  appealBtn: string;
  skipToSimBtn: string;
  appealLabel: string;
  revealingHiddenTrait: string; // '{{player}} раскрывает скрытую черту'
  wasHidden: string; // '{{label}} — было скрыто'
  tribunalVoteLabel: string;
  includeInBunker: string; // 'Включить {{player}} в бункер?'
  majorityDecides: string;
  pardonBtn: string;
  pardonDesc: string;
  excludeBtn: string;
  excludeDesc: string;
  playerPardonedBadge: string; // '🕊️ {{player}} помилован'
  whoFreesSpot: string;
  chooseFromBunker: string;
  excludeSmall: string;
  playerPardonedTitle: string; // '{{player}} ПОМИЛОВАН'
  playerExcludedTitle: string; // '{{player}} ИСКЛЮЧЁН'
  spotFreedBy: string; // 'Место освобождает {{player}}'
  toSurvivalBtn: string;
  nextAppellantBtn: string;

  // SurvivalPhase
  survivalLabel: string;
  summaryTag: string; // 'итоги'
  teamInBunker: string;
  eventsInBunker: string;
  resourcesLabel: string;
  resources: {
    food: string;
    water: string;
    medicine: string;
    energy: string;
    morale: string;
  };
  seeResultsBtn: string;

  // ResultsPhase outcomes
  outcomes: {
    full_victory: { title: string; subtitle: string };
    partial: { title: string; subtitle: string };
    pyrrhic: { title: string; subtitle: string };
    defeat: { title: string; subtitle: string };
  };
  finalResources: string;
  survivorsLabel: string;
  outsidersLabel: string;
  newGameBtn: string;
  fullRevealLabel: string;
  fullRevealDesc: string;
  hiddenBadge: string;

  // Trait labels (from types.ts TRAIT_LABELS)
  traitLabels: {
    profession: string;
    health: string;
    hobby: string;
    phobia: string;
    trait: string;
    item: string;
    specialFact: string;
  };
}

export interface CodenamesTranslations {
  subtitle: string;
  minPlayers: string;
  redTeam: string;
  blueTeam: string;
  captain: string;
  othersNoSee: string;
  captainTurn: string; // "Ваш ход: {{name}}"
  neutralEndTurn: string;
  assassinDeath: string;
  makeClueHint: string;
  oneWord: string;
  confirm: string;
  teamRed: string; // genitive: "Красных"
  teamBlue: string; // genitive: "Синих"
  clueLabel: string;
  guessesLeft: string; // "Осталось попыток: {{n}}"
  turnEnded: string;
  neutralRevealed: string;
  enemyAgent: string;
  turnPassing: string;
  passTurn: string;
  redWins: string;
  blueWins: string;
  play: string;
}

export interface MillionaireTranslations {
  gameTitle: string; // "МИЛЛИОНЕР"
  subtitle: string; // "Кто хочет стать миллионером"
  tierEasy: string; // "Лёгкий"
  tierMedium: string; // "Средний"
  tierHard: string; // "Сложный"
  checkpoint: string; // "Рубеж"
  audienceHelp: string; // "Помощь зала"
  phoneFriend: string; // "Звонок другу"
  phoneFriendMessage: string; // "«Я думаю, правильный ответ — {{letter}}...»"
  lifelineFriend: string; // "Другу"
  lifelineAudience: string; // "Залу"
  correctBadge: string; // "Правильно!"
  questionSum: string; // "Вопрос {{n}} — Сумма"
  inPocket: string; // "бабосиков в кармане"
  goForPrize: string; // "Вперёд за {{prize}}"
  takeMoney: string; // "Забрать {{prize}}"
  millionaireLabel: string; // "МИЛЛИОНЕР!"
  wonLabel: string; // "Выиграл"
  congratulations: string; // "ПОЗДРАВЛЯЕМ!"
  nextPlayer: string; // "Следующий игрок"
  wrong: string; // "Неверно!"
  questionOf15: string; // "Вопрос {{n}} из 15"
  correctAnswer: string; // "Правильный ответ"
  guaranteedAmount: string; // "Гарантированная сумма"
  nothingEarned: string; // "Ничего не заработано"
}

export interface DecryptoTranslations {
  subtitle: string; // "Коды и перехваты"
  teamRed: string; // "Красных"
  teamBlue: string; // "Синих"
  teamsTitle: string; // "Команды"
  teamsSubtitle: string; // "Распределитесь для игры"
  teamLabelFull: string; // "Команда {{name}}"
  teamToDative: string; // "Команде {{name}}"
  startRound1: string; // "НАЧАТЬ РАУНД 1"
  othersNoSee: string; // "Остальные не должны видеть экран!"
  showCode: string; // "ПОКАЗАТЬ КОД"
  roundCaptain: string; // "Раунд {{n}} · Шифровальщик"
  passToEnemy: string; // "Передайте телефон команде соперника"
  interceptBtn: string; // "ПЕРЕХВАТИТЬ"
  passToTeam: string; // "Передайте телефон своей команде"
  decodeCodeBtn: string; // "РАЗГАДАТЬ КОД"
  roundResults: string; // "ИТОГИ РАУНДА"
  interceptionLabel: string; // "Перехват {{name}}"
  intercepted: string; // "ПЕРЕХВАТ"
  missed: string; // "МИМО"
  success: string; // "УСПЕХ"
  wrong: string; // "ОШИБКА"
  nextBtn: string; // "ДАЛЬШЕ"
  victory: string; // "ПОБЕДА {{name}}!"
  interceptCount: string; // "✗ {{n}} перехватов"
  failCount: string; // "✗ {{n}} ошибок"
  newGame: string; // "НОВАЯ ИГРА"
  encryptor: string; // "Шифровальщик"
  writeAssociations: string; // "Напишите ассоциации к словам кода"
  associationFor: string; // "Ассоциация на \"{{word}}\""
  encrypt: string; // "ЗАШИФРОВАТЬ"
  interceptTime: string; // "Время перехвата · Команда {{name}}"
  enemyCurrentClues: string; // "Текущие подсказки врага"
  enemyHistory: string; // "История раундов врага"
  codeLabel: string; // "Код {{code}}"
  enterInterceptedCode: string; // "Введите перехваченный код"
  confirmIntercept: string; // "ПОДТВЕРДИТЬ ПЕРЕХВАТ"
  captainClues: string; // "Подсказки капитана"
  enterYourCode: string; // "Введите ваш код"
  decode: string; // "РАЗГАДАТЬ"
  scoreCompact: string; // "✗{{inter}} · {{fail}}ош"
}

export interface AliasTranslations {
  subtitle: string; // "Объясни быстрее"
  teamRed: string; // "Красные"
  teamBlue: string; // "Синие"
  teamGreen: string; // "Зелёные"
  teamYellow: string; // "Жёлтые"
  yourTurn: string; // "Твой черёд!"
  startRound: string; // "НАЧАТЬ РАУНД"
  finalRound: string; // "Решающий круг" — цель достигнута, круг доигрывается
  finalRoundHint: string;
  setupTitle: string; // "Составы команд"
  teamsCount: string; // "Количество команд"
  shuffleTeams: string; // "Перемешать"
  moveHint: string; // "Нажми на игрока, чтобы перенести его в следующую команду"
  teamTooSmall: string; // "В каждой команде минимум {{n}} игрока"
  startGame: string; // "К ИГРЕ"
  explains: string; // "Объясняет"
  guessers: string; // "Угадывают"
  explainWord: string; // "Объясни слово"
  scoreLabel: string; // "Очки"
  guessed: string; // "Угадано"
  swipeHint: string; // "← пропуск · свайп · угадано →"
  timeUp: string; // "Время вышло"
  pointsPerRound: string; // "Очков за раунд"
  roundWords: string; // "Слова раунда"
  reviewHint: string; // "Проверьте результаты и исправьте ошибки"
  noRoundWords: string; // "В этом раунде слов не было"
  continueBtn: string; // "ПРОДОЛЖИТЬ"
  victory: string; // "ПОБЕДА!"
  winningTeam: string; // "Команда {{name}}"
  mainMenu: string; // "В ГЛАВНОЕ МЕНЮ"
}

export interface TwoTruthsTranslations {
  subtitle: string;
  storytellerLabel: string;
  passInstruction: string; // "{{name}}, придумай 2 правды и 1 ложь о себе..."
  writeTitle: string;
  statementN: string; // "Утверждение {{n}}"
  statementPlaceholder: string;
  markAsLie: string;
  markedLie: string;
  showAll: string;
  voterLabel: string;
  voteQuestion: string;
  revealTitle: string;
  lieLabel: string;
  truthLabel: string;
  guessedRight: string;
  guessedWrong: string;
  fooledCount: string; // "{{name}} обманул игроков: {{n}}"
  nextRound: string;
  finishGame: string;
  scoreboard: string;
  toMenu: string;
}

export interface WhoAmongUsTranslations {
  subtitle: string;
  roundOf: string; // "Раунд {{n}}"
  startVoting: string;
  voterLabel: string;
  voterPass: string; // "{{name}}, твоя очередь голосовать..."
  pickPlayer: string;
  topPlayers: string;
  votesCount: string; // "{{n}} гол."
  nextRound: string;
  endGame: string;
  scoreboard: string;
  toMenu: string;
}

export interface CrocodileTranslations {
  subtitle: string; // "Покажи и объясни"
  teamRed: string;
  teamBlue: string;
  teamGreen: string;
  teamYellow: string;
  teamsCount: string; // "Количество команд"
  targetScore: string; // "Играем до очков"
  shuffleTeams: string; // "Перемешать"
  moveHint: string; // "Нажми на игрока, чтобы перенести его в следующую команду"
  teamTooSmall: string; // "В каждой команде минимум {{n}} игрока"
  startGame: string; // "К ИГРЕ"
  explains: string; // "Объясняет"
  guessers: string; // "Угадывают"
  toWords: string; // "ВЫБРАТЬ СЛОВО"
  finalRound: string; // "Решающий круг" — цель достигнута, круг доигрывается
  finalRoundHint: string;
  chooseWord: string; // "Выбери слово"
  chooseHint: string; // "Экран видит только объясняющий. Время пойдёт после выбора."
  levelEasy: string; // "Легко"
  levelMedium: string; // "Средне"
  levelHard: string; // "Сложно"
  pointsValue: string; // "{{n}} оч."
  replaceAll: string; // "Заменить все слова (−{{n}})"
  explainWord: string; // "Объясни слово"
  scoreLabel: string; // "Счёт"
  guessed: string; // "Угадали"
  giveUp: string; // "Сдаёмся"
  timeUp: string; // "Время вышло"
  roundGuessed: string; // "Слово угадано!"
  roundFailed: string; // "Не угадали"
  wordWas: string; // "Было загадано"
  pointsPerRound: string; // "Очков за раунд"
  continueBtn: string; // "ПРОДОЛЖИТЬ"
  victory: string; // "ПОБЕДА!"
  winningTeam: string; // "Команда {{name}}"
  mainMenu: string; // "В ГЛАВНОЕ МЕНЮ"
}

export interface SpyHuntTranslations {
  // SpyHuntGame.tsx subtitles
  subtitleDistributing: string; // 'Раздача ролей'
  subtitlePlaying: string; // 'Идет поиск...'
  subtitleReveal: string; // 'Результаты'

  // RoleDistribution.tsx — shared
  startGame: string; // 'НАЧАТЬ ИГРУ'
  gotIt: string; // 'ЛАДУШКИ'

  // Spy card
  spy: string; // 'ШПИОН'
  locationUnknown: string; // 'Локация неизвестна.'
  dontRevealFindLocation: string; // 'Не выдай себя — узнай место.'
  hintLabel: string; // 'Подсказка'
  lettersInName: string; // 'Букв в названии: {{n}}'

  // Traitor card
  traitor: string; // 'ПРЕДАТЕЛЬ'
  yourLocation: string; // 'Твоя локация'
  helpSpyConfuseOthers: string; // 'Помогай шпиону, запутывай остальных'

  // Agent card
  secretLocation: string; // 'Секретная локация'
  yourRole: string; // 'Твоя роль'
  findSpy: string; // 'Вычисли шпиона, не раскрывая локацию'

  // PlayingPhase.tsx
  questionIdeas: string; // 'Идеи для вопросов'
  possibleLocations: string; // 'Возможные локации'
  agentsSuspected: string; // 'Агенты под подозрением'
  reveal: string; // 'РАЗОБЛАЧИТЬ'

  // RevealPhase.tsx
  spyRevealed: string; // 'Шпион раскрыт'
  agent00: string; // 'Агент 00'
  backToMenu: string; // 'ВЕРНУТЬСЯ В МЕНЮ'
}

export interface FakeArtistTranslations {
  // Distribution
  imposter: string; // 'САМОЗВАНЕЦ'
  categoryLabel: string; // 'Тема'
  imposterHint: string; // 'Слово неизвестно — рисуй, чтобы не выдать себя'
  startGame: string; // 'НАЧАТЬ ИГРУ'
  gotIt: string; // 'ПОНЯТНО'
  artistHint: string; // 'Рисуй, не раскрывая слово напрямую'
  // Playing phase
  turnSubtitle: string; // 'Ход {{current}} / {{total}}'
  drawingLabel: string; // 'Рисует'
  timerSeconds: string; // '{{n}}с'
  drawOneLine: string; // 'Нарисуй одну линию'
  confirm: string; // 'ПОДТВЕРДИТЬ'
  nextPlayer: string; // 'Следующий игрок'
  passPhoneInstruction: string; // 'Передайте телефон этому игроку и нажмите кнопку ниже'
  readyToDraw: string; // 'Я ГОТОВ РИСОВАТЬ'
  // Voting
  voteSimultaneously: string; // 'Голосуйте одновременно'
  revealImpostor: string; // 'Раскрыть самозванца'
  mainMenu: string; // 'В ГЛАВНОЕ МЕНЮ'
}

export interface ResistanceTranslations {
  // ResistanceGame.tsx
  missionN: string; // 'Миссия {{n}}'
  resistanceLabel: string; // 'ГРУППА'
  spiesLabel: string; // 'ШПИОНЫ'
  missionLeader: string; // 'Лидер миссии'
  selectTeam: string; // 'Выбери {{n}} чел. для операции'
  startMission: string; // 'НАЧАТЬ МИССИЮ'
  votingBadge: string; // 'Голосует'
  success: string; // 'УСПЕХ'
  fail: string; // 'ПРОВАЛ'
  missionTitle: string; // 'ОПЕРАЦИЯ'
  missionFailed: string; // 'ПРОВАЛЕНА'
  missionSucceeded: string; // 'УДАЧНА'
  finalScore: string; // 'ФИНАЛЬНЫЙ СЧЕТ'
  won: string; // 'ПОБЕДИЛИ'
  spyAgents: string; // 'Агенты шпионажа'
  restart: string; // 'ЗАНОВО'
  // ResistanceDistribution.tsx
  secretRole: string; // 'Секретная роль'
  roleLabel: string; // 'Роль'
  spyRole: string; // 'ШПИОН'
  resistanceRole: string; // 'СОПРОТИВЛЕНИЕ' (с мягким переносом ­)
  allies: string; // 'Союзники'
  youAlone: string; // 'Ты один'
  spyHint: string; // 'Срывай миссии, не раскрывая себя'
  resistanceHint: string; // 'Выполняй миссии — вычисли шпионов'
  startGame: string; // 'НАЧАТЬ ИГРУ'
  gotIt: string; // 'ЛАДУШКИ'
}

export interface TruthOrDareTranslations {
  // TruthOrDareGame.tsx, PassPhase.tsx
  subtitle: string; // 'Правда или Действие'
  // ChoicePhase.tsx
  choosing: string; // 'Выбирает'
  truthTitle: string; // 'ПРАВДА'
  truthHint: string; // 'Ответь честно'
  dareTitle: string; // 'ДЕЙСТВИЕ'
  dareHint: string; // 'Выполни задание'
  // ActionPhase.tsx
  truthBadge: string; // 'Правда'
  dareBadge: string; // 'Действие'
  completed: string; // 'ВЫПОЛНЕНО'
  refuse: string; // 'Слиться'
  seconds: string; // '{{n}} сек' — подстановка {t:N} в тексте карточки
  startTimer: string; // 'СТАРТ'
  timeUp: string; // 'Время!'
  // PenaltyPhase.tsx
  penaltyBadge: string; // 'Штраф за слив'
  accept: string; // 'ПРИНЯТО'
  shameBoard: string; // 'Доска позора'
  // ChoicePhase.tsx
  refusals: string; // 'Сливов: {{n}}'
}

export interface CorridorTranslations {
  // CorridorGame.tsx
  title: string; // 'КОРИДОР'
  subtitle: string; // 'Первым пройди на другую сторону'
  player1: string; // 'Игрок 1'
  player2: string; // 'Игрок 2'
  // PlayerStatusBar.tsx
  wallsLeft: string; // 'Стен: {{n}}'
  turn: string; // 'ХОД'
  // ActionControls.tsx
  moveLabel: string; // 'Ход'
  moveHint: string; // 'передвинь фишку'
  wallHLabel: string; // 'Стена ─'
  wallHHint: string; // 'горизонт.'
  wallVLabel: string; // 'Стена │'
  wallVHint: string; // 'вертикал.'
  // GameOverOverlay.tsx
  victory: string; // 'Победа!'
  reachedFinish: string; // 'достиг финиша'
  playAgain: string; // 'Играть снова'
  toMenu: string; // 'В меню'
}

export interface TabooReverseTranslations {
  // PassPhase.tsx
  passInstruction: string; // 'Только ты должен видеть загаданное слово'
  // PlayingPhase.tsx
  secretWord: string; // 'Загаданное слово'
  requiredWords: string; // 'Обязательные слова — используй все!'
  guessed: string; // 'УГАДАНО!'
  wordGuessed: string; // 'СЛОВО УГАДАНО!'
  skipPenaltyHint: string; // 'Пропуск даёт −1 объясняющему'
  noWordAllowed: string; // 'Само слово называть нельзя'
  // VerdictPhase.tsx
  timeUp: string; // 'Время вышло!'
  markUsedWords: string; // 'Отметьте использованные слова'
  usedCount: string; // 'Использовано: {{n}}/{{total}}'
  whoGuessed: string; // 'Кто угадал?'
  allWordsUsed: string; // 'Все слова использованы'
  wordsUsedOf: string; // 'Слов использовано: {{n}}/{{total}}'
  nobodyGuessed: string; // 'Никто не угадал'
  explainerSaidWord: string; // '{{player}} назвал слово'
  penaltyForExplainer: string; // 'Штраф объяснявшему'
  // BlitzVerdictPhase.tsx
  turnResult: string; // 'Итог хода'
  guessedCount: string; // '✓ {{n}} угадано'
  skippedCount: string; // '✗ {{n}} пропущено'
  noCards: string; // 'Ни одной карточки'
  timeUpBeforeFirst: string; // 'Время вышло до первого угадывания'
  skipPenaltyFor: string; // 'Пропуск — −1 для {{player}}'
  nobody: string; // 'Никто'
  confirm: string; // 'ПОДТВЕРДИТЬ'
  // GameOverPhase.tsx
  teamWon: string; // 'Команда {{n}} победила!'
  teamN: string; // 'Команда {{n}}'
  playerWon: string; // '{{player}} победил!'
}

export interface ConnectFourTranslations {
  // ConnectFourGame.tsx
  title: string; // 'ЧЕТЫРЕ В РЯД'
  player1: string; // 'Игрок 1'
  player2: string; // 'Игрок 2'
  winnerLine: string; // 'Победил {{player}}!'
  drawResult: string; // 'Ничья!'
  currentTurn: string; // 'Ход: {{player}}'
  newGame: string; // 'НОВАЯ ИГРА'
  // PopOutToggle.tsx
  place: string; // 'ПОСТАВИТЬ'
  popOut: string; // 'ВЫТАЩИТЬ'
  // GameOverBanner.tsx
  roundResult: string; // 'Итог раунда'
}

export interface MafiaTranslations {
  // MafiaGame.tsx
  cityFallsAsleep: string; // 'Город засыпает...'
  inDevelopment: string; // 'Этот режим игры находится в разработке...'
  goBack: string; // 'Вернуться'
}

export interface WavelengthTranslations {
  // WavelengthGame.tsx
  subtitle: string; // 'На одной волне'
  // PassPhase.tsx
  newRound: string; // 'Новый раунд'
  psychicLabel: string; // 'Телепат'
  psychicInstruction: string; // '{{psychic}}, возьми телефон! Только ты должен видеть секретную цель. Убедись, что остальные не смотрят.'
  iAmReady: string; // 'Я ГОТОВ'
  // CluePhase.tsx
  currentPsychic: string; // 'Текущий Телепат'
  onlyYouSeeTarget: string; // 'Только ты видишь целевую зону на шкале!'
  giveClueHint: string; // 'Придумай подсказку, чтобы попали в зону'
  iGaveClue: string; // 'Я ДАЛ ПОДСКАЗКУ'
  // GuessingPhase.tsx
  adjustWave: string; // 'НАСТРОЙТЕ ВОЛНУ'
  valueLabel: string; // 'Значение'
  confirmChoice: string; // 'ПОДТВЕРДИТЬ ВЫБОР'
  // RevealPhase.tsx
  result: string; // 'РЕЗУЛЬТАТ'
  targetLabel: string; // 'Цель'
  answerLabel: string; // 'Ответ'
  yourScore: string; // 'Твои очки'
  perfect: string; // 'ИДЕАЛЬНО!'
  nextRound: string; // 'СЛЕДУЮЩИЙ РАУНД'
}

export interface JustOneTranslations {
  // JustOneGame.tsx
  subtitle: string; // 'Пойми намёк'
  // PassPhase.tsx
  newRound: string; // 'Новый раунд'
  guessing: string; // 'Отгадывает'
  passInstruction: string; // '{{guesser}}, передай телефон остальным. Только они увидят загаданное слово!'
  weTookPhone: string; // 'МЫ ВЗЯЛИ ТЕЛЕФОН'
  // HintingPhase.tsx + ResultPhase.tsx
  secretWord: string; // 'Загаданное слово'
  // HintingPhase.tsx
  hintsLabel: string; // 'Подсказки'
  hintPlaceholder: string; // 'Подсказка...'
  readyShowGuesser: string; // 'ГОТОВО! ПОКАЗАТЬ {{guesser}}'
  // GuessingPhase.tsx
  guessInstruction: string; // 'Угадай слово по подсказкам команды'
  allHintsClashed: string; // 'Все подсказки совпали — ни одной не осталось!'
  guessPlaceholder: string; // 'Твоя догадка...'
  submitAnswer: string; // 'ОТВЕТИТЬ'
  // ResultPhase.tsx
  correctDisplay: string; // 'ПРАВИЛЬНО!'
  wrongDisplay: string; // 'ОШИБКА'
  answerLabel: string; // 'Ответ:'
  nextRound: string; // 'СЛЕДУЮЩИЙ РАУНД'
}

export interface TelestrationsTranslations {
  // TelestrationsGame.tsx — subtitle
  playerCount: string; // 'Игроков: {{n}}'
  draws: string; // 'Рисует'
  guesses: string; // 'Угадывает'
  // TelestrationsGame.tsx — Transition phase PassPhoneCard
  // TelestrationsSetup.tsx
  settingsTitle: string; // 'Настройки'
  difficultyLabel: string; // 'Сложность'
  difficultyLabels: {
    easy: string; // 'Легко'
    medium: string; // 'Средне'
    hard: string; // 'Сложно'
  };
  difficultyDescriptions: {
    easy: string; // 'Просто'
    medium: string; // 'Смешно'
    hard: string; // 'Трудно'
  };
  timerSeconds: string; // '{{n}}с'
  drawingTimerLabel: string; // 'рисунок'
  // TelestrationsStart.tsx
  firstDraws: string; // 'Первый рисует'
  rememberAndDraw: string; // 'Запомни слово и нарисуй его так, чтобы другие поняли'
  gameOrder: string; // 'Порядок этой игры'
  yourSecretWord: string; // 'Твоё секретное слово'
  readyToDraw: string; // 'Я готов рисовать'
  // TelestrationsGuess.tsx
  guessDrawing: string; // '💬 Угадай рисунок'
  whatIsDepicted: string; // 'Что здесь изображено?'
  writePlaceholder: string; // 'Напиши ответ...'
  // TelestrationsGallery.tsx
  chainEnd: string; // 'Финал цепочки'
  seeHowWordChanged: string; // 'Смотрите, как менялось слово'
  originalWord: string; // 'Исходное слово'
  newGame: string; // 'Новая игра'
  toMenu: string; // 'В меню'
}

export interface MemoRiskTranslations {
  // MemoRiskGame.tsx
  title: string; // 'МЕМО-РИСК'
  subtitle: string; // 'Запомни и рискни'
  // PlayingPhase.tsx
  riskLevel: string; // 'Уровень риска {{n}}'
  findLabel: string; // 'Ищи'
  avoidLabel: string; // 'Избегай'
  turnPointsLabel: string; // 'Очки хода'
  bankBtn: string; // 'ЗАБРАТЬ {{n}}'
  flipsLeftLabel: string; // 'Открытий: {{n}}'
  deckLeft: string; // 'В колоде: {{n}}'
  superBadge: string; // 'СУПЕР ×2'
  // Verdict (итог хода)
  bankedTitle: string; // '+{{n}} ОЧКОВ'
  bankedDesc: string; // 'Очки зафиксированы'
  bustedTitle: string; // 'ПРОВАЛ!'
  bustedDesc: string; // 'Опасная фигура — {{n}} очков сгорело'
  timeoutTitle: string; // 'ВРЕМЯ ВЫШЛО'
  timeoutDesc: string; // '+{{n}} очков зафиксировано'
  outOfFlipsTitle: string; // 'ОТКРЫТИЯ КОНЧИЛИСЬ'
  outOfFlipsDesc: string; // '+{{n}} очков зафиксировано'
  // GameOverPhase.tsx
  deckEmpty: string; // 'Фигуры закончились'
  newGame: string; // 'НОВАЯ ИГРА'
  toMenu: string; // 'В МЕНЮ'
}

/**
 * Корневой тип переводов.
 * При добавлении новой игры — добавь её namespace сюда (optional).
 */
export interface ChessOpeningsTranslations {
  subtitle: string;
  progress: string; // "Освоено {{done}} из {{total}}"
  filters: Record<'all' | 'gambit' | 'opening', string>;
  randomUnmastered: string;
  sideWhite: string;
  sideBlack: string;
  movesCount: string; // "Ходов: {{n}}"
  attempts: string; // "Попыток: {{n}}"
  bestScore: string; // "Рекорд: {{n}} ош."
  mastered: string;
  study: string;
  train: string;
  idea: string;
  startPosition: string;
  toList: string;
  yourMove: string;
  opponentMove: string;
  lineComplete: string;
  wrongMove: string;
  hint: string;
  hintMove: string; // "Ход {{move}}: {{from}} → {{to}}"
  finale: string;
  mistakes: string;
  hints: string;
  moveOf: string; // "Ход {{n}} из {{total}}"
  restart: string;
  resultPerfect: string;
  resultDone: string;
  resultTip: string;
  retry: string;
  nextOpening: string;
  navFirst: string;
  navPrev: string;
  navNext: string;
  navLast: string;
}

export interface Translations {
  common: CommonTranslations;
  menu: MenuTranslations;
  settingsPage: SettingsPageTranslations;
  registry: RegistryTranslations;
  taboo?: TabooTranslations;
  bunker?: BunkerTranslations;
  codenames?: CodenamesTranslations;
  millionaire?: MillionaireTranslations;
  decrypto?: DecryptoTranslations;
  alias?: AliasTranslations;
  spy_hunt?: SpyHuntTranslations;
  fake_artist?: FakeArtistTranslations;
  resistance?: ResistanceTranslations;
  telestrations?: TelestrationsTranslations;
  truth_or_dare?: TruthOrDareTranslations;
  just_one?: JustOneTranslations;
  wavelength?: WavelengthTranslations;
  mafia?: MafiaTranslations;
  connect_four?: ConnectFourTranslations;
  taboo_reverse?: TabooReverseTranslations;
  corridor?: CorridorTranslations;
  memo_risk?: MemoRiskTranslations;
  crocodile?: CrocodileTranslations;
  two_truths?: TwoTruthsTranslations;
  who_among_us?: WhoAmongUsTranslations;
  chess_openings?: ChessOpeningsTranslations;

  // Игры добавляются инкрементально по мере запуска /i18n-game <gameKey>
  [gameKey: string]:
    | Record<string, unknown>
    | CommonTranslations
    | MenuTranslations
    | SettingsPageTranslations
    | RegistryTranslations
    | TabooTranslations
    | BunkerTranslations
    | CodenamesTranslations
    | MillionaireTranslations
    | DecryptoTranslations
    | AliasTranslations
    | SpyHuntTranslations
    | FakeArtistTranslations
    | ResistanceTranslations
    | TelestrationsTranslations
    | TruthOrDareTranslations
    | JustOneTranslations
    | WavelengthTranslations
    | MafiaTranslations
    | ConnectFourTranslations
    | TabooReverseTranslations
    | CorridorTranslations
    | MemoRiskTranslations
    | CrocodileTranslations
    | TwoTruthsTranslations
    | WhoAmongUsTranslations
    | ChessOpeningsTranslations
    | undefined;
}
