var one = document.querySelector(".one");
var two = document.querySelector(".two");
var three = document.querySelector(".three");
var four = document.querySelector(".four");
var five = document.querySelector(".five");
var six = document.querySelector(".six");
var seven = document.querySelector(".seven");
var eight = document.querySelector(".eight");
var nine = document.querySelector(".nine");

var random = Math.floor(1 + Math.random() * 100);
var random1 = Math.floor(1 + Math.random() * 100);
var random2= Math.floor(1 + Math.random() * 100);
var random3= Math.floor(1 + Math.random() * 100);
var random4= Math.floor(1 + Math.random() * 100);
var random5= Math.floor(1 + Math.random() * 100);
var random6= Math.floor(1 + Math.random() * 100);
var random7= Math.floor(1 + Math.random() * 100);   
var random8= Math.floor(1 + Math.random() * 100);

one.innerHTML = random;
two.innerHTML = random1;
three.innerHTML = random2;
four.innerHTML = random3;
five.innerHTML = random4;
six.innerHTML = random5;
seven.innerHTML = random6;
eight.innerHTML = random7;
nine.innerHTML = random8;
 
var colorarr = ["#DCEED1","#AAC0AA","#736372","#A18276","#7A918D","#5A5A66","#A4C2A8",
    "#ACEB98","#87FF65","#685762","#9B9987"
    ,"#9B9987","#EFA9AE","#E55381","#FB3640","#247BA0","#E2E2E2","#7CA982","#E0EEC6",
    "#C2A83E","#CFC7D2"];

var randomcolor1 = colorarr[Math.floor(Math.random()*colorarr.length)];
var randomcolor2 = colorarr[Math.floor(Math.random()*colorarr.length)];
var randomcolor3 = colorarr[Math.floor(Math.random()*colorarr.length)];
var randomcolor4 = colorarr[Math.floor(Math.random()*colorarr.length)];
var randomcolor5 = colorarr[Math.floor(Math.random()*colorarr.length)];
var randomcolor6 = colorarr[Math.floor(Math.random()*colorarr.length)];
var randomcolor7 = colorarr[Math.floor(Math.random()*colorarr.length)];
var randomcolor8 = colorarr[Math.floor(Math.random()*colorarr.length)];
var randomcolor9 = colorarr[Math.floor(Math.random()*colorarr.length)];

document.getElementById("num1").style.backgroundColor = randomcolor1;
document.getElementById("num2").style.backgroundColor = randomcolor2;
document.getElementById("num3").style.backgroundColor = randomcolor3;
document.getElementById("num4").style.backgroundColor = randomcolor4;
document.getElementById("num5").style.backgroundColor = randomcolor5;
document.getElementById("num6").style.backgroundColor = randomcolor6;
document.getElementById("num7").style.backgroundColor = randomcolor7;
document.getElementById("num8").style.backgroundColor = randomcolor8;
//document.getElementById("num9").style.backgroundColor = randomcolor9;

function checkwin() {
    var input = document.getElementById("input");
    //console.log(one.innerHTML);
    console.log(input.value);
    if(input.value == one.innerHTML)
    {
        alert("Number is coorect equal with:"+one.innerHTML);
        location.reload();
    }
    else if(input.value == two.innerHTML)
    {
        alert("Number is coorect equal to:"+two.innerHTML);
        location.reload();
    }
    else if(input.value == three.innerHTML)
    {
        alert("Number is coorect equal to:"+three.innerHTML);
        location.reload();
    }
    else if(input.value == four.innerHTML)
    {
        alert("Number is coorect equal to:"+four.innerHTML);
        location.reload();
    }
    else if(input.value == five.innerHTML)
    {
        alert("Number is coorect equal to:"+five.innerHTML);
        location.reload();
    }
    else if(input.value == six.innerHTML)
    {
        alert("Number is coorect equal to:"+six.innerHTML);
        location.reload();
    }
    else if(input.value == seven.innerHTML)
    {
        alert("Number is coorect equal to:"+seven.innerHTML);
        location.reload();
    }
    else if(input.value == eight.innerHTML)
    {
        alert("Number is coorect equal to:"+eight.innerHTML);
        location.reload();
    }
    else if(input.value == nine.innerHTML)
    {
        alert("Number is coorect equal to:"+nine.innerHTML);
        location.reload();
    }
    else{
        alert("Number is not match with any of the above");
    }

}