const loginForm = document.getElementById("loginForm");
const createAccount = document.getElementById("createAccount");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email && password) {
        alert("Login realizado com sucesso! 🚀");
    }
});

createAccount.addEventListener("click", function() {
    alert("Área de criação de conta.");
});
