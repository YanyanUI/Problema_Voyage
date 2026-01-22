const addBtn = document.getElementById('add-Form-btn');
const addCC = document.getElementById('coursecode');
const addTask = document.getElementById('task');
const addDue = document.getElementById('due');
const table = document.querySelector('#tableni');
const cancelBtn = document.getElementById('cancel-btn');

cancelBtn.addEventListener('click', function(){
    window.location.href='/MainPage/index.html';
});

addBtn.addEventListener('click', function(){
    const code = addCC.value;
    const task = addTask.value;
    const due = addDue.value;

    if(code && task && due){
        const newTask = { code, task, due };
        const tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
        tasks.push(newTask);
        localStorage.setItem('myTasks', JSON.stringify(tasks));
        window.location.href='/MainPage/index.html';
    } else {
        alert('Please fill in all fields.');
    }
});