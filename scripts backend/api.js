const URL = "http://127.0.0.1:5000";

export async function loginUser(username, password){

    const response = await fetch(`${URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({username, password})
    });

    return response.json();

}

export async function registerUser(username, password){

    const response = await fetch(`${URL}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({username, password})
    });

    return response.json();

}