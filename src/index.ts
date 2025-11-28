import { startLogger } from "./logger";
import { gameManager } from "./store";

startLogger();

setInterval(()=>{
    // gameManager.addGame(Math.random().toString());
    gameManager.addGame(Math.random().toString());
}, 5000);

//websocket server