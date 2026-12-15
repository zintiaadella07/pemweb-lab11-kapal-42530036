// 1. Seleksi Simpul DOM Utama menggunakan ES6 const
const GRID_SIZE = 8;
const TOTAL_HP = 11;
const boardPlayerEl = document.querySelector('#board-player');
const boardBotEl = document.querySelector('#board-bot');
const playerHpEl = document.querySelector('#player-hp');
const botHpEl = document.querySelector('#bot-hp');
const turnStatusEl = document.querySelector('#turn-indicator');
const battleLogEl = document.querySelector('#battle-log');
const resultModalEl = document.querySelector('#result-modal');
const shotCountEl = document.querySelector('#shot-count');
const accuracyEl = document.querySelector('#accuracy');

// Konfigurasi Armada Kapal (Array of Objects ES6+)
const FLEET_CONFIG = [
    { name: 'Kapal Induk', size: 4 },
    { name: 'Kapal Penjelajah', size: 3 },
    { name: 'Kapal Perusak', size: 2 },
    { name: 'Kapal Selam', size: 2 }
];

// Fungsi Pembangkit Matriks Grid DOM Dinamis
const renderOceanGrid = (containerEl, owner) => {
    const fragment = document.createDocumentFragment();

    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = row;
            cell.dataset.col = col;
            cell.dataset.owner = owner;
            fragment.appendChild(cell);
        }
    }

    containerEl.replaceChildren(fragment);
};

// 4. State dan Matriks Permainan
let state = {};
let botTimer;

const createEmptyMatrix = () =>
    Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(null));

// 5. Fungsi Penempatan Kapal Secara Acak
const placeShipsRandomly = (matrix, boardEl, revealShips) => {
    FLEET_CONFIG.forEach(({ name, size }) => {
        let placed = false;

        while (!placed) {
            const isHorizontal = Math.random() < 0.5;
            const startRow = Math.floor(Math.random() * GRID_SIZE);
            const startCol = Math.floor(Math.random() * GRID_SIZE);
            const coords = [];

            for (let i = 0; i < size; i++) {
                const r = isHorizontal ? startRow : startRow + i;
                const c = isHorizontal ? startCol + i : startCol;

                if (r < GRID_SIZE && c < GRID_SIZE && matrix[r][c] === null) {
                    coords.push({ r, c });
                }
            }

            if (coords.length === size) {
                coords.forEach(({ r, c }) => {
                    matrix[r][c] = { shipName: name, hit: false };

                    if (revealShips) {
                        const targetCell = boardEl.querySelector(
                            `[data-row="${r}"][data-col="${c}"]`
                        );
                        const shipImg = document.createElement('img');
                        shipImg.src = 'assets/images/ship-player.png';
                        shipImg.alt = name;
                        targetCell.appendChild(shipImg);
                    }
                });
                placed = true;
            }
        }
    });
};

// 6. Fungsi Log Pertempuran
const addBattleLog = (message) => {
    const li = document.createElement('li');
    const time = new Date().toLocaleTimeString('id-ID');
    li.textContent = `[${time}] ${message}`;
    battleLogEl.prepend(li);
};

// 7. Memperbarui Skor + Lab Challenge: statistik akurasi
const updateScoreboard = () => {
    playerHpEl.textContent = state.playerHp;
    botHpEl.textContent = state.botHp;

    const totalShots = state.botShots.flat().filter(Boolean).length;
    const totalHits = TOTAL_HP - state.botHp;
    const accuracy = totalShots ? Math.round((totalHits / totalShots) * 100) : 0;

    shotCountEl.textContent = totalShots;
    accuracyEl.textContent = `${accuracy}%`;
};

// 8. Dialog Hasil Pertandingan
const showGameOverModal = (isPlayerWin) => {
    state.isGameOver = true;

    const titleEl = document.querySelector('#modal-title');
    const msgEl = document.querySelector('#modal-message');

    titleEl.textContent = isPlayerWin
        ? 'KEMENANGAN ARMADA!'
        : 'ARMADA ANDA TENGGELAM!';

    msgEl.textContent = isPlayerWin
        ? 'Selamat Komandan! Seluruh kapal Bot AI berhasil dihancurkan.'
        : 'Bot AI berhasil menenggelamkan seluruh kapal Anda. Coba strategi lain!';

    resultModalEl.classList.remove('hidden');
};

