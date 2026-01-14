export function checkAuth() {
    const userId = localStorage.getItem("user_id");
    const username = localStorage.getItem("username");

    if (!userId || !username){
        window.location.href = "login.html";
    }

    return { 
        userId: Number(userId),
        username
    };
}