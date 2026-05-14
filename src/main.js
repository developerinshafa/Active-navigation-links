const darkBtn = document.getElementById("darkBtn");
const body = document.body;
const header = document.getElementById("header");

let dark = false;

// DARK MODE (PROPER SEPARATION)
darkBtn.addEventListener("click", () => {

  dark = !dark;

  if (dark) {
    body.classList.remove("bg-blue-50");
    body.classList.add("bg-gray-900", "text-white");

    header.classList.remove("bg-white");
    header.classList.add("bg-gray-800", "text-white");

    darkBtn.innerText = "Light";
  } 
  else {
    body.classList.add("bg-blue-50");
    body.classList.remove("bg-gray-900", "text-white");

    header.classList.add("bg-white");
    header.classList.remove("bg-gray-800", "text-white");

    darkBtn.innerText = "Dark";
  }
});

// CART DEMO
let count = 0;
setInterval(() => {
  count++;
  document.getElementById("cartCount").innerText = count;
}, 3000);
