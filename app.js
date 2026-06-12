const express = require('express');
const cors = require('cors');

const controllerFilmes = require("./controller/controllerFilmes.js");

const app = express();

app.use((request, response, next) => {
    //libera a API para receber requisições de qualquer origem (*) (domínio)
    response.header('Access-Control-Allow-Origin', '*');
    //libera os verbos (métodos) da API (GET)
    response.header('Access-Control-Allow-Methods', 'GET');
    
    app.use(cors());
    next();
});


//Endpoint -> coletar um filme pelo nome ou sinopse
app.get('/v1/controle-filmes/filtro/filme', cors(), async function (request, response) {
    //consulta
    let nomeFilme = request.query.nome;
    let dadosFilmes = await controllerFilmes.controllerGetByNameOrSinopse(nomeFilme);
    
    //resposta
    response.status(dadosFilmes.status_code);
    response.json(dadosFilmes);
});


//Endpoint -> coletar todos os filmes do Database
app.get('/v1/controle-filmes/filme', cors(), async function (request, response) {
    //consulta
    let dadosFilmes = await controllerFilmes.controllerGetMovies();
    //resposta
    response.status(dadosFilmes.status_code);
    response.json(dadosFilmes);
});

//Endpoint -> coletar filmes po ID
app.get('/v1/controle-filmes/filme/:id', cors(), async function(request, response) {
    //consulta
    let idFilme = request.params.id;
    let dadosFilme = await controllerFilmes.controllerGetMovieById(idFilme);
    //resposta
    response.status(dadosFilme.status_code);
    response.json(dadosFilme);
});

// Inicia a API na porta 8080
app.listen(8080, function () {
    console.log("Servidor aguardando requisições na porta 8080.");
});