// Selecionando os elementos
const formulario = document.getElementById("formulario");

const nome = document.getElementById("nome");
const cep = document.getElementById("cep");
const rua = document.getElementById("rua");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const estado = document.getElementById("estado");

const botaoLimpar = document.getElementById("limpar");



cep.addEventListener("blur", async () => {

  const valorCep = cep.value;


  if (valorCep.length !== 8) {
    alert("CEP inválido!");
    return;
  }

  try {

    
    const resposta = await fetch(`https://viacep.com.br/ws/${valorCep}/json/`);

  
    const dados = await resposta.json();

   
    if (dados.erro) {
      alert("CEP não encontrado!");
      return;
    }

   
    rua.value = dados.logradouro;
    bairro.value = dados.bairro;
    cidade.value = dados.localidade;
    estado.value = dados.uf;

  } catch (erro) {

    alert("Erro ao buscar o CEP.");

  }

});




formulario.addEventListener("submit", (event) => {

 
  event.preventDefault();

  
  const usuario = {
    nome: nome.value,
    cep: cep.value,
    rua: rua.value,
    bairro: bairro.value,
    cidade: cidade.value,
    estado: estado.value
  };

  
  localStorage.setItem("usuario", JSON.stringify(usuario));

  alert("Dados salvos com sucesso!");

});



window.addEventListener("load", () => {

 
  const dadosSalvos = localStorage.getItem("usuario");

 
  if (dadosSalvos) {

  
    const usuario = JSON.parse(dadosSalvos);

  
    nome.value = usuario.nome || "";
    cep.value = usuario.cep || "";
    rua.value = usuario.rua || "";
    bairro.value = usuario.bairro || "";
    cidade.value = usuario.cidade || "";
    estado.value = usuario.estado || "";

  }

});



botaoLimpar.addEventListener("click", () => {

  // Limpa os campos
  nome.value = "";
  cep.value = "";
  rua.value = "";
  bairro.value = "";
  cidade.value = "";
  estado.value = "";

  localStorage.removeItem("usuario");

  alert("Dados removidos!");

});