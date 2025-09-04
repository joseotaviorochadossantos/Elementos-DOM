
const botao = document.getElementById("estile");
const biografia = document.getElementById("bio");


botao.addEventListener("click", function () {

biografia.classList.toggle("muda");

  if (biografia.classList.contains("muda")) {
    botao.textContent = "Mudou kkkkkk";
  } else {
    botao.textContent = "COR NA BIO";
  }
});



const botaoImagens = document.getElementById("toggleImagens");
const containerImagens = document.getElementById("imagens");

botaoImagens.addEventListener("click", function () {
  if (containerImagens.style.display === "none") {
    containerImagens.style.display = "flex";
    botaoImagens.textContent = "SE APERTA VAI SUMIR AS FOTINHAS";
  } else {
    containerImagens.style.display = "none";
    botaoImagens.textContent = "Vai aparecer kkkkkkkkkk";
  }
});
