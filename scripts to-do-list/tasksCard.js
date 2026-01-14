import { getTasks } from "./tasksApi.js";
import { checkAuth } from "./auth.js";
import { deleteTask } from "./tasksApi.js";
import { updateTask } from "./tasksApi.js";

const modal = document.getElementById("modal");

const inputTitle = document.getElementById("title-input")
const inputDesc = document.getElementById("description-input")

let teskEmEdicao = null;

const botaoEditar = document.getElementById("editar");

document.addEventListener("DOMContentLoaded", async () => {
    const auth = checkAuth();

    const user_id = auth.userId;

    const container = document.getElementById("conteiner-card")

    const tasks = await getTasks(user_id);
    console.log(tasks);

    if (!Array.isArray(tasks)) {
        console.error("Erro ao carregar tarefas:", tasks);
        return;
    }

    tasks.forEach(task => {
        const div = document.createElement("div");
        const title = document.createElement("h2");
        title.innerText = task.title;
        div.classList.add("tesk-card");

        const remover = document.createElement("span");
        remover.innerHTML = "X";
        remover.classList.add("remover");

        remover.addEventListener('click', async (e) => {
            e.stopPropagation();
            await deleteTask(task.id);
            div.remove();
        })

        const agora = new Date();

        let dia = agora.getDate();
        let mes = agora.getMonth() + 1;
        let ano = agora.getFullYear();

        const data = document.createElement("p");
        data.innerText = `${dia}/${mes}/${ano}`;
        data.classList.add("pe")

        div.addEventListener('click', () => {
            teskEmEdicao = { task, title };
            inputTitle.value = task.title
            inputDesc.value = task.description
            modal.classList.add("ativo");
        })

        div.appendChild(title);
        div.appendChild(data);
        div.appendChild(remover);
        container.appendChild(div);
    });
});

botaoEditar.addEventListener('click', async () => {
    if (!teskEmEdicao) return;

    const newTitle = inputTitle.value;
    const newDescription = inputDesc.value;

    const updated = await updateTask(
        teskEmEdicao.task.id,
        newTitle,
        newDescription
    );

    teskEmEdicao.title.innerText = newTitle;
    teskEmEdicao.task.title = updated.title;
    teskEmEdicao.task.description = updated.description;

    teskEmEdicao = null;
    alert('Tarefa editada com sucesso!');
    modal.classList.remove("ativo");

})

modal.addEventListener("click", (e) => {
    if (e.target === modal){
        modal.classList.remove("ativo");
    }
});

document.getElementById("fechar").addEventListener("click", (e) => {
    e.stopPropagation();
    modal.classList.remove("ativo");
})