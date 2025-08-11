function append(value) //it shows the append value
{
    document.getElementById("num").value += value 
}

function cleardisplay() // it can clears the display
{
    document.getElementById("num").value = "";
}

function backspace() // it can delete the last character
{
    var disp = document.getElementById("num");
    disp.value = disp.value.slice(0,-1);
}

function calculate() // it can calculate the numbers
{
    try
    {
        var result = eval(document.getElementById("num").value);
        document.getElementById("num").value = result;
    }
    catch(e)
    {
        alert("Error"+e);
    }
}

