//Método de limpeza e calidação 

const email="       fiap@email.com      ";
const emailLimpo= email.trim(); //remove espaços (Início e fim)
console.log(emailLimpo);

//Validar: Verifica se o domínio é válido

if(emailLimpo.includes("@")){
    console.log("email válido")
}else{
    console.log("email inválido")
}

//Métodos de transformação de texto (split, toLowCase, Join)

const tituloArtigo= "Aprendendo Javascript RAIZ DEV";
//DEIXANDO O TEXTO EM MAIUSCULO OU MINUSCULO, toUpperCase toLowerCase
const texto1 = tituloArtigo.toLowerCase();
const text1= tituloArtigo.toUpperCase();
console.log(texto1);
console.log(text1);
//transforma um texto em array ou seja em uma lista
const texto2 = tituloArtigo.split(" ");
console.log(texto2);

//o join faz o inverso ele junta tudo em uma unica string
const texto3 = texto2.join("*");
console.log(texto3)

//metodo tofixed

const precoProduto = 199.99;
const desconto = 0.15; //15%
const precoFinal = precoProduto * (1 - desconto);
console.log(precoFinal);
console.log(`R$ ${precoFinal.toFixed(2)}`)






