let images = ["image1.jpg","image2.jpg","image3.jpg","image4.jpg"];
let index = 0;
function showSlide() {
      const imageElement = document.getElementById("slider-image");
      imageElement.src = images[index];
      index = (index + 2) % images.length; 
    }

function next() {
      index = (index + 1) % images.length;
      showSlide();
    }

    function prev() {
      index = (index - 1 + images.length) % images.length;
      showSlide();
    }

    //setInterval(showSlide,2000);