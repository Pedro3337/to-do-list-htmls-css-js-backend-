console.log("Username no to-do: ",localStorage.getItem("username"));

let menssagemNome = localStorage.getItem("username");

console.log(menssagemNome);
document.getElementById("menssagem").innerText = `Olá, ${menssagemNome}!`;
