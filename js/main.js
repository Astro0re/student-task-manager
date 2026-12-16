// Create variables for buttons
const view = document.getElementById('View_btt');

const categories = document.getElementById('Categories_btt');

const render_create = document.getElementById("Task_Render");

const form= document.getElementById("intake")

let nextTaskId = 1;

// Class for task's created
class Task{
    constructor(title, description, course, dueDate, priority){
        

        this.ID = nextTaskId;
        nextTaskId++;
        this.Title = title;
        this.Description = description;
        this.Course = course;
        this.Due_Date = dueDate;
        this.Priority = priority;
    }
};

// Task Storage
try{
    JSON.parse(localStorage.getItem("task")||"[]")
} catch {
    let taskStore = JSON.parse(localStorage.getItem("task")||"[]")
}



// Storage Function 
form.addEventListener('submit', (event)=>{
    event.preventDefault()
    const new_task = new Task(document.getElementById("Title").value, document.getElementById("description").value, document.getElementById("Course").value, document.getElementById("Due_Date").value, document.getElementById("priority").value)

    task_store.push(new_task)
    // Local Storage to preserve data
    localStorage.setItem("task", JSON.stringify(task_store));
})



// View all task
view.addEventListener('click', () =>{
    task_store.forEach(element => {
        const card = document.createElement('div')
    
        const card_title = document.createElement('h3')
        card_title.textContent = element.Title
        
        const card_details = document.createElement('p')
        card_details.textContent = element.Description

        const card_course = document.createElement('p')
        card_course.textContent = element.Course

        const card_due_date = document.createElement('p')
        card_due_date.textContent = element.Due_Date

        const card_priority = document.createElement('p')
        card_priority.textContent = element.Priority

        card.append(card_title, card_details, card_course, card_due_date, card_priority)

        render_create.append(card)
    });
});