const alunos = [
    { nome: "Gabriel", nota: 8 },
    { nome: "Alicia", nota: 7 },
    { nome: "Carlos", nota: 5 },
    { nome: "Marina", nota: 4 },
    { nome: "João", nota: 6 }
];

function alunosAprovados(listaAlunos) {
    return listaAlunos.filter(aluno => aluno.nota >= 6);
}

console.log(alunosAprovados(alunos));