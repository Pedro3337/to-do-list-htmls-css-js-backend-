import { checkAuth } from "./auth.js";
import { createTaskCard } from "./tasksUi.js";
import { createTask, getTasks } from "./tasksApi.js";

const auth = checkAuth();

const userId = auth.userId;
const username = auth.username;

document.getElementById("menssagem").innerText = `Olá, ${username}!`;

//const conteiner = document.getElementById("conteiner-card");

/*
const task = await getTasks(userId);
task.forEach(task => {
    conteiner.appendChild(createTaskCard(task));
})
*/

document.getElementById("botao-adicionar").addEventListener('click', async () =>{
    const title = document.getElementById("input-titulo").value;
    const descricao = document.getElementById("input-tarefa").value;

    if (title.value === "" || descricao.value === ""){
        alert("Preencha tudo!");
        return;
    }

    await createTask(userId, title, descricao);
    alert("Tarefa adicionada com sucesso!");

    title.value = "";
    descricao.value = "";

});