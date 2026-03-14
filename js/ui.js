/**
 * ui.js - INTERFAZ DE USUARIO (Clean Code)
 * 
 * Este módulo SOLO se encarga de leer y manipular el DOM.
 * No guarda estado del juego ni decide quién gana. Recibe instrucciones
 * del controlador principal (main.js) e interactúa con el HTML y CSS.
 */

export class UI {
    constructor() {
        // Elementos del DOM
        this.boardCells = document.querySelectorAll('.cell');
        this.turnIndicator = document.getElementById('turnIndicator');
        this.currentPlayerSpan = document.querySelector('.current-player');
        
        this.overlay = document.getElementById('overlay');
        this.resultModal = document.getElementById('resultModal');
        this.resultMessage = document.getElementById('resultMessage');
        
        this.restartBtn = document.getElementById('restartBtn');
        this.playAgainBtn = document.getElementById('playAgainBtn');
    }

    /**
     * Dibuja el estado actual del juego en el tablero HTML.
     * @param {Array} board - Array de 9 elementos con 'X', 'O' o null
     */
    renderBoard(board) {
        this.boardCells.forEach((cell, index) => {
            const value = board[index];
            cell.textContent = value;
            
            // Limpiamos clases previas
            cell.classList.remove('x', 'o', 'win-cell');
            
            // Si hay un valor, agregamos la clase correspondiente para el CSS (colores/efectos)
            if (value) {
                cell.classList.add(value.toLowerCase());
            }
        });
    }

    /**
     * Actualiza el indicador visual de quién es el turno.
     * @param {string} player - 'X' u 'O'
     */
    updateTurnIndicator(player) {
        // Cambiamos el texto
        this.currentPlayerSpan.textContent = player;
        
        // Cambiamos la clase para dar el color correcto desde el CSS
        this.currentPlayerSpan.className = 'current-player';
        this.currentPlayerSpan.classList.add(player.toLowerCase());
    }

    /**
     * Resalta las celdas ganadoras en el HTML.
     * @param {Array} winningCombo - Array de índices (ej: [0, 1, 2])
     */
    highlightWinningCombo(winningCombo) {
        if (!winningCombo) return;
        winningCombo.forEach(index => {
            this.boardCells[index].classList.add('win-cell');
        });
    }

    /**
     * Muestra el modal de resultado al final de la partida.
     * @param {string|null} winner - 'X', 'O' o null (empate)
     */
    showResultModal(winner) {
        if (winner) {
            this.resultMessage.textContent = `¡Jugador ${winner} gana! 🎉`;
            
            // Le damos el color del ganador al texto usando una clase temporal o estilo inline
            this.resultMessage.style.color = winner === 'X' ? 'var(--player-x-color)' : 'var(--player-o-color)';
        } else {
            this.resultMessage.textContent = "¡Es un Empate! 🤝";
            this.resultMessage.style.color = "var(--text-primary)";
        }
        
        this.overlay.classList.remove('hidden');
        this.resultModal.classList.remove('hidden');
    }

    /**
     * Oculta el modal de resultado para volver a jugar.
     */
    hideResultModal() {
        this.overlay.classList.add('hidden');
        this.resultModal.classList.add('hidden');
    }
}
