 
let users = JSON.parse(localStorage.getItem("users")) || [];

function register() {
  let name = document.getElementById("regName").value.trim();
  let email = document.getElementById("regEmail").value.trim();
  let password = document.getElementById("regPassword").value.trim();

  if (!name || !email || !password) {
    Swal.fire("Error", "All fields are required!", "error");
    return;
  }

  if (!validateEmail(email)) {
    Swal.fire("Error", "Please enter a valid email!", "error");
    return;
  }

  let exist = users.find(u => u.email === email);
  if (exist) {
    Swal.fire("Oops!", "This email is already registered 🤓", "warning");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));

  Swal.fire({
    title: "Success!",
    text: "Registration successful 🎉",
    icon: "success",
    timer: 1500,
    showConfirmButton: false
  }).then(() => {
    window.location.href = "../index.html"; 
  });
}

function validateEmail(email) {
  let re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}
