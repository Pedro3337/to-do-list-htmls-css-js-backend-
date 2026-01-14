import { registerUser } from "./api.js";

const form = document.getElementById("form-cadastro");

form.addEventListener("submit", async(e) => {
    e.preventDefault();

    const username = document.getElementById('nome').value;
    const password = document.getElementById("senha").value;

    const result = await registerUser(username, password);

    if (result.message) {
        alert("Usuário cadastrado com sucesso!");
        window.location.href = "login.html";
    }else {
        alert(result.error);
    }
})