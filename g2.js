const form = document.getElementById("formCadastro");
const checkbox = document.getElementById("aceite");
const erro = document.getElementById("erro");

form.addEventListener("submit", function(event){

if(!checkbox.checked){

event.preventDefault();

erro.innerText = "⚠️ Você precisa aceitar a Política de Privacidade para continuar.";
erro.style.color = "red";

}

else{

alert("Cadastro realizado com sucesso!");

}

});