async function getdata(str) {
  const url = "https://dummyjson.com/users";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`${response.status}`);
    }
    const result = await response.json();
    const resultbox = document.getElementById("result");

    if (resultbox) {
      resultbox.innerHTML = "";

      result.users.forEach(element => {
        if (element.firstName.toLowerCase().includes(str.toLowerCase())) {
          resultbox.innerHTML += `<table>
            <tr>
              <th>${element.id}</th>
             <th>${element.firstName}</th>
              <th>${element.lastName}</th>
              <th>${element.age}</th>
              <th>${element.gender}</th>
            </tr>

         </table>`;

         if(str.length == 0){
          resultbox.style.display = "none";
          resultbox.innerHTML = "";
          location.reload();
        }
        }
        
      });
      
    }
  } catch (error) {
    console.log(error.message);
  }
  
}
