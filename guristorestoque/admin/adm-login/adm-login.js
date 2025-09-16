function fazerLogin(event) {
    event.preventDefault();

    const usuario = document.getElementById("username").value.trim();
    const senha = document.getElementById("password").value.trim();

    if (usuario === "" || senha === "") {
        alert("⚠️ Preencha usuário e senha para continuar!");
        return false;
    }

    
    window.location.href = "../admin.html"; 
}
