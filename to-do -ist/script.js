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
