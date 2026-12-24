import "./styles/style.css";
import App from "./modules/appLogic.js"
import Renderer from "./modules/renderer.js";

console.log("---PROJECT BY MIKAEEL MUAZZAM---");

const app = new App ();
const renderer = new Renderer ();

function render () {
    renderer.renderProject(app.projects[0]);

    // event listener
    const checks = document.querySelectorAll('.checkToDo');
    checks.forEach(checkbox => checkbox.addEventListener('change', completeChecked));
}

//callback fn for add todo
function addBtnPressed (ev) {
    ev.preventDefault(); // prevent form submission

    const inputElements = document.querySelectorAll(".input"); //returns a nodelist of the inputs

    const toDoInfo = [];
    inputElements.forEach(element => {
        toDoInfo.push(element.value); //adds the all the input values to the toDoInfo array
    });

    // validation
    if (toDoInfo[0] !== "") {
        app.makeToDo(toDoInfo); //sends the form data to the app class

        //clear the form data
        document.querySelector("#addToDo").reset();

        //RENDER
        render();
    } else {
        alert("please enter title text for todo")
    }
}

// callback function to complete todo
function completeChecked (ev) {
    ev.preventDefault(); // prevent form submission
    const id = ev.target.dataset.id;
    app.toggleToDo(id);
    render();
}

// event listeners
// add todo
const addBtn = document.querySelector("#addBtn");
addBtn.addEventListener('click', addBtnPressed);