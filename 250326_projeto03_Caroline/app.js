// Classe Aluno (Prototype)
class Aluno {
    constructor(nome, idade, curso, unidade, periodo) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
        this.unidade = unidade;
        this.periodo = periodo;
    }

    // Método clone (cópia superficial)
    clone() {
        return new Aluno(
            this.nome,
            this.idade,
            this.curso,
            this.unidade,
            this.periodo
        );
    }
}

// Classe GerenciadorAlunos (Singleton)
class GerenciadorAlunos {
    constructor() {
        if (GerenciadorAlunos.instance) {
            return GerenciadorAlunos.instance;
        }

        this.alunos = [];
        GerenciadorAlunos.instance = this;
    }

    adicionarAluno(aluno) {
        this.alunos.push(aluno);
    }

    listarAlunos() {
        console.log("📚 Lista de alunos matriculados:");
        this.alunos.forEach((aluno, index) => {
            console.log(
                `${index + 1}. Nome: ${aluno.nome}, Idade: ${aluno.idade}, Curso: ${aluno.curso}, Unidade: ${aluno.unidade}, Período: ${aluno.periodo}`
            );
        });
    }
}

// TESTE DO SISTEMA

// 1️⃣ Testando Singleton
const siga1 = new GerenciadorAlunos();
const siga2 = new GerenciadorAlunos();

console.log("Singleton funciona?", siga1 === siga2); // true

// 2️⃣ Criando Aluno Protótipo
const alunoPrototipo = new Aluno(
    "Aluno Base",
    0,
    "Análise e Desenvolvimento de Sistemas",
    "FATEC",
    "Noturno"
);

// 3️⃣ Clonando para novos alunos
const aluno1 = alunoPrototipo.clone();
aluno1.nome = "João";
aluno1.idade = 20;

const aluno2 = alunoPrototipo.clone();
aluno2.nome = "Maria";
aluno2.idade = 22;

// 4️⃣ Adicionando ao Singleton
siga1.adicionarAluno(aluno1);
siga1.adicionarAluno(aluno2);

// 5️⃣ Listando alunos
siga1.listarAlunos();

// 6️⃣ Verificando que o protótipo não foi alterado
console.log("\nProtótipo original:");
console.log(alunoPrototipo);