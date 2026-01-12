import { AppController } from "./AppController.js";
import { UserInterface } from "./userInterface.js";

let app;
let ui = new UserInterface(document.body, (buttons) => {
    app.handleButtonsCreated(buttons);
});
app = new AppController(ui);
app.start();