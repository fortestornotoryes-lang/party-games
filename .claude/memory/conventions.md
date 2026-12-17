# Conventions

Комментарии в коде — на русском. Магические литералы выносить в константы.

## Const-объект вместо enum (везде)

TS `enum` в проекте запрещён. Паттерн (`src/shared/types/index.ts`):

```ts
export const DIFFICULTY = { EASY: 'easy', MEDIUM: 'medium', HARD: 'hard' } as const;
export type Difficulty = (typeof DIFFICULTY)[keyof typeof DIFFICULTY];
```

Так же сделаны `GameKey`, режимы игр (`*_MODES` в constants.ts игры). Фазы игры — тот же паттерн, объявляются в `./types.ts` игры. Встреченный enum или строковые литералы-фазы — переписывать на паттерн.

## Настройки игры (difficulty / mode / rounds / timer)

- Читаются через `useGameSettings()` (`entities/game/model/GameSettingsContext.tsx`)
- Дефолты — `DEFAULT_GAME_CONFIG` там же (+ `GAME_DEFAULT_ROUNDS` для исключений)
- Сеттеры контекста сами персистят конфиг per-game: `storageService.saveGameConfig(gameId)` → ключ `party_app_settings_<gameId>`. Вручную сохранять не нужно.
- Декларативные доп. настройки (кнопки в Setup) описываются в `settings` записи реестра и рендерятся `UniversalGameSettings`

## Персистенция партии (переживает F5)

- `sessionService` (`shared/services/`) — ключ `party_app_session_<gameKey>`, хранит `players` + произвольные `fields`
- В компонентах игр — `usePersistedState(gameKey, field, initial, codec?)` как drop-in замена useState; для Set/Map передавать codec
- Жизненный цикл: Setup при старте очищает сессию; `syncPlayers` в GamePlayRoute сбрасывает её при смене состава. Таймеры — `useTimer`/`useCountdown` (`shared/hooks`): объект-стор, секунды в рендере читать через `TimerValue`/`useTimeLeft` (подробно — gotchas.md, «Производительность»); персист — `usePersistedTimer`

## Долгосрочный прогресс (тренажёры)

Прогресс, который живёт между партиями (освоенные дебюты в ChessOpenings), — `storageService.getGameProgress(id, fallback)` / `saveGameProgress(id, value)`, ключ `party_app_progress_<id>`. Не класть его в `usePersistedState`: сессию партии Setup очищает при каждом старте. Значение из `getGameProgress` лежит в кэше `readJson` — не мутировать, сохранять новый объект.

## Контент и словари

