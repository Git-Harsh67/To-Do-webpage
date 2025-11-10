const addform = document.getElementById("addForm")
const ulItem = document.getElementsByClassName("listOfTasks")[0]

addform.addEventListener("submit", function (e) {
    e.preventDefault()
    
    const textWeType = document.getElementsByClassName("textToAdd")[0].value
    
    const list = document.createElement("li")
    list.className = "listItems"
    list.appendChild(document.createTextNode(textWeType))
    
    const btn = document.createElement("button")
    btn.className="deleteButton"
    list.appendChild(btn)
    btn.appendChild(document.createTextNode("X"))
    
    ulItem.appendChild(list)
})

// const delButton = document.getElementsByClassName("deleteButton")

ulItem.addEventListener("click", function (e) {
  if (e.target.classList.contains("deleteButton")) {
    
    if(confirm("Are you sure!!!")){
      (e.target.parentElement).style.display ="none"
    }
  } else {
    alert("complite your task")
  }
  
})



// for (let i = 0; i < delButton.length; i++){
//     document.getElementsByClassName("deleteButton")[i].addEventListener("click", function (){
//       document.getElementsByClassName("deleteButton")[i].style.display = "none"
//     })

// }
    




// const Text = document.getElementsByClassName("text textToAdd").value

// const lis = document.createElement("li")
// lis.className = "listItems"
// lis.appendChild(document.createTextNode(Text))

// const btn = document.createElement("button")
// btn.className = "deleteButton"
// lis.appendChild(btn)

// btn.appendChild(document.createTextNode("X"))

// ulItem.appendChild(lis)
