function somar(a, b) {
    return a + b;
  }
  
  function subtrair(a, b) {
    return a - b;
  }
  
  function multiplicar(a, b) {
    return a * b;
  }
  
  function dividir(a, b) {
    if (b === 0) {
      return "Erro: divisão por zero!";
    }
    return a / b;
  }
  
  
  console.log("Soma 1:", somar(10, 5));    
  console.log("Soma 2:", somar(7, 3));     
  
  console.log("Subtração 1:", subtrair(20, 4));  
  console.log("Subtração 2:", subtrair(9, 12)); 
  
  console.log("Multiplicação 1:", multiplicar(3, 4));  
  console.log("Multiplicação 2:", multiplicar(5, 6));  
  
  console.log("Divisão 1:", dividir(20, 4));   
  console.log("Divisão 2:", dividir(10, 0));    