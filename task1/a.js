
const input = document.getElementById("input");

input.addEventListener("input", getdata);

async function getdata() {
  const url = "https://dummyjson.com/users";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`${response.status}`);
    }

    const result = await response.json(); // has { users: [...] }
    console.log(result);

    const searchText = input.value.toLowerCase();
    const resultbox = document.getElementById("result");

    if (resultbox) {
      // Filter users whose firstName contains search text
      const matches = result.users.filter(user =>
        user.firstName.toLowerCase().includes(searchText)
      );

      // Show only matched first names
      resultbox.innerHTML = matches
        .map(user => `<h2>${user.firstName}</h2>`)
        .join("");
    }
  } catch (error) {
    console.log(error.message);
  }
}



// const input = document.getElementById("input");

// input.addEventListener("input", getdata);

// async function getdata() {
//   const url = "https://dummyjson.com/users";
//   try {
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`${response.status}`);
//     }

//     const result = await response.json();
//     const searchdata = input.value.toLowerCase();
//     const resultbox = document.getElementById("result");

//     if (resultbox) {
//       resultbox.innerHTML = ""; // clear previous results

//       result.users.forEach(user => {
//         if (user.firstName.toLowerCase().includes(searchdata)) {
//           resultbox.innerHTML += `<h2>${user.firstName}</h2>`;
//           console.log(user.firstName, user); // logs name + full user object
//         }
//       });
//     }
//   } catch (error) {
//     console.log(error.message);
//   }
// }