// 9. Efek Serangan
const renderAttackEffect = (cellEl, isHit) => {
    const effectImg = document.createElement('img');
    effectImg.src = isHit
        ? 'assets/images/explosion.png'
        : 'assets/images/splash.png';
    effectImg.alt = isHit ? 'Ledakan' : 'Meleset';

    cellEl.classList.add(isHit ? 'cell-hit' : 'cell-miss');
    cellEl.replaceChildren(effectImg);
};

// 10. Giliran Serangan Bot AI
const executeBotTurn = () => {
    if (state.isGameOver) return;

    const availableTargets = [];
    for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
            if (!state.playerShots[r][c]) {
                availableTargets.push({ r, c });
            }
        }
    }

    const pick = availableTargets[
        Math.floor(Math.random() * availableTargets.length)
    ];
    state.playerShots[pick.r][pick.c] = true;

    const targetCell = boardPlayerEl.querySelector(
        `[data-row="${pick.r}"][data-col="${pick.c}"]`
    );
    const shipData = state.playerMatrix[pick.r][pick.c];

    if (shipData) {
        state.playerHp--;
        renderAttackEffect(targetCell, true);
        addBattleLog(
            `BOT MENEMBAK (${pick.r + 1}, ${pick.c + 1}) -> HIT! ${shipData.shipName} terkena!`
        );
    } else {
        renderAttackEffect(targetCell, false);
        addBattleLog(
            `BOT MENEMBAK (${pick.r + 1}, ${pick.c + 1}) -> Meleset ke laut.`
        );
    }

    updateScoreboard();

    if (state.playerHp <= 0) {
        showGameOverModal(false);
    } else {
        state.isPlayerTurn = true;
        turnStatusEl.textContent = 'Giliran Anda: Klik Radar Musuh!';
    }
};

// 11. EVENT DELEGATION: 1 listener untuk 64 petak
boardBotEl.addEventListener('click', (event) => {
    if (!state.isPlayerTurn || state.isGameOver) return;

    const cell = event.target.closest('.cell');
    if (!cell) return;

    const r = Number(cell.dataset.row);
    const c = Number(cell.dataset.col);

    if (state.botShots[r][c]) return;

    state.botShots[r][c] = true;
    state.isPlayerTurn = false;

    const targetShip = state.botMatrix[r][c];

    if (targetShip) {
        state.botHp--;
        renderAttackEffect(cell, true);
        addBattleLog(`ANDA MENEMBAK (${r + 1}, ${c + 1}) -> HIT! Mengenai kapal musuh!`);
    } else {
        renderAttackEffect(cell, false);
        addBattleLog(`ANDA MENEMBAK (${r + 1}, ${c + 1}) -> Meleset.`);
    }

    updateScoreboard();

    if (state.botHp <= 0) {
        showGameOverModal(true);
        return;
    }

    turnStatusEl.textContent = 'Bot AI sedang membidik koordinat...';
    botTimer = setTimeout(executeBotTurn, 700);
});

// 12. Inisialisasi Game
const initGame = () => {
    clearTimeout(botTimer);

    state = {
        playerMatrix: createEmptyMatrix(),
        botMatrix: createEmptyMatrix(),
        playerShots: createEmptyMatrix(),
        botShots: createEmptyMatrix(),
        playerHp: TOTAL_HP,
        botHp: TOTAL_HP,
        isPlayerTurn: true,
        isGameOver: false
    };

    resultModalEl.classList.add('hidden');
    battleLogEl.replaceChildren();
    turnStatusEl.textContent = 'Giliran Anda: Klik Radar Musuh!';

    renderOceanGrid(boardPlayerEl, 'player');
    renderOceanGrid(boardBotEl, 'bot');
    placeShipsRandomly(state.playerMatrix, boardPlayerEl, true);
    placeShipsRandomly(state.botMatrix, boardBotEl, false);

    updateScoreboard();
    addBattleLog('Pertempuran dimulai! Bidik koordinat pada Radar Musuh.');
};

document.querySelector('#btn-reset').addEventListener('click', initGame);
document.querySelector('#btn-play-again').addEventListener('click', initGame);

initGame();