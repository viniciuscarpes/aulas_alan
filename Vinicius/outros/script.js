function calcularMedia() {
    const Nota1 = Number(prompt("Digite a primeira nota:"))
    const Nota2 = Number(prompt("Digite a segunda nota:"))
    const Nota3 = Number(prompt("Digite a terceira nota:"))

    const media = (Nota1 + Nota2 + Nota3) /3

    document.getElementById("calcular").innerText = `A meida é ${media.toFixed(2)}`;
}