- Пулы контента: `shared/helpers/contentPool.ts` — `availableFromPool` / `drawFromPool` / `drawBatchFromPool`. Used-слова хранятся per-gameId в `storageService`, при исчерпании пул автосбрасывается. Не выбирать слова вручную мимо этих хелперов.
- Если игра берёт слова сразу из нескольких сложностей (Крокодил), у каждой сложности свой used-ключ (`poolGameId` в `CrocodileGame/constants.ts`): `availableFromPool` при исчерпании сбрасывает used всего `gameId`, общий ключ обнулил бы историю соседних сложностей.
- Слова Крокодила (`CrocodileGame/content.ts`) и Alias (`AliasGame/content.ts`): не длиннее 2 слов (правило игры). Счёт слов по пробелам; дефис не разделяет (`Винни-Пух` — 1 слово). Just One — только одиночные слова.
- Кастомные слова: общие (`getCustomWords(gameId)`) + привязанные к сложности через keyed-хранилище (`getCustomWordsByKey('<gameId>_<difficulty>')`); объединение — `getAllCustomWords`
- Контент игры — `content.ts` или `contents/` в папке игры, разбит по `Difficulty` (исключение — ChessOpenings: фиксированный список из 50 линий без пула и сложностей; названия и идеи дебютов двуязычные `{ ru, en }`, т.к. это UI, а не игровые слова)
- Шахматные линии (`ChessOpeningsGame/content.ts`): каждая **заканчивается ходом игрока** и имеет `finale` — конкретный итог (выигрыш материала, мат/ловушка или реализованная идея гамбита); голый обрыв линии пользователь воспринял как «ничем не заканчивается». Оба правила проверяет `npm run test:chess`. Утверждения в `finale` про материал/мат сверять движком — `node scripts/probeChessLine.cjs "<SAN>|<SAN>"` (материал и лучшие ответы в конце линии), а не на глаз: «очевидная» ловушка в Гёринге (Bxf7+, Qxd8) на деле проигрывала фигуру из-за Rxd8
- Запись линий — SAN, как его генерирует `moveLabel` движка: разрешение неоднозначности только если второй конь/ладья **легально** может пойти на поле (связанная фигура не считается: `Nb4`, не `Ncb4`)
- **Правда или Действие**: сложность = острота (easy «Разогрев» / medium «Остро» / hard «18+»). Карточки — шаблоны: `{player}`/`{player2}` (случайные другие игроки; карточки с `{player2}` отфильтровываются при <3 игроках), `{t:N}` (таймер, N ∈ 10/15/20/30/45/60/90/120). Подстановка — `renderCard` в `TruthOrDareGame/helpers.ts`. Правила текста: имя **только в именительном падеже** (не склоняется), **без родовых форм** про игроков (пол неизвестен: «было такое, что ты…», «этот человек»), физический контакт в 18+ — только «с тем, кто согласится». Штрафы за слив — отдельный пул `contents/penalties.ts` со своим used-ключом (`PENALTY_POOL_ID`).
- Свои подписи шкалы сложности игры: `registry.games.<id>.difficulty.{label, options}` в словарях → `difficultyLabel`/`difficultyLabels` из `useLocalizedGame` (Setup и UniversalGameSettings подхватывают сами).

## Командные игры «до N очков» (Алиас, Крокодил)

Победа проверяется **только в конце круга** — `getRoundWinner(teams, target)` из `shared/helpers/teams.ts` (все команды сыграли поровну `turnsPlayed`, единственный лидер ≥ цели; ничья у лидеров → ещё полный круг всеми). Не проверять `score >= target` сразу после хода. Пока круг решающий — `FinalRoundBadge` на экране хода. В новой командной игре на очки — тот же хелпер и поле `turnsPlayed`.

## Эффекты (звук / вибрация / конфетти)

Только через `feedbackService` (`shared/services/`): `playSound`, `vibrate` (паттерны `VIBRATE`), `celebrate(preset, overrides?)` (пресеты `CONFETTI`), `fireworks(colors?)` (возвращает cancel — вернуть из useEffect). Не импортировать `canvas-confetti` напрямую и не проверять `settings.visualEffects` в callsite'ах — сервис делает это сам.

## i18n

`shared/i18n/` — контекст с ru/en словарями (`ru.ts`, `en.ts`, ключи в `keys.ts`), интерполяция `{{var}}`. Язык хранится в настройках (`storageService`).

- **Весь UI переведён** (2026-07-12): неймспейсы `common` / `menu` / `settingsPage` / `registry` + по неймспейсу на игру.
- Тексты реестра игр (title/subtitle/description/режимы/настройки) — в `registry.games.<gameKey>`; статический `GAMES_REGISTRY` хранит только структуру (иконки, темы, лимиты). Локализованные метаданные — через `useLocalizedGame` / `useLocalizedGames` (`entities/game/useLocalizedGame.ts`); `difficultySublabel` принимает `t` третьим аргументом.
- Инструкции игр: `GAME_INSTRUCTIONS` (ru) + `GAME_INSTRUCTIONS_EN` в `entities/game/instructions.ts`, выбор — `getGameInstructions(gameKey, lang)`.
- **Не переводится намеренно**: контент-пулы (слова/вопросы/персонажи Бункера — русский игровой контент), `debug/BunkerBalanceView`, секция «Язык / Language» (двуязычная по дизайну), комментарии в коде.

_Ревизия: 2026-12-17_