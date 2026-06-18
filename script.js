// Dark Mode Toggle

const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", function () {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
    toggleBtn.innerText="Light Mode";
}else{
    toggleBtn.innerText="Dark Mode";
}

});

// Counter

let count=0;

function increase(){
    count++;
    document.getElementById("count").innerText=count;
}

// Dynamic Text

function changeText(){

document.getElementById("message").innerText="JavaScript makes webpages interactive! 🚀";

}