// JS of the mini Navbar( for mobile ) starts here
const hamburger = document.getElementById("hamburger");
const ul1 = document.getElementById("ul1");

let activateNav=true;

function handleNav(){
    if(activateNav){
        ul1.style.display = "block";
        activateNav=false;
    }
    else{
        ul1.style.display = "none";
        activateNav=true;
    }

}

hamburger.addEventListener('click', handleNav);





/************** JS of the mini nav ends here ****************/