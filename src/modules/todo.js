//class for todo object
class ToDo {
    constructor (title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;

        this.id = crypto.randomUUID();
        this.completed = false;
    }

    toggleComplete () {
        this.completed = this.completed ? false : true; //if its checked, uncheck it; if its unchecked, check it 
    }
}

export default ToDo;