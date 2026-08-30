// dom
/*
const body = document.body;

const p = document.createElement("p");
const h3 = document.createElement("h3");
const div = document.createElement("div");
const h1 = document.createElement("h1")
const alsoP = document.createElement("p");

p.innerText = "Hey I'm red";
h3.innerText = "I'm a blue h3!";
h1.innerText = "I'm in a div";
alsoP.innerText = "ME TOO!";

h1.setAttribute("id","title");
alsoP.classList.add("txt");

div.appendChild(h1);
div.appendChild(alsoP);
body.append(p,h3,div);

document.querySelector("p").style.color = "red";
document.querySelector("h3").style.color = "blue";
document.querySelector("div").style.backgroundColor = "Pink";
document.querySelector("div").style.border = "solid black";

document.getElementById("title").style.color = "green";
const elements = document.getElementsByClassName("txt");
for (let i = 0; i < elements.length; i++) {
  elements[i].style.color = "yellow";
}
*/

// events
const grandparent = document.querySelector(".grandparent")
const parent = document.querySelector(".parent");
const child = document.querySelector(".child");
const blackBtn = document.querySelector("#Black");
const whiteBtn = document.querySelector("#White");

let val;

blackBtn.addEventListener("click", e => {
  val = 0;
});

whiteBtn.addEventListener("click", e => {
  val = 1;
})

grandparent.addEventListener("click", e => {
  console.log("Hi grandpa");
});

parent.addEventListener("mouseenter", e => {
  if (val == 0 ){
    e.target.style.backgroundColor = "Black";
  } else {
    e.target.style.backgroundColor = "White";
  }
});

