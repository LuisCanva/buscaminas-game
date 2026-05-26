// Motor del Juego Buscaminas

class MinesweeperGame {
    constructor() {
        this.difficulties = {
            easy: { rows: 8, cols: 8, mines: 10 },
            medium: { rows: 12, cols: 12, mines: 30 },
            hard: { rows: 16, cols: 16, mines: 99 }
        };

        this.currentDifficulty = null;
        this.board = [];
        this.revealed = [];
        this.flagged = [];
        this.gameOver = false;
        this.won = false;
        this.startTime = null;
        this.timerInterval = null;
        this.initialMines = 0;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateStats();
    }

    setupEventListeners() {
        // Botones de dificultad
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.addEventListener('click', () => this.selectDifficulty(btn.dataset.difficulty));
        });

        // Botones del juego
        document.getElementById('resetGameBtn').addEventListener('click', () => this.resetGame());
        document.getElementById('backToDifficultyBtn').addEventListener('click', () => this.backToDifficulty());

        // Botones del modal
        document.getElementById('playAgainBtn').addEventListener('click', () => this.resetGame());
        document.getElementById('changeDifficultyBtn').addEventListener('click', () => this.backToDifficulty());

        // Botón de logout
        document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
    }

    selectDifficulty(difficulty) {
        this.currentDifficulty = difficulty;
        
        // Actualizar UI
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-difficulty="${difficulty}"]`).classList.add('active');

        // Iniciar juego
        setTimeout(() => this.startGame(), 300);
    }

    startGame() {
        const config = this.difficulties[this.currentDifficulty];
        
        // Ocultar selector de dificultad
        document.getElementById('difficultySelector').style.display = 'none';
        document.getElementById('gameArea').style.display = 'block';

        // Inicializar tablero
        this.rows = config.rows;
        this.cols = config.cols;
        this.initialMines = config.mines;
        this.remainingMines = config.mines;

        this.board = [];
        this.revealed = [];
        this.flagged = [];
        this.gameOver = false;
        this.won = false;

        // Crear tablero vacío
        for (let i = 0; i < this.rows; i++) {
            this.board[i] = [];
            this.revealed[i] = [];
            this.flagged[i] = [];
            for (let j = 0; j < this.cols; j++) {
                this.board[i][j] = 0; // 0 = sin mina
                this.revealed[i][j] = false;
                this.flagged[i][j] = false;
            }
        }

        // Colocar minas
        this.placeMines();

        // Calcular números
        this.calculateNumbers();

        // Renderizar tablero
        this.renderBoard();

        // Iniciar cronómetro
        this.startTimer();

        // Actualizar UI
        this.updateMinesDisplay();
    }

    placeMines() {
        let placed = 0;
        while (placed < this.initialMines) {
            const row = Math.floor(Math.random() * this.rows);
            const col = Math.floor(Math.random() * this.cols);

            if (this.board[row][col] !== 'M') {
                this.board[row][col] = 'M';
                placed++;
            }
        }
    }

    calculateNumbers() {
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                if (this.board[i][j] !== 'M') {
                    let count = 0;
                    for (let di = -1; di <= 1; di++) {
                        for (let dj = -1; dj <= 1; dj++) {
                            const ni = i + di;
                            const nj = j + dj;
                            if (ni >= 0 && ni < this.rows && nj >= 0 && nj < this.cols) {
                                if (this.board[ni][nj] === 'M') count++;
                            }
                        }
                    }
                    this.board[i][j] = count;
                }
            }
        }
    }

    renderBoard() {
        const gameBoard = document.getElementById('gameBoard');
        gameBoard.innerHTML = '';
        gameBoard.style.gridTemplateColumns = `repeat(${this.cols}, 1fr)`;

        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                cell.dataset.row = i;
                cell.dataset.col = j;

                // Eventos
                cell.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.revealCell(i, j);
                });

                cell.addEventListener('contextmenu', (e) => {
                    e.preventDefault();
                    this.flagCell(i, j);
                });

                gameBoard.appendChild(cell);
            }
        }

        this.updateBoardDisplay();
    }

    updateBoardDisplay() {
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                const cell = document.querySelector(`[data-row="${i}"][data-col="${j}"]`);
                
                cell.textContent = '';
                cell.className = 'cell';

                if (this.flagged[i][j]) {
                    cell.classList.add('flagged');
                    cell.textContent = '🚩';
                } else if (this.revealed[i][j]) {
                    cell.classList.add('revealed');
                    const value = this.board[i][j];
                    
                    if (value === 'M') {
                        cell.classList.add('mine');
                        cell.textContent = '💣';
                    } else if (value === 0) {
                        cell.classList.add('empty');
                    } else {
                        cell.classList.add(`number-${value}`);
                        cell.textContent = value;
                    }

                    // Estado final
                    if (this.gameOver && this.board[i][j] === 'M') {
                        cell.classList.add('game-over');
                    }
                    if (this.won) {
                        cell.classList.add('win');
                    }
                }
            }
        }
    }

    revealCell(row, col) {
        if (this.gameOver || this.won || this.revealed[row][col] || this.flagged[row][col]) {
            return;
        }

        // Verificar si es una mina
        if (this.board[row][col] === 'M') {
            this.endGame(false);
            return;
        }

        // Revelar celdas
        this.floodFill(row, col);
        this.updateBoardDisplay();

        // Verificar si ganó
        this.checkWin();
    }

    floodFill(row, col) {
        if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) {
            return;
        }
        if (this.revealed[row][col] || this.flagged[row][col]) {
            return;
        }

        this.revealed[row][col] = true;

        // Si es 0, revelar adyacentes
        if (this.board[row][col] === 0) {
            for (let di = -1; di <= 1; di++) {
                for (let dj = -1; dj <= 1; dj++) {
                    this.floodFill(row + di, col + dj);
                }
            }
        }
    }

    flagCell(row, col) {
        if (this.gameOver || this.won || this.revealed[row][col]) {
            return;
        }

        this.flagged[row][col] = !this.flagged[row][col];

        // Actualizar contador de minas
        this.remainingMines = this.initialMines - 
            this.flagged.flat().filter(f => f).length;

        this.updateBoardDisplay();
        this.updateMinesDisplay();
    }

    checkWin() {
        let revealedCount = 0;
        for (let i = 0; i < this.rows; i++) {
            for (let j = 0; j < this.cols; j++) {
                if (this.revealed[i][j]) revealedCount++;
            }
        }

        const totalCells = this.rows * this.cols;
        const nonMineCells = totalCells - this.initialMines;

        if (revealedCount === nonMineCells) {
            this.endGame(true);
        }
    }

    endGame(won) {
        this.gameOver = true;
        this.won = won;

        // Detener cronómetro
        clearInterval(this.timerInterval);

        // Revelar todas las minas
        if (!won) {
            for (let i = 0; i < this.rows; i++) {
                for (let j = 0; j < this.cols; j++) {
                    if (this.board[i][j] === 'M') {
                        this.revealed[i][j] = true;
                    }
                }
            }
        }

        this.updateBoardDisplay();

        // Registrar tiempo
        const elapsedTime = this.getElapsedTime();

        // Actualizar estadísticas
        if (won) {
            this.updateGameStats(true, elapsedTime);
        } else {
            this.updateGameStats(false, null);
        }

        // Mostrar modal
        setTimeout(() => this.showResultModal(won, elapsedTime), 500);
    }

    updateGameStats(won, time) {
        const stats = auth.getCurrentUserStats();
        
        stats.totalGames++;
        
        if (won) {
            stats.wins++;
            stats.streak++;
            
            if (!stats.bestTime || time < stats.bestTime) {
                stats.bestTime = time;
            }
        } else {
            stats.streak = 0;
        }

        auth.updateUserStats(stats);
        this.updateStats();
    }

    showResultModal(won, time) {
        const modal = document.getElementById('resultModal');
        const resultHeader = document.getElementById('resultHeader');
        const resultStats = document.getElementById('resultStats');

        const difficulty = this.currentDifficulty.charAt(0).toUpperCase() + 
                         this.currentDifficulty.slice(1);

        if (won) {
            resultHeader.innerHTML = `
                <div>🎉</div>
                <h2>¡GANASTE!</h2>
                <p>Excelente desempeño</p>
            `;
            
            const minutes = Math.floor(time / 60);
            const seconds = time % 60;
            const timeString = `${minutes}:${seconds.toString().padStart(2, '0')}`;

            resultStats.innerHTML = `
                <p>
                    <span>Dificultad:</span>
                    <strong>${difficulty}</strong>
                </p>
                <p>
                    <span>Tiempo:</span>
                    <strong>${timeString}</strong>
                </p>
                <p>
                    <span>Celdas reveladas:</span>
                    <strong>${this.rows * this.cols - this.initialMines}</strong>
                </p>
            `;
        } else {
            resultHeader.innerHTML = `
                <div>💥</div>
                <h2>¡GAME OVER!</h2>
                <p>Encontraste una mina</p>
            `;

            resultStats.innerHTML = `
                <p>
                    <span>Dificultad:</span>
                    <strong>${difficulty}</strong>
                </p>
                <p>
                    <span>Minas totales:</span>
                    <strong>${this.initialMines}</strong>
                </p>
                <p>
                    <span>Intenta nuevamente</span>
                    <strong>¡Puedes mejorar!</strong>
                </p>
            `;
        }

        modal.classList.add('show');
    }

    getElapsedTime() {
        return Math.floor((Date.now() - this.startTime) / 1000);
    }

    startTimer() {
        this.startTime = Date.now();
        
        this.timerInterval = setInterval(() => {
            if (!this.gameOver && !this.won) {
                const elapsed = this.getElapsedTime();
                const minutes = Math.floor(elapsed / 60);
                const seconds = elapsed % 60;
                document.getElementById('timerDisplay').textContent = 
                    `${minutes}:${seconds.toString().padStart(2, '0')}`;
            }
        }, 1000);
    }

    updateMinesDisplay() {
        document.getElementById('minesRemaining').textContent = 
            Math.max(0, this.remainingMines);
    }

    updateStats() {
        const stats = auth.getCurrentUserStats();
        
        if (stats) {
            document.getElementById('winsCount').textContent = stats.wins;
            document.getElementById('streakCount').textContent = stats.streak;
            
            if (stats.bestTime) {
                const minutes = Math.floor(stats.bestTime / 60);
                const seconds = stats.bestTime % 60;
                document.getElementById('bestTimeCount').textContent = 
                    `${minutes}:${seconds.toString().padStart(2, '0')}`;
            } else {
                document.getElementById('bestTimeCount').textContent = '-';
            }
        }
    }

    resetGame() {
        document.getElementById('resultModal').classList.remove('show');
        this.startGame();
    }

    backToDifficulty() {
        document.getElementById('resultModal').classList.remove('show');
        document.getElementById('gameArea').style.display = 'none';
        document.getElementById('difficultySelector').style.display = 'block';
        
        document.querySelectorAll('.difficulty-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        clearInterval(this.timerInterval);
    }

    logout() {
        // Limpiar juego
        clearInterval(this.timerInterval);
        document.getElementById('gameArea').style.display = 'none';
        document.getElementById('difficultySelector').style.display = 'block';
        document.getElementById('resultModal').classList.remove('show');

        // Logout
        auth.logout();
        auth.redirectToLogin();
    }
}

// Instanciar al cargar
const game = new MinesweeperGame();
