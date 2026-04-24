//1//

const acessos = [10,5,8,12,7]

for (let i = 0; i<acessos.length;i++){
    console.log(acessos[i])
}

let contador = 0

for(let i = 0;i<acessos.length;i++){
   contador++
}

console.log(contador)

//2//

function valor(preco){
    return preco * 0.8
}

console.log(valor(100))

//3//

const pessoa = {
    nome:"joao",
    idade:30,
    cidade:"porto alegra"
}

console.log("Usuário " + pessoa.nome + " mora em " +pessoa.cidade)

//4//

const pessoas = ["Lucas","Mariana","Pedro","Fernanda","Rafael"]

console.log(pessoas[0])
console.log(pessoas[4])

//5//



//6//

const numeros =[50,120,300,80,200,30]

for(let i = 0;i<numeros.length;i++){
    if(numeros[i]>100){
        console.log(numeros[i])
    }
}

//7//

function total(soma){
 return soma + soma
}
console.log(total(500,200,150,100))

8//

const alunos = [
 {nome:"Lucas",nota:6},
{nome:"Mariana",nota:9},
{nome:"Pedro",nota:7},
{nome:"Fernanda",nota:5}
]

for(let i = 0;i<alunos.length;i++){
    if(alunos[i].nota>=7){
        console.log(alunos[i].nome)
    }
}


9//



10//

const valores = [2,4,6,8]

let soma = 0

for (let i = 0;i<valores.length;i++)
{
 soma = valores[i] * valores[i]
}

console.log(soma)