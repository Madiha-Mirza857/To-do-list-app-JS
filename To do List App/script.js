let btn = document.getElementById("addTask");
let input = document.querySelector("input");
let list = document.querySelector(".list");
let tk=document.getElementById("tk");
let ck=document.getElementById("ck");
let totalTask=0;
let completedTask=0;

const onclicked = () => {
    if(input.value === ""){
        alert("Please enter a task");
        return;
    }
    
    else{
        let items = document.querySelectorAll(".list li");
        for (let item of items) {
            if (item.firstChild.nodeValue.trim() === input.value.trim()) {
                alert("You entered the same task");
                return;
            }
        }
  
        let listItem = document.createElement("li");
        listItem.innerText = input.value;
        if(input.value==="urgent"||input.value==="important"){
            listItem.classList.add("urgent");
          }
    
        let deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";

        let hightLightButton=document.createElement("button");
        hightLightButton.innerText="Hightlight";
    
        let editButton = document.createElement("button");
        editButton.innerText = "Edit";
    
        let doneButton = document.createElement("button");
        doneButton.innerText = "Done";
    
        listItem.append(deleteButton, editButton, doneButton,hightLightButton);
        list.appendChild(listItem);
    
        totalTask++;
    
        deleteButton.addEventListener('click', () => {
            listItem.remove();
        });
    
        editButton.addEventListener('click', () => {
            let editText = prompt("Edit text here!");
            listItem.childNodes[0].nodeValue = editText; 
        });
        hightLightButton.addEventListener('click',()=>{
            listItem.classList.add("urgent");
        })
    
        doneButton.addEventListener('click', () => {
            completedTask++;kn
            listItem.style.textDecoration = "line-through";
            ck.innerText = "Completed Tasks: " + completedTask;  
        });
        tk.innerText = "Total Tasks: " + totalTask;
     
  
        input.value = ""; 
        alert("task added successfully");
    }
    
};

btn.addEventListener('click', onclicked);


