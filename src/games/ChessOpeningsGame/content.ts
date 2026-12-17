import { OpeningCategory, type ChessOpening } from './types';

// 50 популярных гамбитов и дебютов. Линии проверяются движком:
// npm run test:chess (scripts/testChessOpenings.cjs) — каждый ход должен быть легальным.
// side — сторона, которая «выбирает» дебют; за неё и тренируется игрок.

const G = OpeningCategory.Gambit;
const O = OpeningCategory.Opening;

export const CHESS_OPENINGS: readonly ChessOpening[] = [
  // ─── Гамбиты белых ──────────────────────────────────────────────────────────
  {
    id: 'kings_gambit',
    eco: 'C39',
    category: G,
    side: 'w',
    name: { ru: 'Королевский гамбит', en: "King's Gambit" },
    idea: {
      ru: 'Белые жертвуют f-пешку, чтобы открыть линию f и захватить центр. Гамбит Кизерицкого: конь прыгает на e5 и давит на f7.',
      en: 'White gives up the f-pawn to open the f-file and seize the centre. In the Kieseritzky the knight jumps to e5 and eyes f7.',
    },
    finale: {
      ru: 'Шах Bb5+ и удар по c6: после bxc6 следуют Nxc6 и Bxc6+ — белые забирают ладью a8.',
      en: 'The Bb5+ check and the blow on c6: after ...bxc6, Nxc6 and Bxc6+ win the a8 rook.',
    },
    moves:
      'e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4 Nh5 Bb5+ c6 dxc6 bxc6 Nxc6 Nxc6 Bxc6+ Kf8 Bxa8',
  },
  {
    id: 'queens_gambit',
    eco: 'D20',
    category: G,
    side: 'w',
    name: { ru: 'Ферзевый гамбит', en: "Queen's Gambit" },
    idea: {
      ru: 'Пешка c4 подрывает центр чёрных. Взять её можно, но удерживать опасно: на b5 белые отвечают a4 и вскрывают большую диагональ.',
      en: 'The c4 pawn undermines Black’s centre. Black may take it, but holding on is risky: ...b5 is met by a4, opening the long diagonal.',
    },
    finale: {
      ru: 'Ферзь f3 бьёт по ладье a8. Защита Nc6 не спасает: Qxc6+ — белые выигрывают коня с шахом.',
      en: 'The queen on f3 hits the a8 rook. ...Nc6 doesn’t help: Qxc6+ wins the knight with check.',
    },
    moves: 'd4 d5 c4 dxc4 e3 b5 a4 c6 axb5 cxb5 Qf3 Nc6 Qxc6+',
  },
  {
    id: 'evans_gambit',
    eco: 'C51',
    category: G,
    side: 'w',
    name: { ru: 'Гамбит Эванса', en: 'Evans Gambit' },
    idea: {
      ru: 'Пешка b4 отвлекает слона c5, после чего c3 и d4 строят мощный центр с темпом. Любимое оружие романтиков XIX века.',
      en: 'The b4 pawn deflects the c5 bishop, then c3 and d4 build a big centre with tempo. A favourite of the 19th-century romantics.',
    },
    finale: {
      ru: 'За пешку белые получили центр и темпы: слон a3 простреливает f8, и чёрный король уже не может рокировать.',
      en: 'For the pawn White has gained time and space: the a3 bishop covers f8, so Black can no longer castle.',
    },
    moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O Nge7 cxd4 d5 exd5 Nxd5 Ba3',
  },
  {
    id: 'danish_gambit',
    eco: 'C21',
    category: G,
    side: 'w',
    name: { ru: 'Датский гамбит', en: 'Danish Gambit' },
    idea: {
      ru: 'Белые жертвуют две пешки ради двух дальнобойных слонов на c4 и b2. Любое неточное развитие чёрных — и пункт f7 рушится.',
      en: 'White sacrifices two pawns for two raking bishops on c4 and b2. One careless developing move by Black and f7 collapses.',
    },
    finale: {
      ru: 'После e5 конь уходит на e4, и Qd5 нападает сразу на коня и на f7 с угрозой мата. Чёрные защищаются Qe7 — и белые забирают коня.',
      en: 'After e5 the knight goes to e4, and Qd5 hits both the knight and f7 with a mate threat. Black defends with ...Qe7 and White collects the knight.',
    },
    moves: 'e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Nf6 e5 Ne4 Qd5 Qe7 Qxe4',
  },
  {
    id: 'smith_morra',
    eco: 'B21',
    category: G,
    side: 'w',
    name: { ru: 'Гамбит Смит-Морра', en: 'Smith-Morra Gambit' },
    idea: {
      ru: 'Против Сицилианской белые отдают пешку за быстрое развитие и открытые линии c и d. Слон c4 и ферзь d1 смотрят на f7 и d8.',
      en: 'Against the Sicilian White gives a pawn for rapid development and open c- and d-files. The c4 bishop and d1 queen eye f7 and d8.',
    },
    finale: {
      ru: 'Классическая ловушка: e5! и после Nxe5 Nxe5 dxe5 следует Bxf7+ — король уходит с линии d, и Qxd8 забирает ферзя.',
      en: 'A classic trap: e5! and after ...Nxe5 Nxe5 dxe5 comes Bxf7+ — the king is deflected and Qxd8 wins the queen.',
    },
    moves: 'e4 c5 d4 cxd4 c3 dxc3 Nxc3 Nc6 Nf3 d6 Bc4 Nf6 e5 Nxe5 Nxe5 dxe5 Bxf7+ Kxf7 Qxd8',
  },
  {
    id: 'scotch_gambit',
    eco: 'C44',
    category: G,
    side: 'w',
    name: { ru: 'Шотландский гамбит', en: 'Scotch Gambit' },
    idea: {
      ru: 'Вместо взятия на d4 белые развивают слона c4 и толкают e5, выгоняя коня. Пешка d4 отыгрывается позже.',
      en: 'Instead of recapturing on d4, White develops the bishop to c4 and kicks the knight with e5. The d4 pawn is regained later.',
    },
    finale: {
      ru: 'Пешка отыграна (Nxd4), а f3 выгоняет коня с e4. Дальше f4–f5: пешки белых идут в атаку на королевском фланге.',
      en: 'The pawn is back (Nxd4) and f3 kicks the e4 knight. Next comes f4–f5: White’s pawns roll forward on the kingside.',
    },
    moves: 'e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7 Bxc6 bxc6 O-O Bc5 f3',
  },
  {
    id: 'goring_gambit',
    eco: 'C44',
    category: G,
    side: 'w',
    name: { ru: 'Гамбит Гёринга', en: 'Göring Gambit' },
    idea: {
      ru: 'Белые отдают пешку c3 ради быстрого развития коня и слона. Структура похожа на Датский гамбит, но спокойнее.',
      en: 'White gives the c3 pawn for quick development of knight and bishop. Similar to the Danish, but less committal.',
    },
    finale: {
      ru: 'За две пешки — атака: ферзь b3 и слон c4 бьют по f7, а Ba3 гонит ферзя и не даёт чёрным рокировать.',
      en: 'Two pawns down, White has the attack: queen b3 and bishop c4 hit f7, while Ba3 harasses the queen and stops Black from castling.',
    },
    moves: 'e4 e5 Nf3 Nc6 d4 exd4 c3 dxc3 Nxc3 Bb4 Bc4 d6 O-O Bxc3 bxc3 Nf6 e5 dxe5 Qb3 Qe7 Ba3',
  },
  {
    id: 'vienna_gambit',
    eco: 'C29',
    category: G,
    side: 'w',
    name: { ru: 'Венский гамбит', en: 'Vienna Gambit' },
    idea: {
      ru: 'После Nc3 белые играют f4, как в Королевском гамбите, но с уже развитым конём. Пешка e5 теснит чёрных.',
      en: 'After Nc3 White plays f4 like a King’s Gambit, but with a knight already developed. The e5 pawn cramps Black.',
    },
    finale: {
      ru: 'Взятие на проходе вскрывает линию f: после размена на f6 у белых крепкий центр d4 и открытые линии для ладьи и слонов.',
      en: 'The en passant capture opens the f-file: after the trade on f6 White has a firm d4 centre and open lines for rook and bishops.',
    },
    moves: 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Be7 d4 O-O Bd3 f5 exf6',
  },
  {
    id: 'blackmar_diemer',
    eco: 'D00',
    category: G,
    side: 'w',
    name: { ru: 'Гамбит Блэкмара — Димера', en: 'Blackmar-Diemer Gambit' },
    idea: {
      ru: 'Белые жертвуют пешку e4 ради открытой линии f и атаки на короля. Конь f3, слоны g5 и d3, рокировка — и вперёд.',
      en: 'White sacrifices the e4 pawn for the open f-file and a kingside attack: knight f3, bishops g5 and d3, castle and go.',
    },
    finale: {
      ru: 'Белые рокировали и нацелены на f7 и h7: за пешку у них открытая линия f и все фигуры в игре, а чёрные ещё не развились.',
      en: 'White has castled and eyes f7 and h7: for the pawn there is an open f-file and every piece in play, while Black is still developing.',
    },
    moves: 'd4 d5 e4 dxe4 Nc3 Nf6 f3 exf3 Nxf3 e6 Bg5 Be7 Bd3 c5 O-O',
  },
  {
    id: 'halloween_gambit',
    eco: 'C47',
    category: G,
    side: 'w',
    name: { ru: 'Гамбит Хэллоуин', en: 'Halloween Gambit' },
    idea: {
      ru: 'Белые отдают целого коня за пешку e5, а затем гоняют чёрных коней пешками d4–d5, f4 и e5. Страшно, но весело.',
      en: 'White gives a whole knight for the e5 pawn, then chases Black’s knights with pawns: d4–d5, f4 and e5. Scary but fun.',
    },
    finale: {
      ru: 'Пешка d6 — кость в горле: слон f8 и ферзевый фланг чёрных заперты, кони отогнаны на последний ряд. За коня — пространство и инициатива.',
      en: 'The d6 pawn is a bone in Black’s throat: the f8 bishop and queenside are locked in and the knights are back home. For the knight White has space and initiative.',
    },
    moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Nxe5 Nxe5 d4 Nc6 d5 Ne5 f4 Ng6 e5 Ng8 d6',
  },
  {
    id: 'fried_liver',
    eco: 'C57',
    category: G,
    side: 'w',
    name: { ru: 'Атака «Жареная печёнка»', en: 'Fried Liver Attack' },
    idea: {
      ru: 'В защите двух коней белые жертвуют коня на f7 и выводят короля чёрных в центр. Ферзь f3 и конь c3 атакуют d5.',
      en: 'In the Two Knights White sacrifices a knight on f7 and drags the black king to the centre. Queen f3 and knight c3 hit d5.',
    },
    finale: {
      ru: 'Король чёрных застрял на e6: d4 вскрывает центр, слон f4 добавляет давления. За коня — атака, которую на практике почти невозможно отбить.',
      en: 'Black’s king is stuck on e6: d4 rips open the centre and Bf4 adds pressure. For the knight White has an attack that is very hard to survive in practice.',
    },
    moves:
      'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4 Qe4 c6 a3 Na6 d4 Nc7 Bf4',
  },
  {
    id: 'staunton_gambit',
    eco: 'A82',
    category: G,
    side: 'w',
    name: { ru: 'Гамбит Стаунтона', en: 'Staunton Gambit' },
    idea: {
      ru: 'Против Голландской защиты белые сразу бьют по слабому e4. Пешка отыгрывается, а королевский фланг чёрных ослаблен.',
      en: 'Against the Dutch White strikes at the weak e4 square at once. The pawn is regained and Black’s kingside is loosened.',
    },
    finale: {
      ru: 'Пешка отыграна, белые развились быстрее и нацелены на короля: Bd3, Qe2 и длинная рокировка.',
      en: 'The pawn is regained, White is ahead in development and aims at the king: Bd3, Qe2 and long castling.',
    },
    moves: 'd4 f5 e4 fxe4 Nc3 Nf6 Bg5 e6 Nxe4 Be7 Bxf6 Bxf6 Nf3 d5 Nxf6+ Qxf6 Bd3',
  },

  // ─── Гамбиты чёрных ─────────────────────────────────────────────────────────
  {
    id: 'budapest_gambit',
    eco: 'A52',
    category: G,
    side: 'b',
    name: { ru: 'Будапештский гамбит', en: 'Budapest Gambit' },
    idea: {
      ru: 'Чёрные отдают пешку e5, но быстро отыгрывают её конями g4 и c6. Шах Bb4+ мешает белым удобно развиться.',
      en: 'Black gives the e5 pawn but wins it back with knights on g4 and c6. The Bb4+ check disrupts White’s development.',
    },
    finale: {
      ru: 'Пешка отыграна: конь e5 стоит в центре, а связка Bb4 мешает белым. Материал равный, инициатива у чёрных.',
      en: 'The pawn is back: the e5 knight is centralised and the Bb4 pin bothers White. Material is level and Black has the initiative.',
    },
    moves: 'd4 Nf6 c4 e5 dxe5 Ng4 Bf4 Nc6 Nf3 Bb4+ Nbd2 Qe7 a3 Ngxe5 Nxe5 Nxe5',
  },
  {
    id: 'benko_gambit',
    eco: 'A57',
    category: G,
    side: 'b',
    name: { ru: 'Гамбит Волжский (Бенко)', en: 'Benko Gambit' },
    idea: {
      ru: 'Чёрные жертвуют пешку b5 ради открытых линий a и b. Слон g7 и ладьи давят на ферзевый фланг белых весь эндшпиль.',
      en: 'Black sacrifices the b5 pawn for the open a- and b-files. The g7 bishop and rooks press on White’s queenside for ages.',
    },
    finale: {
      ru: 'Пешка отдана навсегда, но взамен — открытые линии a и b, дальнобойный слон g7 и долгое давление на ферзевом фланге.',
      en: 'The pawn is gone for good, but Black gets the open a- and b-files, a long-range g7 bishop and lasting queenside pressure.',
    },
    moves: 'd4 Nf6 c4 c5 d5 b5 cxb5 a6 bxa6 Bxa6 Nc3 d6 e4 Bxf1 Kxf1 g6 g3 Bg7 Kg2 O-O',
  },
  {
    id: 'albin_countergambit',
    eco: 'D08',
    category: G,
    side: 'b',
    name: { ru: 'Контргамбит Альбина', en: 'Albin Countergambit' },
    idea: {
      ru: 'В ответ на ферзевый гамбит чёрные жертвуют пешку сами. Клин d4 стесняет белых, а неосторожное e3 ведёт к катастрофе.',
      en: 'Black answers the Queen’s Gambit with a pawn sacrifice of their own. The d4 wedge cramps White, and a careless e3 leads to disaster.',
    },
    finale: {
      ru: 'Ловушка Ласкера: после Bxb4 пешка рвётся вперёд — exf2+ и fxg1=N+! Превращение в коня с шахом, затем Qh4+, и чёрные выигрывают.',
      en: 'The Lasker Trap: after Bxb4 the pawn charges on — ...exf2+ and ...fxg1=N+! Promotion to a knight with check, then ...Qh4+, and Black wins.',
    },
    moves: 'd4 d5 c4 e5 dxe5 d4 e3 Bb4+ Bd2 dxe3 Bxb4 exf2+ Ke2 fxg1=N+ Ke1 Qh4+ Kd2 Nc6',
  },
  {
    id: 'latvian_gambit',
    eco: 'C40',
    category: G,
    side: 'b',
    name: { ru: 'Латышский гамбит', en: 'Latvian Gambit' },
    idea: {
      ru: 'Самый рискованный ответ на 2.Nf3: чёрные играют f5 и сразу атакуют центр. Ферзь выходит рано, нужна точность.',
      en: 'The riskiest reply to 2.Nf3: Black plays ...f5 and attacks the centre at once. The queen comes out early — precision needed.',
    },
    finale: {
      ru: 'Пешка отыграна, материал равный. Чёрные развиваются с темпом, но позиция рискованная — король ещё в центре.',
      en: 'The pawn is back and material is level. Black develops with tempo, but it is risky — the king is still in the centre.',
    },
    moves: 'e4 e5 Nf3 f5 Nxe5 Qf6 d4 d6 Nc4 fxe4 Nc3 Qg6 f3 exf3 Qxf3 Nc6',
  },
  {
    id: 'falkbeer_countergambit',
    eco: 'C31',
    category: G,
    side: 'b',
    name: { ru: 'Контргамбит Фалькбеера', en: 'Falkbeer Countergambit' },
    idea: {
      ru: 'На Королевский гамбит чёрные отвечают d5 и жертвуют пешку e4, которая мешает развитию белых. Конь e4 очень активен.',
      en: 'Black meets the King’s Gambit with ...d5 and a pawn on e4 that hampers White’s development. The e4 knight is very active.',
    },
    finale: {
      ru: 'За пешку чёрные быстро развились: конь e4 и слоны c5 и f5 бьют по f2 и c2. Если белые жадно сыграют g4?, следует O-O! с атакой по линии e.',
      en: 'For the pawn Black is quickly developed: the e4 knight and bishops on c5 and f5 hit f2 and c2. If White greedily plays g4?, ...O-O! brings an attack down the e-file.',
    },
    moves: 'e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 Bf5',
  },
  {
    id: 'marshall_attack',
    eco: 'C89',
    category: G,
    side: 'b',
    name: { ru: 'Атака Маршалла', en: 'Marshall Attack' },
    idea: {
      ru: 'В Испанской партии чёрные жертвуют пешку d5 ради атаки на короля белых. Фигуры чёрных быстро нацеливаются на h2.',
      en: 'In the Ruy Lopez Black sacrifices the d5 pawn for a kingside attack. Black’s pieces quickly aim at h2.',
    },
    finale: {
      ru: 'Ферзь h3 у самого короля: за пешку чёрные получили настоящую атаку — дальше Bg4 и ладьи на линию e.',
      en: 'The queen lands on h3 next to the king: for the pawn Black has a real attack — next come ...Bg4 and the rooks to the e-file.',
    },
    moves:
      'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1 Qh4 g3 Qh3',
  },
  {
    id: 'stafford_gambit',
    eco: 'C42',
    category: G,
    side: 'b',
    name: { ru: 'Гамбит Стаффорда', en: 'Stafford Gambit' },
    idea: {
      ru: 'В Русской партии чёрные отдают пешку e5 за ловушки. Если белые жадничают Bg5, следует Nxe4 и мат слоном g4.',
      en: 'In the Petrov Black gives the e5 pawn for traps. If White greedily plays Bg5, ...Nxe4 leads to mate with the g4 bishop.',
    },
    finale: {
      ru: 'Жадное Bxd8 наказано: Bxf2+ выгоняет короля на e2, и Bg4 — мат. Ферзь отдан за мат!',
      en: 'The greedy Bxd8 is punished: ...Bxf2+ drives the king to e2 and ...Bg4 is mate. The queen was a price worth paying!',
    },
    moves: 'e4 e5 Nf3 Nf6 Nxe5 Nc6 Nxc6 dxc6 d3 Bc5 Bg5 Nxe4 Bxd8 Bxf2+ Ke2 Bg4#',
  },
  {
    id: 'schliemann_gambit',
    eco: 'C63',
    category: G,
    side: 'b',
    name: { ru: 'Гамбит Шлимана (Яниша)', en: 'Schliemann Gambit' },
    idea: {
      ru: 'В Испанской чёрные играют f5, как гамбит наоборот. Ферзь g5 и конь f6 создают острую контригру.',
      en: 'Black plays ...f5 in the Ruy Lopez, a reversed King’s Gambit. Queen g5 and knight f6 create sharp counterplay.',
    },
    finale: {
      ru: 'Материал равный, чёрные развиты, ферзь f4 активен. Позиция очень острая: дальше Ne5+ c6 — шансы у обеих сторон.',
      en: 'Material is level, Black is developed and the f4 queen is active. Very sharp: Ne5+ ...c6 follows with chances for both sides.',
    },
    moves: 'e4 e5 Nf3 Nc6 Bb5 f5 Nc3 fxe4 Nxe4 d5 Nxe5 dxe4 Nxc6 Qg5 Qe2 Nf6 f4 Qxf4',
  },

  // ─── Дебюты белых ───────────────────────────────────────────────────────────
  {
    id: 'ruy_lopez',
    eco: 'C92',
    category: O,
    side: 'w',
    name: { ru: 'Испанская партия', en: 'Ruy Lopez' },
    idea: {
      ru: 'Слон b5 давит на коня — защитника e5. Закрытый вариант: медленный манёвр, c3 и d4, конь b1 идёт на королевский фланг.',
      en: 'The b5 bishop pressures the knight that guards e5. In the Closed line White plays slowly: c3 and d4, then manoeuvres.',
    },
    finale: {
      ru: 'Классическая Испанская: белые построили центр c3–d4, слон c2 нацелен на королевский фланг. План — Nbd2–f1–g3 и давление на e5.',
      en: 'A classic Ruy Lopez: White has the c3–d4 centre and the c2 bishop eyes the kingside. The plan is Nbd2–f1–g3 and pressure on e5.',
    },
    moves: 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4',
  },
  {
    id: 'italian_game',
    eco: 'C54',
    category: O,
    side: 'w',
    name: { ru: 'Итальянская партия', en: 'Italian Game' },
    idea: {
      ru: 'Слон c4 нацелен на f7. Современный «пианиссимо»: c3, d3, рокировка и долгий манёвр конём b1–d2–f1–g3.',
      en: 'The c4 bishop eyes f7. The modern Giuoco Pianissimo: c3, d3, castle and a long knight trip b1–d2–f1–g3.',
    },
    finale: {
      ru: 'Позиция «пианиссимо»: всё защищено, белые готовят манёвр Nd2–f1–g3 и позже d4.',
      en: 'A Pianissimo set-up: everything is protected and White prepares Nd2–f1–g3 and later d4.',
    },
    moves: 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7 Nbd2',
  },
  {
    id: 'scotch_game',
    eco: 'C45',
    category: O,
    side: 'w',
    name: { ru: 'Шотландская партия', en: 'Scotch Game' },
    idea: {
      ru: 'Белые сразу вскрывают центр ходом d4. Вариант Мизеса: размен на c6 и e5 портят чёрным пешечную структуру.',
      en: 'White opens the centre at once with d4. In the Mieses line, Nxc6 and e5 damage Black’s pawn structure.',
    },
    finale: {
      ru: 'Пешки e5 и c4 стесняют чёрных, b3 защищает c4. У чёрных сдвоенные пешки, у белых — пространство.',
      en: 'The e5 and c4 pawns cramp Black and b3 supports c4. Black has doubled pawns, White has space.',
    },
    moves: 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3',
  },
  {
    id: 'four_knights',
    eco: 'C48',
    category: O,
    side: 'w',
    name: { ru: 'Испанская партия четырёх коней', en: 'Four Knights Game' },
    idea: {
      ru: 'Классика: все кони развиты, слоны на b5 и b4. Связка Bg5 и размен на c3 решают, у кого будет лучше структура.',
      en: 'A classic: all four knights out, bishops on b5 and b4. The Bg5 pin and the trade on c3 decide whose structure is better.',
    },
    finale: {
      ru: 'Связка Bg5 неприятна чёрным, у белых пара слонов и линия e. Re1 готовит d4.',
      en: 'The Bg5 pin is annoying for Black; White has the bishop pair and the e-file. Re1 prepares d4.',
    },
    moves: 'e4 e5 Nf3 Nc6 Nc3 Nf6 Bb5 Bb4 O-O O-O d3 d6 Bg5 Bxc3 bxc3 Qe7 Re1',
  },
  {
    id: 'london_system',
    eco: 'D02',
    category: O,
    side: 'w',
    name: { ru: 'Лондонская система', en: 'London System' },
    idea: {
      ru: 'Универсальная схема: d4, Bf4, e3, c3, Nd2, Ngf3, Bd3. Слон f4 выводится до e3, затем отступает на g3.',
      en: 'A universal setup: d4, Bf4, e3, c3, Nd2, Ngf3, Bd3. The bishop comes out before e3 and later drops back to g3.',
    },
    finale: {
      ru: 'Схема построена: слоны d3 и g3, кони d2 и f3, пешки d4–e3–c3. Дальше O-O, Qe2 и e4.',
      en: 'The set-up is complete: bishops on d3 and g3, knights on d2 and f3, pawns on d4–e3–c3. Next: O-O, Qe2 and e4.',
    },
    moves: 'd4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6 Bg3 O-O Bd3',
  },
  {
    id: 'catalan',
    eco: 'E05',
    category: O,
    side: 'w',
    name: { ru: 'Каталонское начало', en: 'Catalan Opening' },
    idea: {
      ru: 'Ферзевый гамбит с фианкетто g2. Слон g2 давит по большой диагонали, пешка c4 отыгрывается ферзём.',
      en: 'A Queen’s Gambit with a g2 fianchetto. The bishop pressures the long diagonal and the queen wins back c4.',
    },
    finale: {
      ru: 'Пешка c4 отыграна, слон g2 давит по большой диагонали, а Bd2 готовит Bb4 или Rc1. Давление без риска.',
      en: 'The c4 pawn is back, the g2 bishop presses down the long diagonal and Bd2 prepares Bb4 or Rc1. Risk-free pressure.',
    },
    moves: 'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7 Bd2',
  },
  {
    id: 'english_opening',
    eco: 'A29',
    category: O,
    side: 'w',
    name: { ru: 'Английское начало', en: 'English Opening' },
    idea: {
      ru: 'Сицилианская защита с лишним темпом: c4, фианкетто g2 и давление на центр с фланга.',
      en: 'A reversed Sicilian with an extra tempo: c4, a g2 fianchetto and pressure on the centre from the flank.',
    },
    finale: {
      ru: 'Сицилианская наоборот: a3 готовит b4–b5 и наступление на ферзевом фланге, слон g2 бьёт по большой диагонали.',
      en: 'A reversed Sicilian: a3 prepares b4–b5 and a queenside advance while the g2 bishop rakes the long diagonal.',
    },
    moves: 'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 d3 O-O a3',
  },
  {
    id: 'reti_opening',
    eco: 'A13',
    category: O,
    side: 'w',
    name: { ru: 'Начало Рети', en: 'Réti Opening' },
    idea: {
      ru: 'Гипермодерн: белые не занимают центр пешками, а контролируют его издалека — конём f3 и двумя слонами в фианкетто.',
      en: 'Hypermodern play: White controls the centre from afar with Nf3 and two fianchettoed bishops instead of pawns.',
    },
    finale: {
      ru: 'Оба слона в фианкетто, e3 укрепляет центр. Белые давят на d5 издалека и готовят d4 или Nc3.',
      en: 'Both bishops are fianchettoed and e3 shores up the centre. White presses on d5 from afar and prepares d4 or Nc3.',
    },
    moves: 'Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3 c5 Bb2 Nc6 e3',
  },
  {
    id: 'kings_indian_attack',
    eco: 'A07',
    category: O,
    side: 'w',
    name: { ru: 'Староиндийская атака', en: "King's Indian Attack" },
    idea: {
      ru: 'Староиндийская защита за белых: Nf3, g3, Bg2, рокировка, d3, Nbd2 и прорыв e4. Работает против почти всего.',
      en: 'A King’s Indian with White: Nf3, g3, Bg2, castle, d3, Nbd2 and the e4 break. Works against almost anything.',
    },
    finale: {
      ru: 'Цель схемы — прорыв e4 — достигнута. Дальше e5 или вскрытие центра и атака на королевском фланге.',
      en: 'The goal of the set-up — the e4 break — is achieved. Next: e5 or opening the centre and a kingside attack.',
    },
    moves: 'Nf3 d5 g3 Nf6 Bg2 c6 O-O Bg4 d3 Nbd7 Nbd2 e5 e4',
  },
  {
    id: 'colle_system',
    eco: 'D05',
    category: O,
    side: 'w',
    name: { ru: 'Система Колле', en: 'Colle System' },
    idea: {
      ru: 'Спокойная схема с пешками d4–e3–c3 и слоном d3. Цель — подготовить прорыв e4 и атаку на королевском фланге.',
      en: 'A quiet setup with pawns on d4–e3–c3 and a bishop on d3. The aim is to prepare the e4 break and a kingside attack.',
    },
    finale: {
      ru: 'Прорыв e4 сделан: центр вскрывается, слон d3 и ферзь нацелены на h7. Классическая атака Колле.',
      en: 'The e4 break is in: the centre opens and the d3 bishop and queen aim at h7 — the classic Colle attack.',
    },
    moves: 'd4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4',
  },
  {
    id: 'trompowsky',
    eco: 'A45',
    category: O,
    side: 'w',
    name: { ru: 'Атака Тромповского', en: 'Trompowsky Attack' },
    idea: {
      ru: 'Слон g5 уже на втором ходу выбивает чёрных из теории. Белые готовы разменять слона на коня ради структуры.',
      en: 'Bg5 on move two takes Black out of theory early. White is happy to trade bishop for knight to damage the structure.',
    },
    finale: {
      ru: 'Ферзи разменены, у чёрных сдвоенные пешки b. Белые занимают центр ходом e4 и играют на лучшую структуру.',
      en: 'Queens are off and Black has doubled b-pawns. White grabs the centre with e4 and plays for the better structure.',
    },
    moves: 'd4 Nf6 Bg5 Ne4 Bf4 c5 f3 Qa5+ c3 Nf6 Nd2 cxd4 Nb3 Qb6 Qxd4 Nc6 Qxb6 axb6 e4',
  },
  {
    id: 'bird_opening',
    eco: 'A03',
    category: O,
    side: 'w',
    name: { ru: 'Начало Бёрда', en: "Bird's Opening" },
    idea: {
      ru: 'Ход f4 захватывает поле e5. Слон b2 и конь f3 контролируют его, а белые готовят атаку на королевском фланге.',
      en: 'The f4 pawn grabs the e5 square. The b2 bishop and f3 knight control it while White prepares a kingside attack.',
    },
    finale: {
      ru: 'Конь a3 идёт на c4 или b5 и прикрывает c2. Белые контролируют e5 и готовят Qe1–h4 с атакой.',
      en: 'The a3 knight heads for c4 or b5 and guards c2. White controls e5 and prepares Qe1–h4 with an attack.',
    },
    moves: 'f4 d5 Nf3 Nf6 e3 g6 b3 Bg7 Bb2 O-O Be2 c5 O-O Nc6 Na3',
  },
  {
    id: 'bishops_opening',
    eco: 'C24',
    category: O,
    side: 'w',
    name: { ru: 'Дебют слона', en: "Bishop's Opening" },
    idea: {
      ru: 'Слон сразу встаёт на c4 и нацелен на f7. Белые сохраняют гибкость и могут перейти в Итальянскую или Венскую.',
      en: 'The bishop goes straight to c4 and targets f7. White stays flexible and can transpose to the Italian or Vienna.',
    },
    finale: {
      ru: 'Центр вскрыт, белые разменялись на e4 и сохранили давление слона b3 на f7.',
      en: 'The centre is open, White has traded on e4 and keeps the b3 bishop’s pressure on f7.',
    },
    moves: 'e4 e5 Bc4 Nf6 d3 c6 Nf3 d5 Bb3 Bd6 Nc3 dxe4 Ng5 O-O Ncxe4 Nxe4 Nxe4',
  },

  // ─── Дебюты чёрных ──────────────────────────────────────────────────────────
  {
    id: 'sicilian_najdorf',
    eco: 'B90',
    category: O,
    side: 'b',
    name: { ru: 'Сицилианская: вариант Найдорфа', en: 'Sicilian Najdorf' },
    idea: {
      ru: 'Ход a6 готовит e5 или b5 и не пускает фигуры на b5. Английская атака: белые рокируют длинно, начинается гонка атак.',
      en: '...a6 prepares ...e5 or ...b5 and keeps pieces off b5. In the English Attack White castles long and a race begins.',
    },
    finale: {
      ru: 'Английская атака: короли на разных флангах. Белые пойдут g4–g5, чёрные — b5–b4. Кто быстрее, тот и победит.',
      en: 'English Attack: opposite-side castling. White plays g4–g5, Black ...b5–b4 — whoever is faster wins.',
    },
    moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7',
  },
  {
    id: 'sicilian_dragon',
    eco: 'B76',
    category: O,
    side: 'b',
    name: { ru: 'Сицилианская: вариант Дракона', en: 'Sicilian Dragon' },
    idea: {
      ru: 'Слон g7 — «дракон» на большой диагонали. В Югославской атаке белые штурмуют пешками h4–h5, чёрные бьют по линии c.',
      en: 'The g7 bishop is the “dragon” on the long diagonal. In the Yugoslav Attack White storms with h4–h5, Black hits down the c-file.',
    },
    finale: {
      ru: 'Ладья c8 и слон g7 нацелены на короля белых. Дальше Ne5 и жертва качества на c3 — фирменный удар Дракона.',
      en: 'The c8 rook and g7 bishop aim at White’s king. Next ...Ne5 and the exchange sacrifice on c3 — the Dragon’s trademark blow.',
    },
    moves: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8',
  },
  {
    id: 'sicilian_sveshnikov',
    eco: 'B33',
    category: O,
    side: 'b',
    name: { ru: 'Сицилианская: вариант Свешникова', en: 'Sicilian Sveshnikov' },
    idea: {
      ru: 'Чёрные ставят пешку на e5, соглашаясь на дыру d5 ради активных фигур. После Bxf6 gxf6 пешка f5 подрывает центр.',
      en: 'Black plays ...e5, accepting a hole on d5 for active pieces. After Bxf6 gxf6 the ...f5 break hits the centre.',
    },
    finale: {
      ru: 'Пешка f5 подрывает e4: у чёрных пара слонов и активная игра в обмен на ослабленную структуру.',
      en: '...f5 undermines e4: Black has the bishop pair and active play in exchange for a damaged structure.',
    },
    moves: 'e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 Nf6 Nc3 e5 Ndb5 d6 Bg5 a6 Na3 b5 Bxf6 gxf6 Nd5 f5',
  },
  {
    id: 'french_winawer',
    eco: 'C18',
    category: O,
    side: 'b',
    name: { ru: 'Французская защита: Винавер', en: 'French Defence: Winawer' },
    idea: {
      ru: 'Связка Bb4 и размен на c3 портят пешки белых. Цена — пешка g7: чёрные жертвуют её ради контригры в центре.',
      en: 'The Bb4 pin and the trade on c3 wreck White’s pawns. The price is the g7 pawn, given up for counterplay in the centre.',
    },
    finale: {
      ru: 'Ферзь белых забрал пешки g7 и h7, но cxd4 вскрыл центр: белый король застрял, чёрные атакуют по линиям c и g.',
      en: 'White’s queen grabbed g7 and h7, but ...cxd4 rips the centre open: White’s king is stuck and Black attacks down the c- and g-files.',
    },
    moves: 'e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4',
  },
  {
    id: 'caro_kann',
    eco: 'B19',
    category: O,
    side: 'b',
    name: { ru: 'Защита Каро — Канн', en: 'Caro-Kann Defence' },
    idea: {
      ru: 'Надёжная защита: c6 поддерживает d5, а белопольный слон выходит на f5 до e6. Чёрные получают крепкую позицию.',
      en: 'A solid defence: ...c6 supports ...d5 and the light-squared bishop gets out to f5 before ...e6. Very sturdy.',
    },
    finale: {
      ru: 'Белопольные слоны разменяны, e6 строит прочную цепь. У чёрных надёжная позиция без слабостей.',
      en: 'The light-squared bishops are traded and ...e6 builds a firm chain. Black is solid with no weaknesses.',
    },
    moves: 'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6',
  },
  {
    id: 'pirc_defence',
    eco: 'B09',
    category: O,
    side: 'b',
    name: { ru: 'Защита Пирца', en: 'Pirc Defence' },
    idea: {
      ru: 'Чёрные отдают центр и бьют по нему позже. Против Австрийской атаки (f4) — контрудар c5 и игра по линии b.',
      en: 'Black concedes the centre and strikes at it later. Against the Austrian Attack (f4) comes ...c5 and play on the b-file.',
    },
    finale: {
      ru: 'Центр белых закрыт ходом d5, ладья b8 готовит b5. Чёрные играют на ферзевом фланге.',
      en: 'White’s centre is closed with d5 and ...Rb8 prepares ...b5. Black plays on the queenside.',
    },
    moves: 'e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Na6 O-O c5 d5 Rb8',
  },
  {
    id: 'alekhine_defence',
    eco: 'B04',
    category: O,
    side: 'b',
    name: { ru: 'Защита Алехина', en: "Alekhine's Defence" },
    idea: {
      ru: 'Конь f6 провоцирует пешки белых идти вперёд, чтобы потом атаковать растянутый центр. Связка Bg4 давит на d4.',
      en: 'The f6 knight lures White’s pawns forward so the over-extended centre can be attacked. The Bg4 pin hits d4.',
    },
    finale: {
      ru: 'Центр белых разменян, у чёрных крепкая позиция и давление на d4. Пешки белых уже не так страшны.',
      en: 'White’s centre has been traded down; Black is solid and pressing d4. White’s pawns are no longer scary.',
    },
    moves: 'e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6 h3 Bh5 exd6 cxd6',
  },
  {
    id: 'scandinavian',
    eco: 'B01',
    category: O,
    side: 'b',
    name: { ru: 'Скандинавская защита', en: 'Scandinavian Defence' },
    idea: {
      ru: 'Чёрные сразу размениваются в центре, ферзь уходит на a5. Структура c6–e6 и слон f5 — как в Каро — Канн.',
      en: 'Black trades in the centre at once and the queen goes to a5. The c6–e6 structure and the f5 bishop resemble the Caro-Kann.',
    },
    finale: {
      ru: 'Все фигуры чёрных развиты, ферзь a5 и слон b4 давят на c3. Позиция надёжная и активная.',
      en: 'All of Black’s pieces are out; the a5 queen and b4 bishop press on c3. Solid and active.',
    },
    moves: 'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bb4 O-O-O Nbd7',
  },
  {
    id: 'petrov_defence',
    eco: 'C42',
    category: O,
    side: 'b',
    name: { ru: 'Русская партия (защита Петрова)', en: 'Petrov Defence' },
    idea: {
      ru: 'Симметричный ответ Nf6. Важно не бить сразу на e4: сначала d6, иначе ферзь e2 выигрывает коня.',
      en: 'The symmetrical ...Nf6. Don’t capture on e4 right away: play ...d6 first, or Qe2 wins the knight.',
    },
    finale: {
      ru: 'Крепкая симметричная позиция: конь b4 бьёт по c2 и d3, слон f5 развит. Чёрные уравняли.',
      en: 'A solid symmetrical position: the b4 knight eyes c2 and d3 and the f5 bishop is out. Black has equalised.',
    },
    moves: 'e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7 c4 Nb4 Be2 O-O Nc3 Bf5',
  },
  {
    id: 'philidor_defence',
    eco: 'C41',
    category: O,
    side: 'b',
    name: { ru: 'Защита Филидора', en: 'Philidor Defence' },
    idea: {
      ru: 'Крепкая пешка e5 при поддержке d6. Схема Ханама: Nbd7, Be7, c6 — тесно, но очень надёжно.',
      en: 'A firm e5 pawn backed by ...d6. In the Hanham setup — ...Nbd7, ...Be7, ...c6 — Black is cramped but very solid.',
    },
    finale: {
      ru: 'Схема Ханама построена: e5 стоит крепко, b6 готовит Bb7. Тесно, но надёжно.',
      en: 'The Hanham set-up is complete: e5 holds firm and ...b6 prepares ...Bb7. Cramped but solid.',
    },
    moves: 'e4 e5 Nf3 d6 d4 Nf6 Nc3 Nbd7 Bc4 Be7 O-O O-O Re1 c6 a4 b6',
  },
  {
    id: 'two_knights',
    eco: 'C59',
    category: O,
    side: 'b',
    name: { ru: 'Защита двух коней', en: 'Two Knights Defence' },
    idea: {
      ru: 'На Ng5 чёрные не защищают f7, а отвечают Na5 и жертвуют пешку за развитие. Белые теряют темпы на отступления.',
      en: 'Against Ng5 Black doesn’t defend f7 but plays ...Na5, giving a pawn for development while White loses time retreating.',
    },
    finale: {
      ru: 'Белые тратили время на отступления, а чёрные за пешку получили развитие и пространство. Bd6 готовит O-O и f5.',
      en: 'White spent time retreating while Black gained development and space for the pawn. ...Bd6 prepares ...O-O and ...f5.',
    },
    moves: 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6',
  },
  {
    id: 'kings_indian',
    eco: 'E97',
    category: O,
    side: 'b',
    name: { ru: 'Староиндийская защита', en: "King's Indian Defence" },
    idea: {
      ru: 'Чёрные пускают белых в центр, а потом бьют e5. После d5 пешечные цепи расходятся: белые атакуют ферзевый фланг, чёрные — королевский.',
      en: 'Black lets White take the centre, then hits back with ...e5. After d5 the chains lock: White attacks the queenside, Black the king.',
    },
    finale: {
      ru: 'Центр закрыт: белые пойдут c5 на ферзевом фланге, а чёрные — f5–f4–g5 в атаку на короля.',
      en: 'The centre is locked: White will push c5 on the queenside, Black goes ...f5–f4–g5 against the king.',
    },
    moves: 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7',
  },
  {
    id: 'nimzo_indian',
    eco: 'E32',
    category: O,
    side: 'b',
    name: { ru: 'Защита Нимцовича', en: 'Nimzo-Indian Defence' },
    idea: {
      ru: 'Связка Bb4 не даёт белым сыграть e4. Чёрные готовы отдать слона за коня ради контроля над светлыми полями.',
      en: 'The Bb4 pin stops White from playing e4. Black is happy to give bishop for knight to control the light squares.',
    },
    finale: {
      ru: 'Пешка d5 бьёт по центру, слон b7 контролирует светлые поля. Чёрные отдали слона, но развиты и уравняли.',
      en: '...d5 hits the centre and the b7 bishop controls the light squares. Black gave up the bishop but has equalised.',
    },
    moves: 'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 b6 Bg5 Bb7 f3 h6 Bh4 d5',
  },
  {
    id: 'queens_indian',
    eco: 'E15',
    category: O,
    side: 'b',
    name: { ru: 'Новоиндийская защита', en: "Queen's Indian Defence" },
    idea: {
      ru: 'Фианкетто b6 и слон a6 атакуют c4. Шах Bb4+ выманивает слона на d2, где он мешает белым.',
      en: 'The ...b6 fianchetto and ...Ba6 attack c4. The ...Bb4+ check lures White’s bishop to d2 where it gets in the way.',
    },
    finale: {
      ru: 'Nfd7 вызывает на размен сильного коня e5. Чёрные отбили давление и стоят прочно.',
      en: '...Nfd7 challenges the strong e5 knight. Black has neutralised the pressure and is solid.',
    },
    moves: 'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 c6 Bc3 d5 Ne5 Nfd7',
  },
  {
    id: 'grunfeld',
    eco: 'D85',
    category: O,
    side: 'b',
    name: { ru: 'Защита Грюнфельда', en: 'Grünfeld Defence' },
    idea: {
      ru: 'Чёрные отдают центр и затем атакуют его: слон g7, пешка c5 и конь c6 давят на d4.',
      en: 'Black lets White build a big centre and then attacks it: the g7 bishop, ...c5 and ...Nc6 all hit d4.',
    },
    finale: {
      ru: 'Центр белых под огнём: cxd4 вскрывает линию c, а слон g7 и ферзь a5 давят на ферзевый фланг.',
      en: 'White’s centre is under fire: ...cxd4 opens the c-file while the g7 bishop and a5 queen press the queenside.',
    },
    moves: 'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Be3 Qa5 Qd2 Nc6 Rc1 cxd4',
  },
  {
    id: 'slav_defence',
    eco: 'D17',
    category: O,
    side: 'b',
    name: { ru: 'Славянская защита', en: 'Slav Defence' },
    idea: {
      ru: 'Пешка c6 держит d5, а слон c8 выходит на f5 до e6. Чёрные берут c4 и меняют структуру на свою пользу.',
      en: '...c6 holds d5 and the c8 bishop comes out to f5 before ...e6. Black takes on c4 and gets a comfortable structure.',
    },
    finale: {
      ru: 'Все фигуры развиты, король в безопасности. Слоны f5 и b4 стоят вне пешечной цепи — идеал Славянской.',
      en: 'Every piece is out and the king is safe. The f5 and b4 bishops sit outside the pawn chain — the Slav ideal.',
    },
    moves: 'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O Nbd7 Qe2 O-O',
  },
  {
    id: 'dutch_leningrad',
    eco: 'A87',
    category: O,
    side: 'b',
    name: { ru: 'Голландская защита: Ленинградский вариант', en: 'Dutch Defence: Leningrad' },
    idea: {
      ru: 'Пешка f5 борется за e4, слон g7 — за большую диагональ. Ферзь e8 готовит e5 и атаку на королевском фланге.',
      en: 'The f5 pawn fights for e4 and the g7 bishop for the long diagonal. ...Qe8 prepares ...e5 and a kingside attack.',
    },
    finale: {
      ru: 'Центр закрыт ходом d5, a5 закрепляет поле c5. Чёрные готовят e5 и атаку на королевском фланге.',
      en: 'White closed the centre with d5; ...a5 fixes the c5 square. Black prepares ...e5 and a kingside attack.',
    },
    moves: 'd4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 Qe8 d5 a5',
  },
];
