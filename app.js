
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function () {
  let item = document.createElement("li");
  item.innerText = inp.value;
  
  let delbtn = document.createElement("button");
  delbtn.innerText = "delete";
  delbtn.classList.add("delete");
  
  item.appendChild(delbtn);
  
  ul.appendChild(item);
  console.log(inp.value);
  inp.value = "";
});

let delbtn = document.querySelectorAll(".delete");
for (delbtn of delbtn) {
  delbtn.addEventListener("click", function () {
    let par = this.parentElement;
    console.log(par);
    par.remove();
  })
}


let firstName = "uttam";
if(firstName == firstName) {
  console.log(`welcome ${firstName}`);
}