/** Пауза перед ответным ходом «соперника», мс — чтобы ход было видно */
export const OPPONENT_MOVE_DELAY_MS = 550;

/** Пауза после последнего хода линии перед экраном итогов, мс */
export const FINISH_DELAY_MS = 1500;

/** Сколько держится красная подсветка неверного хода, мс */
export const WRONG_FLASH_MS = 650;

/** После скольких ошибок на одном ходе подсказка (весь ход) показывается сама */
export const AUTO_HINT_AFTER = 2;

/** Ключ прогресса в storageService (party_app_progress_<id>) */
export const PROGRESS_STORAGE_ID = 'chess_openings';
