const addBtn = document.querySelector (".input-todo button");
const inputBox = document.querySelector (".input-todo input");
const todoList = document.querySelector(".todo-list");
const pendingTaskNum = document.querySelector(".pendingTask");
const deletAllBtn = document.querySelector(".info-box button")

inputBox.onkeyup = ()=>{
  userEntereValue=inputBox.value;
  if( userEntereValue.trim() != 0){
addBtn.classList.add("active")
  }
  else{
    addBtn.classList.remove("active")
  }
}



addBtn.addEventListener('click',function(){
    let userEntereValue = inputBox.value;
    const getLocalStorageData = JSON.parse(localStorage.getItem('todo'))||[];
    getLocalStorageData.push(userEntereValue)
    localStorage.setItem('todo',JSON.stringify(getLocalStorageData))
    showTasks()
    addBtn.classList.remove("active")
})

showTasks();
function showTasks(){
      let getLocalStorageData = localStorage.getItem('todo')
      if(getLocalStorageData == null){
        listArray =[];
      }else{
        listArray = JSON.parse(getLocalStorageData)
      }

      const pendingTaskNum = document.querySelector(".pendingTask")
      pendingTaskNum.textContent = listArray.length;

      if(listArray.length > 0){
        deletAllBtn.classList.add("active")
      }else{
        deletAllBtn.classList.remove("active")
      }

      let newTag = "";
      listArray.forEach((element,index) => {
        newTag += ` <li>${element}<span class="icon"><i class="fa fa-trash" onclick ="deleteTask(${index})"></i></span></li>`
      });


      todoList.innerHTML = newTag;
      inputBox.value ="";
}


function deleteTask(index){
 const getLocalStorageData = JSON.parse(localStorage.getItem('todo'))||[];

const updatedTasks =  getLocalStorageData.filter((_,i) => i !== index);
localStorage.setItem('todo',JSON.stringify(updatedTasks))
showTasks();
}
deletAllBtn.addEventListener('click',function(){
  localStorage.getItem('todo');
  showTasks();
})
