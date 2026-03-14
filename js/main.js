/**
 * main.js - CONTROLADOR (Clean Code)
 * 
 * Este es el punto de entrada de la aplicación.
 * Actúa como intermediario conectando la lógica de negocio (game.js)
 * con la vista y el DOM (ui.js).
 */

import { Game } from './game.js';
import { UI } from './ui.js';

class GameController {
    constructor() {
        this.game = new Game();
        this.ui = new UI();
        
        // Inicializar el juego y enlazar (bindear) los eventos de click
        this.init();
    }

    init() {
        this.bindEvents();
        // Aseguramos que la interfaz inicial muestre lo correcto
        this.updateView();
    }

    /**
     * Conecta los elementos HTMl (botones, celdas) con acciones del Controlador.
     */
    bindEvents() {
        // Clics en el tablero
        this.ui.boardCells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });

        // Botones de reinicio
        this.ui.restartBtn.addEventListener('click', () => this.restartGame());
        this.ui.playAgainBtn.addEventListener('click', () => this.restartGame());
    }

    /**
     * Se ejecuta cuando el usuario hace click en una celda.
     * @param {Event} e - Evento de clic
     */
    handleCellClick(e) {
        // Leemos el índice de la celda desde el atributo data-index del HTML
        const index = parseInt(e.target.dataset.index);

        // Intentamos hacer el movimiento en la lógica de negocio
        const moveSuccessful = this.game.makeMove(index);

        // Si el movimiento fue válido (la celda estaba vacía y el juego no había terminado)
        if (moveSuccessful) {
            this.updateView();
            this.checkGameEnd();
        }
    }

    /**
     * Sincroniza la Vista (UI) leyendo el Modelo (Game)
     */
    updateView() {
        const state = this.game.getState();
        
        // Actualizamos las celdas visuales
        this.ui.renderBoard(state.board);
        
        // Si el juego no terminó, mostramos de quién es el turno
        if (!state.isGameOver) {
            this.ui.updateTurnIndicator(state.currentPlayer);
        }
    }

    /**
     * Verifica si el juego ha terminado (victoria o empate) y toma acción visual.
     */
    checkGameEnd() {
        const state = this.game.getState();

        if (state.isGameOver) {
            if (state.winner) {
                this.ui.highlightWinningCombo(state.winningCombo);
            }
            
            // Retrasamos el modal unos milisegundos para que el usuario pueda ver
            // la última ficha colocada en el tablero y la línea ganadora.
            setTimeout(() => {
                this.ui.showResultModal(state.winner);
            }, 500);
        }
    }

    /**
     * Reinicia por completo el juego en memoria y limpia la vista.
     */
    restartGame() {
        this.game.reset();
        this.ui.hideResultModal();
        this.updateView(); // Vuelve a dibujar el tablero vacío e inicializar el turno en 'X'
    }
}

// Iniciar la aplicación una vez que todo el HTML se haya cargado
document.addEventListener('DOMContentLoaded', () => {
    new GameController();
});
