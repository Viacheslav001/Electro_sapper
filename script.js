const gridContainer = document.getElementById('gridContainer');
const remainsCount = document.getElementById('remainsCount');
const scoreCount = document.getElementById('scoreCount');
const gameModal = document.getElementById('gameModal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const restartBtn = document.getElementById('restartBtn');
const modalBtn = document.getElementById('modalBtn');

const TOTAL_CELLS = 55;
const MINES_COUNT = 5;

let brokenLanterns = {}; 
let isGameOver = false;
let score = 0;
let correctlyFixedCount = 0;

const lanternTypes = [
    { icon: '⚡', cssClass: 'broken-spark', message: 'Коротке замикання та іскри!' },
    { icon: '💨', cssClass: 'broken-smoke', message: 'Ліхтар задимівся і згас!' },
    { icon: '🔥', cssClass: 'broken-fire',  message: 'Спалахнуло полум’я!' }
];

document.addEventListener('contextmenu', function(event) {
    event.preventDefault();
});

function initGame() {
    gridContainer.innerHTML = '';
    brokenLanterns = {};
    isGameOver = false;
    correctlyFixedCount = 0;
    remainsCount.textContent = MINES_COUNT;
    gameModal.classList.remove('show');

    while (Object.keys(brokenLanterns).length < MINES_COUNT) {
        let randomIndex = Math.floor(Math.random() * TOTAL_CELLS);
        if (!brokenLanterns[randomIndex]) {
            let randomType = lanternTypes[Math.floor(Math.random() * lanternTypes.length)];
            brokenLanterns[randomIndex] = randomType;
        }
    }

    for (let i = 0; i < TOTAL_CELLS; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.textContent = '💡';

        cell.addEventListener('click', function() {
            handleLeftClick(cell, i);
        });

        cell.addEventListener('contextmenu', function(event) {
            event.preventDefault();
            handleRightClick(cell, i);
        });

        gridContainer.appendChild(cell);
    }
}

function handleLeftClick(cell, index) {
    if (isGameOver) return;
    if (cell.classList.contains('open')) return;
    if (cell.classList.contains('fixed')) return;

    if (brokenLanterns[index]) {
        isGameOver = true;
        let lanternInfo = brokenLanterns[index];
        
        cell.classList.add(lanternInfo.cssClass);
        cell.textContent = lanternInfo.icon;
        
        showModal('Бум!', 'Тебе вдарило током! ' + lanternInfo.message);
    } else {
        cell.classList.add('open');
        cell.textContent = '✓';
    }
}

function handleRightClick(cell, index) {
    if (isGameOver) return;
    if (cell.classList.contains('open')) return;

    let currentRemains = parseInt(remainsCount.textContent);

    if (cell.classList.contains('fixed')) {
        cell.classList.remove('fixed');
        cell.textContent = '💡';
        
        remainsCount.textContent = currentRemains + 1;

        if (brokenLanterns[index]) {
            correctlyFixedCount = correctlyFixedCount - 1;
        }
    } else {
        if (currentRemains <= 0) return;

        cell.classList.add('fixed');
        cell.textContent = '🔧';
        
        remainsCount.textContent = currentRemains - 1;

        if (brokenLanterns[index]) {
            correctlyFixedCount = correctlyFixedCount + 1;
        }

        if (correctlyFixedCount === MINES_COUNT) {
            isGameOver = true;
            score = score + 1;
            scoreCount.textContent = score;
            showModal('Перемога!', 'Всі несправні ліхтарі успішно ізольовано та відремонтовано!');
        }
    }
}

function showModal(title, text) {
    modalTitle.textContent = title;
    modalText.textContent = text;
    gameModal.classList.add('show');
}

restartBtn.addEventListener('click', initGame);
modalBtn.addEventListener('click', initGame);

initGame();