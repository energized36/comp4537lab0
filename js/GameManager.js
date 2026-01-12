import { STRINGS } from "../lang/messages/en/user.js";

export class GameManager {
    constructor(buttons, onGameOver){
        this.buttons = buttons;
        this.next = 1;
        this.registerButtons();
        this.onGameOver = onGameOver;
    }

    registerButtons() {
        for (let button of this.buttons) {
            button.addEventListener("click", (event) => {
                this.checkButton(event.target.id);
            })
        }
    }

    checkButton(buttonId) {
        buttonId = parseInt(buttonId);

        if (buttonId === this.next) {
            this.next++; 

            if (this.next > this.buttons.length) {
                if (this.onGameOver) {
                    this.onGameOver(STRINGS.GAME_WIN);
                }
            }
        } else {
            if (this.onGameOver) {
                this.onGameOver(STRINGS.GAME_LOSE);
            }
        }
    }

}