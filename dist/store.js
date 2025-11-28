"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gameManager = exports.GameManager = exports.games = void 0;
exports.games = [];
class GameManager {
    constructor() {
        this.games = [];
    }
    static getInstance() {
        if (!GameManager.instance) {
            GameManager.instance = new GameManager();
        }
        return GameManager.instance;
    }
    addMove(gameId, move) {
        console.log(`Adding move: ${move}, to game: ${gameId}`);
        const game = this.games.find(game => game.id === gameId);
        game === null || game === void 0 ? void 0 : game.move.push(move);
    }
    addGame(gameId) {
        const game = {
            id: gameId,
            whitePlayer: "Alice",
            blackPlayer: "Denzel",
            move: []
        };
        this.games.push(game);
    }
    log() {
        console.log("Games stored: ", this.games);
    }
}
exports.GameManager = GameManager;
exports.gameManager = GameManager.getInstance();
