const box = document.getElementById('box')
const order = document.getElementById('order')
const total = document.getElementById('total')
const completed = document.getElementById('completed')
const remaining = document.getElementById('remaining')
function addTask() {
    if(box.value === ''){
        alert('you must write your lists')
    }
    else{
        let li = document.createElement('li');
        li.innerHTML =box.value;
        order.appendChild(li)
        let button = document.createElement('button')
        button.innerHTML = 'Delete'
        li.appendChild(button)
    }
    box.value = ''
    saveData()
     updateCounter();
}
order.addEventListener('click', function(e) {

    if (e.target.tagName === 'BUTTON') {
        e.target.parentElement.remove();
        saveData();
        updateCounter();
       
    }

    else if (e.target.tagName ==='LI') {
        e.target.classList.toggle('seen');
        saveData();
        updateCounter();
    }

}, false);
function saveData(){
    localStorage.setItem('data', order.innerHTML)
}
function showTask(){
    order.innerHTML = localStorage.getItem('data')
}showTask()
updateCounter();

function updateCounter() {
    let tasks = order.querySelectorAll('li');
    let completedTasks = order.querySelectorAll('li.seen');

    total.innerHTML = tasks.length;
    completed.innerHTML = completedTasks.length;
    remaining.innerHTML = tasks.length - completedTasks.length;
}  saveData()
updateCounter();
function showAll() {
    let tasks = order.querySelectorAll('li');

    tasks.forEach(function(task) {
        task.style.display = 'block';
    });
}
function showCompleted() {
    let tasks = order.querySelectorAll('li');

    tasks.forEach(function(task) {
        if (task.classList.contains('seen')) {
            task.style.display = 'block';
        } else {
            task.style.display = 'none';
        }
    });
}
function showPending() {
    let tasks = order.querySelectorAll('li');

    tasks.forEach(function(task) {
        if (task.classList.contains('seen')) {
            task.style.display = 'none';
        } else {
            task.style.display = 'block';
        }
    });
}