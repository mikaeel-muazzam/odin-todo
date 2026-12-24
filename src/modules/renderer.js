class Renderer {
    constructor () {

    }

    renderProject (projectArray) {
        const toDos = projectArray.toDos;
        const targetDiv = document.querySelector("#toDoContainer");

        //clear the target
        targetDiv.replaceChildren();
        
        toDos.forEach(toDo => {

            // create the elements
            const toDoDiv = document.createElement('div');
            const titleText = document.createElement('h3');

            //assign content
            toDoDiv.className = 'toDoDiv';

            //assign classes
            titleText.textContent = toDo.title;

            //append to each other
            toDoDiv.append(titleText);
            targetDiv.append(toDoDiv);
        });
    }
}

export default Renderer;