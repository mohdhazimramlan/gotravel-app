function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "" || password === "") {
        alert("Please fill in al fields!");
    } else {
        window.location.href="home.html";
    }
}