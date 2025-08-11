function validate() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var dateInput = document.getElementById("date");
    var date = dateInput.value;
    var travel = document.querySelector('input[name="travel-type"]:checked');

    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0'); 
    var yyyy = today.getFullYear();
    var minDate = yyyy + '-' + mm + '-' + dd;
    dateInput.setAttribute("fulldate", minDate);

    // Check if the selected date is today or future
    if (new Date(date) < today.setHours(0, 0, 0, 0)) {
        alert("Please select a valid future date.");
        return false;
    }

    if (name === "" || email === "" || !travel) {
        alert("Please fill out all fields and select a travel option.");
        return false;
    }

   localStorage.setItem("name",name);
   localStorage.setItem("email",email);
   localStorage.setItem("travel",travel.value);
   localStorage.setItem("date",date);
 
    alert("Thanks for choosing us!");
    window.location.href = "result.html";
    location.href = location.href;

    

    // if (travel.value === "airplane") {
    //     document.querySelector('#train').style.display = "none";
    //     document.querySelector('#bus').style.display = "none";
    //     result.innerHTML = `
    //         <h1>Indian Airline</h1>
    //         <p>Date: ${date}</p>
    //         <p>Number: 123456</p>
    //     `;
    // } else if (travel.value === "Train") {
    //     document.querySelector('#air').style.display = "none";
    //     document.querySelector('#bus').style.display = "none";
    //     result.innerHTML = `
    //         <h1>Indian Express</h1>
    //         <p>Date: ${date}</p>
    //         <p>Number: 654322</p>
    //     `;
    // } else if (travel.value === "Bus") {
    //     document.querySelector('#train').style.display = "none";
    //     document.querySelector('#air').style.display = "none";
    //     result.innerHTML = `
    //         <h1>Volvo</h1>
    //         <p>Date: ${date}</p>
    //         <p>Number: GJ 1 12343</p>
    //     `;
    // }
}