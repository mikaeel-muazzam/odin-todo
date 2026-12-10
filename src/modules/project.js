class Project {
    constructor (name, description) {
        this.name = name;
        this.description = description;

        this.toDos = [];
    }

    addToDo (toDo) {
        this.toDos.push(toDo);
    }

    removeToDo (id) {
        this.toDos.splice(
            this.toDos.findIndex(toDo => toDo.id === id), 1
        );
    }
}

export default Project;