function verificarVelocidade(velocidade) {
    if (velocidade <= 80) {
        return "Velocidade OK";
    } else if (velocidade > 80 && velocidade <= 90) {
        return "Multa Leve"; 
    } else {
        return "Multa Gravíssima!";
    }
}

// Testes do Radar
console.log(verificarVelocidade(75));  
console.log(verificarVelocidade(85));  
console.log(verificarVelocidade(110));
