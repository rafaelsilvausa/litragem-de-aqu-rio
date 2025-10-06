function calcular() {
  // Pegando os valores e convertendo para número
  let altura = Number(document.getElementById('altura').value);
  let largura = Number(document.getElementById('largura').value);
  let comprimento = Number(document.getElementById('comprimento').value);

  // Verificando se os valores são válidos
  if (isNaN(altura) || isNaN(largura) || isNaN(comprimento)) {
    alert("Por favor, preencha todos os campos com valores válidos.");
    return;
  }

  // Cálculo
  const litrosTotais = (comprimento * largura * altura) / 1000;
  const litrosUteis = litrosTotais * 0.85;

  // Mostrando o resultado em um input (id="Resultado")
  document.getElementById("resultado").value = litrosTotais.toFixed(2);


  // Se quiser mostrar também o útil (opcional)
  // document.getElementById('ResultadoUtil').value = litrosUteis.toFixed(2);
}
