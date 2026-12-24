class Renderer {
    constructor () {

    }

    renderProject (projectArray) {
        const toDos = projectArray.toDos; // gets the todos in a project 
        const targetDiv = document.querySelector("#toDoContainer"); 

        targetDiv.replaceChildren(); //clear the target
        
        toDos.forEach(toDo => {

            // create the elements
            const toDoDiv = document.createElement('div');
            const checkBox = document.createElement('input');
            const titleText = document.createElement('span');
            const dateText = document.createElement('span');

            //assign meta properties
            checkBox.setAttribute('type', 'checkbox');
            (toDo.completed) ? checkBox.toggleAttribute('checked'):'';
            checkBox.className = 'checkToDo'
            checkBox.dataset.id = toDo.id;
            toDoDiv.className = 'toDoDiv';
            
            //assign content
            titleText.textContent = toDo.title;
            dateText.textContent = toDo.dueDate;
            indicator.textContent = (toDo.completed) ? 'Y' : 'N';

            //append to each other
            toDoDiv.append(checkBox, titleText, dateText);
            targetDiv.append(toDoDiv);
        });
    }
}

export default Renderer;