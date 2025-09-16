
    let users = JSON.parse(localStorage.getItem("users")) || [];
    function login() {
      let email = document.getElementById("loginEmail").value.trim();
      let password = document.getElementById("loginPassword").value.trim();

      if (!email || !password) {
        Swal.fire("Error", "All fields are required!", "error");
        return;
      }

      let user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        Swal.fire("Error", "Invalid email or password!", "error");
        return;
      }

      localStorage.setItem("currentUser", JSON.stringify(user));

      Swal.fire({
        title: "Welcome!",
        text: `Hello ${user.name} 👋`,
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      }).then(() => {
        window.location.href = "../register/register.html";
      });
    }

    window.onload = () => {
      let savedUser = JSON.parse(localStorage.getItem("currentUser"));
      if (savedUser) {
        window.location.href = "../register/register.html";
      }
    };