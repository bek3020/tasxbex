const colorOptions = document.querySelectorAll(".color-option");
const header = document.getElementById("header");

// Rang ustiga olib borilganda fon o‘zgaradi
colorOptions.forEach(option => {
  option.addEventListener("mouseenter", () => {
    let selectedColor = option.getAttribute("data-color");
    header.style.background = selectedColor;
  });
});

const btn = document.getElementById("btn3");
const titles = document.getElementById("title");


let s = 0 

let sum = 0
function plas() {
    s++
    titles.innerText = s    

    if (s % 33 === 0) {
        alert("siz 33 ta zikr ayttingiz")
    }
}

  
btn.addEventListener("click",plas)
