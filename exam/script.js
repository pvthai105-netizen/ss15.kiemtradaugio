const form = document.querySelector("form");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("pass");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = emailInput.value;
  const password = passInput.value;
  const user = {
    email: email,
    password: password,
  };
  console.log("user:", user);
});
