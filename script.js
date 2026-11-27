const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const closeBtn = document.querySelector(".close");

let currentIndex = 0;

function showImage(index){
    lightboxImg.src = images[index].src;
    currentIndex = index;
}

images.forEach((img,index)=>{
    img.addEventListener("click",()=>{
        lightbox.classList.add("active");
        showImage(index);
    });
});

nextBtn.addEventListener("click",()=>{
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
});

prevBtn.addEventListener("click",()=>{
    currentIndex =
        (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
});

closeBtn.addEventListener("click",()=>{
    lightbox.classList.remove("active");
});

document.addEventListener("keydown",(e)=>{

    if(!lightbox.classList.contains("active")) return;

    if(e.key==="ArrowRight"){
        nextBtn.click();
    }

    if(e.key==="ArrowLeft"){
        prevBtn.click();
    }

    if(e.key==="Escape"){
        closeBtn.click();
    }
});