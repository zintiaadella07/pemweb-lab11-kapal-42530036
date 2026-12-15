// 1. Seleksi Simpul DOM Utama menggunakan ES6 const
const GRID_SIZE = 8;
const boardPlayerEl = document.querySelector('#board-player');
const boardBotEl = document.querySelector('#board-bot');
const playerHpEl = document.querySelector('#player-hp');
const botHpEl = document.querySelector('#bot-hp');
const turnStatusEl = document.querySelector('#turn-indicator');
const battleLogEl = document.querySelector('#battle-log');
const resultModalEl = document.querySelector('#result-modal');

// Konfigurasi Armada Kapal (Array of Objects ES6+)
const FLEET_CONFIG = [
    { name: 'Kapal Induk', size: 4 },
    { name: 'Kapal Penjelajah', size: 3 },
    { name: 'Kapal Perusak', size: 2 },
    { name: 'Kapal Selam', size: 2 }
];

// Fungsi Pembangkit Matriks Grid DOM Dinamis
const renderOceanGrid = (containerEl, owner) => {
    // Gunakan DocumentFragment agar peramban hanya melakukan 1x Layout Reflow
    const fragment = document.createDocumentFragment();

    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');

            // Menyematkan metadata koordinat menggunakan dataset API (data-row, data-col)
            cell.dataset.row = row;
            cell.dataset.col = col;
            cell.dataset.owner = owner;
            fragment.appendChild(cell);
        }
    }

    // Mengganti seluruh isi kontainer dalam satu operasi atomik
    containerEl.replaceChildren(fragment);
};

 // 4. State dan Matriks Permainan
let state = {};

// Membuat matriks kosong 8x8
const createEmptyMatrix = () =>
    Array.from(
        { length: GRID_SIZE },
        () => Array(GRID_SIZE).fill(null)
    );


 // 5. Fungsi Penempatan Kapal Secara Acak
const placeShipsRandomly = (matrix, boardEl, revealShips) => {

    FLEET_CONFIG.forEach(({ name, size }) => {

        let placed = false;

        while (!placed) {

            // Menentukan arah kapal secara acak
            const isHorizontal = Math.random() < 0.5;

            // Menentukan posisi awal kapal
            const startRow = Math.floor(Math.random() * GRID_SIZE);
            const startCol = Math.floor(Math.random() * GRID_SIZE);

            const coords = [];

            // Memeriksa setiap petak kapal
            for (let i = 0; i < size; i++) {

                const r = isHorizontal ? startRow : startRow + i;
                const c = isHorizontal ? startCol + i : startCol;

                if (
                    r < GRID_SIZE &&
                    c < GRID_SIZE &&
                    matrix[r][c] === null
                ) {
                    coords.push({ r, c });
                }
            }

            // Kapal hanya ditempatkan jika semua petak tersedia
            if (coords.length === size) {

                coords.forEach(({ r, c }) => {

                    matrix[r][c] = {
                        shipName: name,
                        hit: false
                    };

                    // Menampilkan kapal pada papan pemain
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
