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





/************** Start of JS of the image Slider  ****************/



let slides = document.getElementsByClassName("slides");

let mobile_index=0;

//let big_screen_index=0;


slides = Array.from(slides); // Convert the collection to an array

slides.forEach(slide => {
  slide.style.display = "none";
});

function showslide(){

   /* if(window.innerWidth< 768){
        //this shows one slide on mobile */
        slides[mobile_index].style.display="flex";
    
    /*
    else{
        //This shows three slides on larger screens
        slides[big_screen_index].style.display="flex";
        slides[big_screen_index+1].style.display="flex";
        slides[big_screen_index+2].style.display="flex";
    } */
}

function hideslide(){

    /*if(window.innerWidth< 768){
        //this shows one slide on mobile */
        slides[mobile_index].style.display="none";
        /*
    }

    else{
        //This shows three slides on larger screens
        slides[big_screen_index].style.display="none";
        slides[big_screen_index+1].style.display="none";
        slides[big_screen_index+2].style.display="none";
    } */
}

showslide();

function slideHandler(){
    hideslide();

   /* if(window.innerWidth< 768){ )*/

        if(mobile_index+1>=slides.length){
            mobile_index=0;
        }
        else{ mobile_index=mobile_index+1;}
    
        /*
    }
    else{

        if(big_screen_index+3>=slides.length){
            big_screen_index=0;
        }
        else{ big_screen_index=big_screen_index+1;} 
    }*/

    showslide();
}



    let intervalTime=3000;

    setInterval( slideHandler, intervalTime);




    /******** END of JS of the image Slider  ******* */




 

