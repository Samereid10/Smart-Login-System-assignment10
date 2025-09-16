 
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      window.location.href = "../index.html";
    } else {
      document.getElementById("welcomeMsg").innerText = `Welcome ${currentUser.name}`;
    }

    function logout() {
      Swal.fire({
        title: "Are you sure?",
        text: "You will be logged out.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Logout",
        cancelButtonText: "Cancel"
      }).then((result) => {
        if (result.isConfirmed) {
          localStorage.removeItem("currentUser");
          window.location.href = "../index.html";
        }
      });
    };