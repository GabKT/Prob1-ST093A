import fs from 'fs';
try {
    const arquivo = fs.readFileSync("prob1k.txt", "utf8");
    var linhas = arquivo.split(/\r?\n/);
    linhas = linhas.filter(linha => linha != '');
    var realizadas=[];
    var restantes=[];
    for(let i = 1; i<linhas.length; i++){
        restantes.push(linhas[i].split(':')[0]);
    }
    for(let i=1; i<linhas.length; i++){
        if (linhas[i].endsWith(':')) {
            let novo = linhas[i].split(':')[0].trim();
            realizadas.push(novo);
            restantes = restantes.filter(d => !d.includes(novo));
        }
    }
    var count = 1;
    while(restantes.length != 0){
        var realizadasNesseSemestre = [];
        for(let i=1; i<linhas.length; i++){
            let aux = linhas[i].split(':');
            let prereq = aux[1].split(',');
            
            if (prereq.length > realizadas.length){
                continue;
            }
            if(!estaIncluso(prereq, realizadas)){
                continue;
            }
            if(!realizadas.includes(aux[0])){
                realizadasNesseSemestre.push(aux[0]);
            }
        }
        realizadas.push(...realizadasNesseSemestre);
        restantes = restantes.filter(elem => !realizadasNesseSemestre.includes(elem));
        count++;
    }
    console.log("count: " + count)

} catch (error) {
    console.error("Deu ruim piá: ", error);
}
function estaIncluso(arrA, arrB) {
    return arrA.every(elem => arrB.includes(elem));
}