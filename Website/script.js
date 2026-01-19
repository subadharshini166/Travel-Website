document.addEventListener("DOMContentLoaded", () => {

    const user = document.getElementById("userIcon");
    const loginpage = document.querySelector(".loginpage");
    const loginBtn = document.getElementById("loginBtn");

    // Toggle login page
    user.addEventListener("click", () => {
        loginpage.classList.toggle("active");
    });

    // Login validation
    loginBtn.addEventListener("click", () => {
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("pass").value.trim();

        if (email === "" || password === "") {
            alert("Please fill in all details");
        } else {
            alert("You logged in successfully");
            loginPage.style.display = "none";
        }
    });

});