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
}

export default ToDo;