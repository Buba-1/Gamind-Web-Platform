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

// Start of JS of scrolling to the contact US section of the Footer

const scrollA = document.getElementById("scroll1");
const scrollB = document.getElementById("scroll2");
const contactHere = document.getElementById("ourContact");

scrollA.addEventListener('click',()=>{
    contactHere.scrollIntoView({ behavior: 'smooth' });
})

scrollB.addEventListener('click',()=>{
    contactHere.scrollIntoView({ behavior: 'smooth' });
})

// End of JS of scrolling to the contact US section of the Footer