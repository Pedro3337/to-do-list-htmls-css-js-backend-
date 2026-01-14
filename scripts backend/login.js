import { loginUser } from "./api.js"

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById('form-login');

    form.addEventListener("submit", async (e) =>{
        e.preventDefault();

        const username = document.getElementById('nome').value;
        const password = document.getElementById("senha").value;

        const result = await loginUser(username, password);
        console.log(result);

        if (result.user_id) {
            alert("Login realizado com sucesso!");

            localStorage.setItem("user_id", result.user_id);
            localStorage.setItem("username",result.username);

            window.location.href = "gerenciador.html";
        }else{
            alert(result.error);
        }
    });
});
