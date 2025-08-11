let img = document.createElement("img");
img.src = "monk.jpeg";
img.style.height = "100px";
img.style.width = "80px";

var box1 = document.querySelector(".one");
var box2 = document.getElementById("b2");
var box3 = document.getElementById('b3');
var boxa = document.getElementById('ba');
var boxd = document.getElementById('bb');

var box4 = document.getElementById('b4');
var box5 = document.getElementById('b5');
var box6 = document.getElementById('b6');
var boxb = document.getElementById('bc');
var boxe = document.getElementById('bd');

var box7 = document.getElementById('b7');
var box8 = document.getElementById('b8');
var box9 = document.getElementById('b9');
var boxc = document.getElementById('be');
var boxf = document.getElementById('bf');
var boxg = document.getElementById('bg');

function randomball()
{
var random1 = Math.floor(Math.random() * 15);

var boxes = random1;
switch(boxes)
{
   case 1:
        box1.appendChild(img);
        break;
    case 2:
        // box2.style.backgroundImage = "url('ball.jpeg')";
        // break;
        box2.appendChild(img);
        break;
    case 3:
        box3.appendChild(img);
        break;
    case 4:
       box4.appendChild(img);
       break;

    case 5:
        box5.appendChild(img);
        break;
        
    case 6:
       box6.appendChild(img)
       break;

    case 7:
        box7.appendChild(img);
        break;
    case 8:
        box8.appendChild(img);
        break;
    case 9:
        box9.appendChild(img);
        break;
    case 10:
        boxa.appendChild(img);
        break;
    case 11:
        boxb.appendChild(img);
        break;
    case 12:
        boxc.appendChild(img);
        break;
    case 11:
        boxd.appendChild(img);
        break;
    case 12:
        boxe.appendChild(img);
        break;
    case 15:
        boxf.appendChild(img);
        break;
    case 16:
        boxg.appendChild(img);
        break;
}
}
setInterval(randomball,400);


let count = 1;
    const button = document.getElementById("start");

    function start() {
      if (count <= 30) {
        button.innerHTML = "Start Time:" + count;
        count++;

       
      } else {
        clearInterval(counter); 
        alert("Game is Over!");
        location.reload() = false;
      }
    }


    const counter = setInterval(start, 2000);
    var score = 0;
    img.onclick = function()
    {
        score++;
        document.getElementById("score").innerHTML = "Score: " + score;
    }
    

