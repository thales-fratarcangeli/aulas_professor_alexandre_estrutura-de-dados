function factorial(n) {
  const inicio = performance.now();

  function fatorialRecursivo(num) {
    if (num === 0) return 1;
    return num * fatorialRecursivo(num - 1);
  }

  const resultado = fatorialRecursivo(n);

  const fim = performance.now();

  const tempoGasto = fim - inicio;

  const memoriaPilhaMB = (n * 4) / (1024 * 1024);

  let memoriaTotalMB = "N/A";
  if (typeof process !== "undefined" && process.memoryUsage()) {
    memoriaTotalMB = process.memoryUsage().heapUsed / 1024 / 1024;
  }

  console.clear();
  console.log("--- Análise de Complexidade Recursiva O(n!)---");
  console.log("Tamanho da entrada: ", n);
  console.log("Resultado do Fatorial: ", resultado);
  console.log("Tempo de execução: ", tempoGasto.toFixed(6), "ms");
  console.log(
    "Memória estimada da pilha de chamadas: ",
    memoriaPilhaMB + " MB",
  );
  console.log(
    "Memória total usada pelo processo: ",
    typeof memoriaTotalMB === "number"
      ? memoriaTotalMB.toFixed(2) + " MB"
      : memoriaTotalMB
  );
}

const numero = 5000
factorial(numero)
