const URL = "http://127.0.0.1:5000";

export async function createTask(user_id, title, description) {
  const res = await fetch(`${URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, title, description })
  });

  return res.json();
}

export async function getTasks(user_id) {
  const res = await fetch(`${URL}/tasks/${user_id}`);
  return res.json();
}

export async function deleteTask(taskId) {
  const res = await fetch(`${URL}/tasks/${taskId}`, {
    method: "DELETE"
  });

  return res.json();

}

export async function updateTask(taskId, title, description) {
  const res = await fetch (`${URL}/tasks/${taskId}`,{
    method: "put",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({title, description})
  })

  return res.json();
}