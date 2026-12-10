import "./styles/style.css";
import App from "./modules/appLogic.js"

console.log("----PROJECT BY MIKAEEL MUAZZAM----");

const app = new App ();

//callback fn for add todo
function addBtnPressed (ev) {
    ev.preventDefault();

    const inputElements = document.querySelectorAll(".input"); //returns a nodelist of the inputs

    const toDoInfo = [];
    inputElements.forEach(element => {
        toDoInfo.push(element.value); //adds the all the input values to the toDoInfo array
    });

    app.makeToDo(toDoInfo); //sends the form data to the app class

    //clear the form data
    document.querySelector("#addToDo").reset();
}

// event listeners
// add todo
const addBtn = document.querySelector("#addBtn");
addBtn.addEventListener('click', addBtnPressed);