import { STRINGS } from "../lang/messages/en/user.js";

const inputString = "input";
const buttonString = "button";
const emptyString = "";

export class UserInterface {
    constructor(rootElement, onButtonsCreated) {
        this.root = rootElement;
        this.onButtonsCreated = onButtonsCreated;
    }

    startInterface(){
        let p = document.createElement("p");
        p.innerHTML = STRINGS.GAME_PROMPT;

        let input = document.createElement(inputString);
        input.id = inputString;
        input.type = "text";

        let goButton = document.createElement(inputString);
        goButton.value = STRINGS.GO_BTN_VALUE;
        goButton.type = buttonString;
        
        goButton.onclick = () => {
            this.generateButtons();
        }

        document.body.appendChild(p);
        document.body.appendChild(input);
        document.body.appendChild(goButton);
    }

    generateButtons(){
        let input = document.getElementById(inputString).value;

        if((parseInt(input)) && (parseInt(input) >= 4) && (parseInt(input) <= 7)){
            let n = parseInt(input);
            
            this.clearInterface();
            let buttonContainer = document.createElement("div");
            buttonContainer.id = STRINGS.BTN_CONTAINER_ID;

            const buttons = [];

            for (let i = 1; i < n + 1; i++) {
                const btn = this.createButton(i);
                buttonContainer.appendChild(btn);
                buttons.push(btn);
            }
            document.body.appendChild(buttonContainer);
            
            if (this.onButtonsCreated) {
                this.onButtonsCreated(buttons);
            }
            
            this.shuffleButtons(n);
        }
        else {
            alert(STRINGS.ERROR_MSG);
        }
    };

    clearInterface(){
        document.body.innerHTML = emptyString;
    }

    shuffle(){
        // console.log("shuffling...")
        let buttons = document.getElementById("buttonContainer").children;
        for (let btn of buttons) {
            this.setLocation(btn);
        }
    }

    shuffleButtons(n) {
        const intervalId = setInterval(() => {
            this.shuffle();
        }, 1000);

        setTimeout(() => {
            clearInterval(intervalId);
            // console.log("done");
        }, (n + 1) * 1000)
    }

    setLocation(button) {
        button.style.position = "absolute";
        button.innerText = emptyString;

        const maxX = window.innerWidth - button.offsetWidth;
        const maxY = window.innerHeight - button.offsetHeight;

        const x = Math.floor(Math.random() * maxX);
        const y = Math.floor(Math.random() * maxY);

        button.style.left = `${x}px`
        button.style.top = `${y}px`
    }

    randomHexColor() {
        return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
    }

    createButton(i){
        let button = document.createElement(buttonString);
        button.style.width = "10em";
        button.style.height = "5em";
        button.id = i;
        button.innerText = `${i}`
        button.style.backgroundColor = this.randomHexColor();
        button.addEventListener("click", (event) => {
            event.target.innerHTML = event.target.id;
        });
        return button;
    }

    revealAll() {
        let children = document.getElementById(STRINGS.BTN_CONTAINER_ID).children;
        for (let child of children) {
            child.innerText = child.id;
        }
    }

    addPlayAgain(){
        let playAgainBtn = document.createElement(inputString);
        playAgainBtn.value = STRINGS.PLAY_AGAIN_MSG;
        playAgainBtn.type = buttonString;
        playAgainBtn.addEventListener("click", () => {
            document.getElementById(STRINGS.BTN_CONTAINER_ID).innerHTML = emptyString;
            this.startInterface();
        })
        document.body.appendChild(playAgainBtn);
    }
}
