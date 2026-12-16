// Esta função corre quando se carrega no botão
function mostrarTabuada() {

  // Lê o número escrito na caixa
  let numero = document.getElementById("numero").value;

  // Começa com o texto vazio
  let texto = "";

  // Ciclo for:
  //   let i = 1  -> o i começa em 1
  //   i <= 10    -> repete enquanto o i for menor ou igual a 10
  //   i++        -> soma 1 ao i no fim de cada volta
  for (let i = 1; i <= 10; i++) {
    texto = texto + numero + " x " + i + " = " + (numero * i) + "<br>";
  }

  // Mostra a tabuada na página
  document.getElementById("resultado").innerHTML = texto;
}
