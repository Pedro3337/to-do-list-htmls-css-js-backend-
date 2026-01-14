export function createTaskCard(task){
    const card = document.createElement("div");
    card.className = "task-card";

    const title = document.createElement(h2);
    title.innerText = task.title;

    card.appendChild(title);

    return card;
}