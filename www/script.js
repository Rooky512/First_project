// 游戏状态变量
let gameMode = ''; // 'pvp' 或 'pva'
let currentPlayer = 'o'; // 'o' 先手, 'x' 后手
let board = ['', '', '', '', '', '', '', '', ''];
let player1Name = '玩家1';
let player2Name = '玩家2';
let isGameOver = false;

// DOM元素
const mainMenu = document.getElementById('mainMenu');
const rpsMenu = document.getElementById('rpsMenu');
const gameBoard = document.getElementById('gameBoard');
const gameResult = document.getElementById('gameResult');
const resultMessage = document.querySelector('.result-message');
const cells = document.querySelectorAll('.cell');

// 胜利条件
const winConditions = [
    [0, 1, 2], // 横向
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6], // 纵向
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8], // 斜向
    [2, 4, 6]
];

// 初始化事件监听
function init() {
    // 主菜单按钮
    document.getElementById('playerVsPlayer').addEventListener('click', () => {
        gameMode = 'pvp';
        player1Name = '玩家1';
        player2Name = '玩家2';
        showRPSMenu();
    });

    document.getElementById('playerVsAI').addEventListener('click', () => {
        gameMode = 'pva';
        player1Name = '玩家';
        player2Name = 'AI';
        showRPSMenu();
    });

    // 剪刀石头布按钮
    document.getElementById('rock').addEventListener('click', () => playRPS('rock'));
    document.getElementById('paper').addEventListener('click', () => playRPS('paper'));
    document.getElementById('scissors').addEventListener('click', () => playRPS('scissors'));

    // 结果按钮
    document.getElementById('restartBtn').addEventListener('click', restartGame);
    document.getElementById('quitBtn').addEventListener('click', quitGame);

    // 棋盘格子点击
    cells.forEach(cell => {
        cell.addEventListener('click', () => handleCellClick(cell));
    });
}

// 显示剪刀石头布菜单
function showRPSMenu() {
    mainMenu.classList.add('hidden');
    rpsMenu.classList.remove('hidden');
    document.getElementById('rpsResult').textContent = '';
}

// 剪刀石头布游戏
function playRPS(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const aiChoice = choices[Math.floor(Math.random() * 3)];
    
    let result = '';
    let playerWins = false;
    
    if (playerChoice === aiChoice) {
        result = `平局！双方都选择了${getChoiceText(playerChoice)}，重新选择！`;
    } else if (
        (playerChoice === 'rock' && aiChoice === 'scissors') ||
        (playerChoice === 'paper' && aiChoice === 'rock') ||
        (playerChoice === 'scissors' && aiChoice === 'paper')
    ) {
        result = `你赢了！${getChoiceText(playerChoice)} 击败 ${getChoiceText(aiChoice)}，你先手！`;
        playerWins = true;
        currentPlayer = 'o';
    } else {
        result = `AI赢了！${getChoiceText(aiChoice)} 击败 ${getChoiceText(playerChoice)}，AI先手！`;
        playerWins = false;
        currentPlayer = 'x';
    }
    
    document.getElementById('rpsResult').textContent = result;
    
    if (!result.includes('平局')) {
        setTimeout(() => {
            startGame(playerWins);
        }, 1500);
    }
}

// 获取选择的文本
function getChoiceText(choice) {
    const texts = {
        'rock': '🪨 石头',
        'paper': '📄 布',
        'scissors': '✂️ 剪刀'
    };
    return texts[choice];
}

// 开始游戏
function startGame(playerGoesFirst) {
    rpsMenu.classList.add('hidden');
    gameBoard.classList.remove('hidden');
    
    // 更新玩家名称显示
    document.querySelector('#player1 .player-name').textContent = player1Name;
    document.querySelector('#player2 .player-name').textContent = player2Name;
    
    // 重置棋盘
    resetBoard();
    
    // 更新回合指示
    updateTurnIndicator();
    
    // 如果是人机对战且AI先手
    if (gameMode === 'pva' && !playerGoesFirst) {
        setTimeout(() => aiMove(), 500);
    }
}

