let signupform = document.getElementById("signupform");

if (signupform) {

signupform.addEventListener("submit", function(event) {
    event.preventDefault();

    let Name = document.getElementById("Name").value;
    let Email = document.getElementById("Email").value;
    let Password = document.getElementById("Password").value;
    

    let user = {
        name: Name,
        email: Email,
        password: Password
    };

    localStorage.setItem("signupUser", JSON.stringify(user));

    alert("Signup Successful!");
     window.location.href = "login.html";
});
}

let loginform = document.getElementById("loginform");

if (loginform) {

loginform.addEventListener("submit", function(event) {
    event.preventDefault();

    let Email = document.getElementById("email").value;
    let Password = document.getElementById("password").value;

    let user = JSON.parse(localStorage.getItem("signupUser"));

    if (user && Email === user.email && Password === user.password) {

        alert("Login Successful!");
        window.location.href = "index.html";

    } else {

        alert("Invalid email or password!");

    }
});
}

let heading = document.getElementById("welcomeMessage");

if (heading) {
    let user = JSON.parse(localStorage.getItem("user"));
    
    if(user){
        heading.innerHTML = "Welcome " + user.name + "!"; }
}