const quotes = [
    "The quick brown fox jumps over the lazy dog",
    "Practice makes a man perfect",
    "JavaScript is fun to learn",
    "Typing fast is a great skill",   
    "Frontend development uses HTML CSS and JS",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Don't comment bad code rewrite it.",
    "First, solve the problem. Then, write the code.",
    "Code is like humor. When you have to explain it, it's bad.",
    "Make it work, make it right, make it fast.",
    "The only way to learn a new programming language is by writing programs in it.",
    "Clean code always looks like it was written by someone who cares.",
    "The sooner you start to code, the longer the program will take.",
    "Before software can be reusable it first has to be usable.",
    "Programmers can make or break the world",
    "Good Programmers can bring the revolution from their piece of Code"
];
  
const quotedisplay = document.getElementById("quote");
const inputquote = document.getElementById("inputquote");
const startbtn = document.getElementById("startbtn");
const submitbtn = document.getElementById("submitbtn")
const result = document.getElementById("result");

var starttime;
var currentquote = "";

startbtn.addEventListener("click",function()
{
    currentquote = quotes[Math.floor(Math.random()*quotes.length)];
    quotedisplay.textContent = currentquote;

    inputquote.value = "";
    inputquote.disabled= false;
    inputquote.focus();

    submitbtn.disabled = false;
    result.textContent = "";

    starttime = new Date().getTime();
});

submitbtn.addEventListener("click",function (){

    var endtime = new Date().getTime();
    var totaltime = (starttime - endtime)/1000;
    
    var typedtext = inputquote.value;
    
    if(typedtext === "")
    {
        alert("please type something");
        //result.textContent = "Please type the sentence!";
    }

    if(typedtext !== currentquote)
    {
        alert("Sentences Does't Match");
       //result.textContent = "Sentences Does't Match";
        return;
    }

    var wordcount = typedtext.split(" ").length;
    var speed = Math.round((wordcount/totaltime)*60);

    result.textContent = "Speed:"+speed +"wpm";

    inputarea.disabled = true;
    submitbtn.disabled = true;
});
