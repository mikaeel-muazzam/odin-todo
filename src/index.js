import "./styles/style.css";
import App from "./modules/appLogic.js"

console.log("----PROJECT BY MIKAEEL MUAZZAM----");

const app = new App ();

//callback fn for add todo
function addBtnPressed (ev) {
    ev.preventDefault();
    console.log("adding stuff")

    const inputElements = document.querySelectorAll(".input");
    const toDoInfo = [];

    inputElements.forEach(element => {
        toDoInfo.push(element.value);
    });

    app.makeToDo(toDoInfo);
}

// event listeners
// add todo
const addBtn = document.querySelector("#addBtn");
addBtn.addEventListener('click', addBtnPressed);