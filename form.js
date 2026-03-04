document.getElementById("submit").addEventListener("click", function (event) {
    event.preventDefault(); // Prevent form submission

    let Name = document.getElementById("name").value;
    let Age = document.getElementById("age").value;
    let Email = document.getElementById("email").value;
    let Password = document.getElementById("password").value;
    let Results = document.getElementById("results");

    if (Name === "" || Age === "" || Email === "" || Password === "") {
        alert("Please fill in all fields.");
        return;
    }
    else if (Age < 0) {
        alert("Please enter a valid age.");
        return;
    }
    else if (Password.length < 8) {
        alert("Password must be at least 8 characters long.");
        return;
    }
    else if (!Email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }
    else if (Name.length < 3) {
        alert("Name must be at least 3 characters long.");
        return;
    }
    else {
        let maskedPassword = "*".repeat(Password.length);
        Results.innerHTML = "Name: " + Name + "<br>" +
            "Age: " + Age + "<br>" +
            "Email: " + Email + "<br>" +
            "Password: " + maskedPassword;
    }
});