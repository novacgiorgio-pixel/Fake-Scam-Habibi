// DOM ELEMENTS
const okBtn = document.getElementById("okBtn");
const popUp = document.getElementById("popUp");
const downloadBtn = document.getElementById("downloadBtn");
const container = document.getElementById("container");

okBtn.onclick = function(){
    popUp.style.display = "none";
    container.style.display = "block";
}

downloadBtn.onclick = function(){
    document.querySelectorAll('h1, h2, h3,button,div,body,img,p,.container').forEach(el => {
  el.classList.add('glitch');
  el.setAttribute('data-text', el.textContent); 
});

}