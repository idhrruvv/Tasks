var names = localStorage.getItem('name');
var email = localStorage.getItem('email');
var travel = localStorage.getItem('travel');
var date = localStorage.getItem('date');


var result = document.getElementById('result');

if (!names || !email || !date || !travel) {
            result.innerHTML = "<p>Invalid or missing data. Please go back and try again.</p>";
        } else {
            let transportInfo = "";

            if (travel === "Airplane") {
                transportInfo = `
                    <h2>Indian Airline</h2>
                    <hr>
                    <p>Name: ${names}</p>
                    <p>Email: ${email}</p>
                    <p>Date: ${date}</p>
                    <p>Flight Number: 123456</p>
                `;
            } else if (travel === "Train") {
                transportInfo = `
                    <h2>Indian Express</h2>
                    <hr>
                    <p>Name: ${names}</p>
                    <p>Email: ${email}</p>
                    <p>Date: ${date}</p>
                    <p>Train Number: 654322</p>
                `;
            } else if (travel === "Bus") {
                transportInfo = `
                    <h2>Volvo Bus</h2>
                    <hr>
                    <p>Name: ${names}</p>
                    <p>Email: ${email}</p>
                    <p>Date: ${date}</p>
                    <p>Bus Number: GJ 1 12343</p>
                `;
            }

            result.innerHTML = transportInfo;
        }