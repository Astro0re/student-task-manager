// Create variables for buttons
const view = document.getElementById("View_btt");
const categories = document.getElementById("Categories_btt");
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
        this.completed = false;
    }
};

// Task Storage
let task_store = JSON.parse(localStorage.getItem("task") || "[]");

if (task_store.length > 0) {
    nextTaskId = Math.max(...task_store.map(task => task.ID || 0)) + 1
}

// Storage Function 
form.addEventListener('submit', (event)=>{
    event.preventDefault()
    const new_task = new Task(document.getElementById("Title").value, document.getElementById("description").value, document.getElementById("Course").value, document.getElementById("Due_Date").value, document.getElementById("priority").value)

    task_store.push(new_task)
    // Local Storage to preserve data
    localStorage.setItem("task", JSON.stringify(task_store));
    form.reset()
})

// Render Task Function
function renderTasks(tasks) {
    render_create.textContent = ''

    // Task Card Render
    tasks.forEach(element => {
        const card = document.createElement('div')
        card.className = 'task-card'
    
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

        const card_check = document.createElement('input')
        card_check.type = 'checkbox'
        card_check.checked = element.completed === true
        card_check.addEventListener('change', () => {
            element.completed = card_check.checked
            localStorage.setItem("task", JSON.stringify(task_store))
        })

        // Edit Task Function 
        const card_edit = document.createElement('button')
        card_edit.textContent = 'Edit'
        card_edit.addEventListener('click', () => {
            const title = prompt('Title', element.Title)
            const description = prompt('Description', element.Description)
            const course = prompt('Course', element.Course)
            const dueDate = prompt('Due Date', element.Due_Date)
            const priority = prompt('Priority (High, Mid, Low)', element.Priority)

            if (title !== null && description !== null && course !== null && dueDate !== null && priority !== null) {
                element.Title = title
                element.Description = description
                element.Course = course
                element.Due_Date = dueDate
                element.Priority = priority
                localStorage.setItem("task", JSON.stringify(task_store))
                renderTasks(task_store)
            }
        })

        // Delete Task Function 
        const card_delete = document.createElement('button')
        card_delete.id = 'task_delete'
        card_delete.textContent = 'Delete'
        card_delete.addEventListener('click', () => {
            task_store = task_store.filter(task => task.ID !== element.ID)
            localStorage.setItem("task", JSON.stringify(task_store))
            card.remove()
        })

        const card_actions = document.createElement('div')
        card_actions.className = 'task-actions'
        card_actions.append(card_edit, card_delete)

        card.append(card_title, card_details, card_course, card_due_date, card_priority, card_check, card_actions)

        render_create.append(card)
    })
}

// View all task
view.addEventListener('click', () =>{
    renderTasks(task_store)
})

// Search function 
const search = document.getElementById("Task_Search")
search.addEventListener('input', () => {
    const text = search.value.toLowerCase()
    const results = task_store.filter(task =>
        task.Title.toLowerCase().includes(text) ||
        task.Course.toLowerCase().includes(text)
    )
    renderTasks(results)
})

// Filter task by priority
const priorityFilter = document.getElementById("Priority_Filter")
priorityFilter.addEventListener('change', () => {
    if (priorityFilter.value === '') {
        renderTasks(task_store)
    } else {
        const results = task_store.filter(task => task.Priority === priorityFilter.value)
        renderTasks(results)
    }
})

// Filter task by categories
const categoryFilter = document.getElementById("Category_Filter")
function filterByCategory() {
    if (categoryFilter.value === '') {
        renderTasks(task_store)
    } else {
        const results = task_store.filter(task => task.Description === categoryFilter.value)
        renderTasks(results)
    }
}

categories.addEventListener('click', filterByCategory)
categoryFilter.addEventListener('change', filterByCategory)