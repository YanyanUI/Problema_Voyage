const addForm = document.getElementById('Addbtn');
const table = document.querySelector('#tableni');
const savedTasks = JSON.parse(localStorage.getItem('myTasks')) || [];

savedTasks.forEach(data => {
    const row = document.createElement('tr');
    row.innerHTML = `<td>${data.code}</td><td>${data.task}</td><td>${data.due}</td><td><input type="checkbox" /></td>`;
    table.appendChild(row);
});


addForm.addEventListener('click', function(){
    window.location.href='../AddForm/addForm.html';
});