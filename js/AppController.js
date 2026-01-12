import { STRINGS } from "../lang/messages/en/user.js";
import { GameManager } from "./GameManager.js";

export class AppController {
    constructor(ui) {
        this.ui = ui;
        this.manager;
    }

    start(){
        this.ui.clearInterface();
        this.ui.startInterface();
    }

    handleButtonsCreated(buttons) {
        this.manager = new GameManager(buttons, (outcome) => {
            this.handleGameOver(outcome);
        });
    }

    handleGameOver(outcome){
        if (outcome == STRINGS.GAME_WIN) {
            alert(STRINGS.GAME_WIN_MESSAGE)
        }
        if (outcome == STRINGS.GAME_LOSE) {
            alert(STRINGS.GAME_LOSE_MESSAGE)
            this.ui.revealAll();
        }
        this.ui.addPlayAgain();
    }
}