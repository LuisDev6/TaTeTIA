/**
 * game.js - LÓGICA DE NEGOCIO (Clean Code)
 * 
 * Este módulo NO sabe nada sobre el navegador, el DOM, HTML o CSS.
 * Solo maneja el estado del juego: el tablero, de quién es el turno
 * y las reglas para ganar o empatar.
 */

export class Game {
    constructor() {
        // Tablero de 9 posiciones (0-8)
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.isGameOver = false;
        this.winner = null;
        this.winningCombo = null;
        
        // Todas las combinaciones posibles para ganar
        this.WINNING_COMBINATIONS = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Filas
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columnas
            [0, 4, 8], [2, 4, 6]             // Diagonales
        ];
    }

    /**
     * Intenta realizar un movimiento en el índice dado.
     * @param {number} index - Índice (0-8)
     * @returns {boolean} - true si el movimiento fue exitoso, false si fue inválido.
     */
    makeMove(index) {
        if (this.isGameOver || this.board[index] !== null) {
            return false;
        }

        this.board[index] = this.currentPlayer;
        
        if (this.checkWinner()) {
            this.isGameOver = true;
            this.winner = this.currentPlayer;
        } else if (this.checkDraw()) {
            this.isGameOver = true;
            // winner sigue siendo null
        } else {
            // Cambiar turno
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        }

        return true;
    }

    checkWinner() {
        for (let combo of this.WINNING_COMBINATIONS) {
            const [a, b, c] = combo;
            if (
                this.board[a] &&
                this.board[a] === this.board[b] &&
                this.board[a] === this.board[c]
            ) {
                this.winningCombo = combo;
                return true;
            }
        }
        return false;
    }

    checkDraw() {
        // Si no hay nulls en el tablero, es empate
        return !this.board.includes(null);
    }

    reset() {
        this.board = Array(9).fill(null);
        this.currentPlayer = 'X';
        this.isGameOver = false;
        this.winner = null;
        this.winningCombo = null;
    }

    getState() {
        return {
            board: this.board,
            currentPlayer: this.currentPlayer,
            isGameOver: this.isGameOver,
            winner: this.winner,
            winningCombo: this.winningCombo
        };
    }
}
