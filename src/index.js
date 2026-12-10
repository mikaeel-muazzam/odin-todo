import "./styles/style.css";
import ToDo from "./modules/todo.js";
import Project from "./modules/project.js"

console.log("----PROJECT BY MIKAEEL MUAZZAM----");

const project1 = new Project ('one', '');
const project2 = new Project ('two', '');

const tests = [1, 2, 3, 4]
tests.forEach(test => {
    const toDo = new ToDo (`ToDo${test}`, '','','');
    if (test % 2 === 0) project2.addToDo(toDo);
    else project1.addToDo(toDo);
});

console.log(project1, project2)