// 重置棋盘
function resetBoard() {
    board = ['', '', '', '', '', '', '', '', ''];
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('o', 'x', 'winner');
    });
    isGameOver = false;
}

// 更新回合指示
function updateTurnIndicator() {
    document.getElementById('turn1').textContent = currentPlayer === 'o' ? '当前回合' : '';
    document.getElementById('turn2').textContent = currentPlayer === 'x' ? '当前回合' : '';
    
    document.getElementById('player1').classList.toggle('active', currentPlayer === 'o');
    document.getElementById('player2').classList.toggle('active', currentPlayer === 'x');
}

// 处理格子点击
function handleCellClick(cell) {
    if (isGameOver) return;
    
    const index = parseInt(cell.dataset.index);
    
    if (board[index] !== '') return;
    
    // 如果是人机对战且不是玩家回合，忽略
    if (gameMode === 'pva' && currentPlayer === 'x') return;
    
    makeMove(index);
}

// 下棋
function makeMove(index) {
    board[index] = currentPlayer;
    
    if (currentPlayer === 'o') {
        cells[index].textContent = '○';
        cells[index].classList.add('o');
    } else {
        cells[index].textContent = '×';
        cells[index].classList.add('x');
    }
    
    checkGameResult();
    
    if (!isGameOver) {
        currentPlayer = currentPlayer === 'o' ? 'x' : 'o';
        updateTurnIndicator();
        
        // 如果是人机对战且轮到AI
        if (gameMode === 'pva' && currentPlayer === 'x') {
            setTimeout(() => aiMove(), 500);
        }
    }
}

// AI下棋
function aiMove() {
    if (isGameOver) return;
    
    let bestMove = -1;
    let bestScore = -Infinity;
    
    for (let i = 0; i < board.length; i++) {
        if (board[i] === '') {
            board[i] = 'x';
            let score = minimax(board, 0, false);
            board[i] = '';
            
            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }
    
    if (bestMove !== -1) {
        makeMove(bestMove);
    }
}

// Minimax算法
function minimax(board, depth, isMaximizing) {
    const result = checkWinner();
    
    if (result === 'x') return 10 - depth;
    if (result === 'o') return depth - 10;
    if (isBoardFull()) return 0;
    
    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < board.length; i++) {
            if (board[i] === '') {
                board[i] = 'x';
                let score = minimax(board, depth + 1, false);
                board[i] = '';
                bestScore = Math.max(bestScore, score);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < board.length; i++) {
            if (board[i] === '') {
                board[i] = 'o';
                let score = minimax(board, depth + 1, true);
                board[i] = '';
                bestScore = Math.min(bestScore, score);
            }
        }
        return bestScore;
    }
}

// 检查游戏结果
function checkGameResult() {
    const winner = checkWinner();
    
    if (winner) {
        isGameOver = true;
        highlightWinningCells(winner);
        showResult(winner === 'o' ? player1Name : player2Name + ' 获胜！');
    } else if (isBoardFull()) {
        isGameOver = true;
        showResult('平局！');
    }
}

// 检查获胜者
function checkWinner() {
    for (const condition of winConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}

// 高亮获胜格子
function highlightWinningCells(winner) {
    for (const condition of winConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            cells[a].classList.add('winner');
            cells[b].classList.add('winner');
            cells[c].classList.add('winner');
            break;
        }
    }
}

// 检查棋盘是否已满
function isBoardFull() {
    return board.every(cell => cell !== '');
}

// 显示结果
function showResult(message) {
    resultMessage.textContent = message;
    gameResult.classList.remove('hidden');
    
    // 添加背景遮罩
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);
}

// 重新开始游戏
function restartGame() {
    // 移除遮罩
    const overlay = document.querySelector('.overlay');
    if (overlay) overlay.remove();
    
    gameResult.classList.add('hidden');
    gameBoard.classList.add('hidden');
    
    // 返回模式选择界面
    mainMenu.classList.remove('hidden');
}

// 关闭程序
function quitGame() {
    if (confirm('确定要关闭游戏吗？')) {
        window.close();
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);
