async function getdata(){
    const url = "https://ipinfo.io/json";
    try{
        const response = await fetch(url);
        if(!response.ok)
        {
            throw new Error("Error");
        }
        const data = await response.json();
        console.log(data);

        // let table = `<table style='border:solid white 1px;'>
        //     <tr style='border:solid white 1px;'>
        //         <th style='border:solid white 1px;'>IP</th>
        //         <th style='border:solid white 1px;'>Hostname</th>
        //         <th style='border:solid white 1px;'>City</th>
        //         <th style='border:solid white 1px;'>Region</th>
        //         <th style='border:solid white 1px;'>Country</th>
        //         <th style='border:solid white 1px;'>Location</th>
        //         <th style='border:solid white 1px;'>Oraganization</th>
        //         <th style='border:solid white 1px;'>Postal</th>
        //         <th style='border:solid white 1px;'>TimeZone</th>
        //         <th style='border:solid white 1px;'>Readme</th>
        //     </tr>

        //     <tr style='border:solid black 1px;'>
        //         <th style='border:solid white 1px;'>${data.ip}</th>
        //         <th style='border:solid white 1px;'>${data.hostname}</th>
        //         <th style='border:solid white 1px;'>${data.city}</th>
        //         <th style='border:solid white 1px;'>${data.region}</th>
        //         <th style='border:solid white 1px;'>${data.country}</th>
        //         <th style='border:solid white 1px;'>${data.loc}</th>
        //         <th style='border:solid white 1px;'>${data.org}</th>
        //         <th style='border:solid white 1px;'>${data.postal}</th>
        //         <th style='border:solid white 1px;'>${data.timezone}</th>
        //         <th style='border:solid white 1px;'>${data.readme}</th>
        //     </tr>
        // `; 
        // table += `</table>`;
        // document.getElementById("show").innerHTML = table;

        document.getElementById("ip").innerHTML = data.ip;
         document.getElementById("hostname").innerHTML = data.hostname;
         document.getElementById("city").innerHTML = data.city;
         document.getElementById("region").innerHTML = data.region;
         document.getElementById("country").innerHTML = data.country;
         document.getElementById("location").innerHTML = data.loc;
         document.getElementById("org").innerHTML = data.org;
         document.getElementById("postal").innerHTML = data.postal;
         document.getElementById("timezone").innerHTML = data.timezone;
         document.getElementById("readme").innerHTML = data.readme;

         const tabledata = document.getElementById("table");
         if(tabledata.style.display == "none")
         {
            tabledata.style.display = 'block';
         }
         else
         {
            tabledata.style.display = 'none';a
         }

    }
    catch(error)
    {
        console.log(error);
    }
    

}