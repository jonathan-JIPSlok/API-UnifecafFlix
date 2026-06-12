const { PrismaMariaDb } =  require("@prisma/adapter-mariadb");
const { PrismaClient } = require("@prisma/client");

// faz carregar as variáveis de ambiente do arquivo .env para o process.env do Node
require('dotenv').config();

//Configurando o adaptador MariaDB
const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    port: process.env.DATABASE_PORT,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
});

//Instanciando o Prisma Client com o adaptador MariaDB
const prisma = new PrismaClient({ adapter });

//Função para selecionar todos os filmes
const getMovies = async function () {

    let sql_command = "select * from tbl_filmesunifecafflix order by id desc";

    //Executa o comando SQL no DB
    let filmes = await prisma.$queryRawUnsafe(sql_command);

    if (filmes.length >= 0) {
        return filmes;
    } else {
        return false;
    }
}

// Função para selecionar um filme pelo nome ou sinopse
const getMovieByNameOrSinopse = async function(movieName) {
    let sql_command = `Select * from tbl_filmesunifecafflix where nome like '%${movieName}%' or sinopse like '%${movieName}%'`;

    let filmes = await prisma.$queryRawUnsafe(sql_command);

    if (filmes.length >= 0) {
        return filmes;
    } else {
        return false;
    }
}

const getMovieById = async function(idMovie) {
    let sql_command = "select * from tbl_filmesunifecafflix where id = " + idMovie;

    let filme = await prisma.$queryRawUnsafe(sql_command);

    //faz as verificações para retornar o filme encontrado, um array vazio ou false
    if (filme.length >= 0) {
        return filme;
    } else {
        return false;
    }
}

module.exports = {
    getMovies,
    getMovieByNameOrSinopse,
    getMovieById
};