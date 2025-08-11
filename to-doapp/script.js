function tasks(e, str) {
    e.preventDefault();
    
    const taskInput = str.task.value.trim();
    if (taskInput !== "") {

        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
        
        if (tasks.includes(taskInput)) {
            alert("Task already exists");
            location.reload();
            return; 
        }
        
        tasks.push(taskInput);
        localStorage.setItem("tasks", JSON.stringify(tasks));

        alert("Task Added Successfully");
        str.task.value = "";
        display(); 
    }
}
function display() {
    
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

   
    let html = "<ul>";
    tasks.forEach((task) => {
        html += `<li>${task}</li>`;
      
    });
    html += "</ul>";

    document.getElementById("result").innerHTML = html;
}


window.onload = display;

function taskclear()
{
    localStorage.clear();
    alert("cleared successfully!");
    location.reload();
}
