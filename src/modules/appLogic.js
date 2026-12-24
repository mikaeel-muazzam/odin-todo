import ToDo from "./todo.js";
import Project from "./project.js"

class App {
    constructor () {
        this.ToDo = ToDo;
        this.Project = Project;
        this.projects = [];
        this.makeProject(["Inbox", "Default project for all To-Dos"])
    }

    findIndexByID (id, array = []) {
        const index = array.findIndex(item => item.id === id);
        return index;
    }

    makeToDo (toDoInfo = [], projectIndex = 0) {
        const toDo = new this.ToDo (...toDoInfo);
        this.projects[projectIndex].addToDo(toDo);      
    }

    makeProject (projectInfo = ["Project Name", "Project Description"]) {
        this.projects.push(new Project (...projectInfo));
    }

    toggleToDo (id) {
        const allToDos = [];
        this.projects.forEach(project => project.toDos.forEach(toDo => allToDos.push(toDo)));
        allToDos[this.findIndexByID(id, allToDos)].toggleComplete();
    }
}

export default App;