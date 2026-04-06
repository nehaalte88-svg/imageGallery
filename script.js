let images = [
{src:"img1.jpg", category:"drinks"},
{src:"img2.jpg", category:"paneer"},
{src:"img3.jpg", category:"drinks"},
{src:"img4.jpg", category:"drinks"},
{src:"img5.jpg", category:"drinks"},
{src:"img6.jpg", category:"food"},
{src:"img7.jpg", category:"food"}
];

let filteredImages = images;
let index = 0;

function showImage(){
document.getElementById("mainImage").src = filteredImages[index].src;

document.getElementById("imageNumber").innerText = (index+1) + " / " + filteredImages.length;

document.getElementById("imageTitle").innerText = "Image " + (index+1);
}

function nextImage(){
index++;
if(index >= filteredImages.length){
index = 0;
}
showImage();
}

function prevImage(){
index--;
if(index < 0){
index = filteredImages.length - 1;
}
showImage();
}

function showCategory(cat){
if(cat === "all"){
filteredImages = images;
}
else{
filteredImages = images.filter(img => img.category === cat);
}
index = 0;
showImage();
}
function openLightbox(){
let img = document.getElementById("mainImage").src;
document.getElementById("lightboxImg").src = img;
document.getElementById("lightbox").style.display = "flex";
}

function closeLightbox(){
document.getElementById("lightbox").style.display = "none";
}