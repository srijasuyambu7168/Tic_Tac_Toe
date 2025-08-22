// GameBoard Class
class GameBoard {
    constructor() {
        this.board = Array(9).fill(null); // this creates 3X3 matrix 
    }

    // If the cell will be emply it will put the mark
    placeMark(index, mark) {
        if (this.board[index] === null) {
            this.board[index] = mark;
            return true;
        }
        return false; 
    }

    // This check if the full board is full , to check for draw
    isFull() {
        return this.board.every(cell => cell !== null);
    }

    // Reset board
    reset() {
        this.board.fill(null);
    }

    // Display board in console
    printBoard() {
        console.log(`
        ${this.board[0] || ' '} | ${this.board[1] || ' '} | ${this.board[2] || ' '}
        ---------
        ${this.board[3] || ' '} | ${this.board[4] || ' '} | ${this.board[5] || ' '}
        ---------
        ${this.board[6] || ' '} | ${this.board[7] || ' '} | ${this.board[8] || ' '}
        `);
    }
}

// 2. GameLogic Class
class GameLogic {
    static checkWinner(board, mark) {
        const winPatterns = [
            [0,1,2], [3,4,5], [6,7,8], // rows
            [0,3,6], [1,4,7], [2,5,8], // columns
            [0,4,8], [2,4,6]           // diagonals
        ];

        return winPatterns.some(pattern =>
            pattern.every(index => board[index] === mark)
        );
    }
}

// Player Class
class Player {
    constructor(name, mark) {
        this.name = name;
        this.mark = mark;
    }
}


//Facade Class 
class TicTacToeGame {
    constructor(player1Name = "Player 1", player2Name = "Player 2") {
        this.board = new GameBoard();
        this.player1 = new Player(player1Name, "X");
        this.player2 = new Player(player2Name, "O");
        this.currentPlayer = this.player1;
        this.gameOver = false;

        console.log("New Game Started!");
        this.board.printBoard();
    }


    makeMove(index) {
        if (this.gameOver) {
            console.log(" Game over! Reset to play again.");
            return;
        }

        if (this.board.placeMark(index, this.currentPlayer.mark)) {
            this.board.printBoard();


            if (GameLogic.checkWinner(this.board.board, this.currentPlayer.mark)) {
                console.log(` ${this.currentPlayer.name} (${this.currentPlayer.mark}) wins!`);
                this.gameOver = true;
                return;
            }

            // Check draw
            if (this.board.isFull()) {
                console.log(" It's a draw!");
                this.gameOver = true;
                return;
            }

            // Switch turn
            this.currentPlayer = 
                (this.currentPlayer === this.player1) ? this.player2 : this.player1;
            console.log(`${this.currentPlayer.name}'s turn (${this.currentPlayer.mark})`);
        } else {
            console.log(" Cell already taken, choose another!");
        }
    }


    resetGame() {
        this.board.reset();
        this.currentPlayer = this.player1;
        this.gameOver = false;
        console.log("Game reset!");
        this.board.printBoard();
    }
}

const game = new TicTacToeGame("Srija", "Shreya");

game.makeMove(0);
game.makeMove(4); 
game.makeMove(1); 
game.makeMove(5); 
game.makeMove(2); 
game.makeMove(8); 
game.resetGame(); 
game.makeMove(0); 
