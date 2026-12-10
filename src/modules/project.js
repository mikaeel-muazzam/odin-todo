class Project {
    constructor (name, description) {
        this.name = name;
        this.description = description;

        this.toDos = [];
    }

    addToDo (toDo) {
        this.toDos.push(toDo);

        console.log(`added todo with title ${toDo.title} to project ${this.name}`);
        console.log(this.toDos)
    }

    removeToDo (id) {
        this.toDos.splice(
            this.toDos.findIndex(toDo => toDo.id === id), 1
        );
    }
}

export default Project;