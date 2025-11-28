interface Game {
    id: string;
    whitePlayer: string;
    blackPlayer: string;
    move: string[];
}

export const games: Game[] = [];

export class GameManager {
    private static instance: GameManager;
    private games: Game[];
    private constructor(){
        this.games = [];
    }

    public static getInstance(): GameManager {
        if (!GameManager.instance){
            GameManager.instance = new GameManager();
        }
        return GameManager.instance;
    }

    public addMove(gameId: string, move: string){
        console.log(`Adding move: ${move}, to game: ${gameId}`);
        const game = this.games.find(game => game.id === gameId);
        game?.move.push(move);
    }

    public addGame(gameId: string){
        const game = {
            id: gameId,
            whitePlayer: "Alice",
            blackPlayer: "Denzel",
            move: []
        }

        this.games.push(game);
    }

    public log(){
        console.log("Games stored: ", this.games);
    }
}

export const gameManager = GameManager.getInstance();