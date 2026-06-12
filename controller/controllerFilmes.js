//importando o DAO dos filmes
const filmesDAO = require('../model/DAO/filmes.js');

const responsesMessages = require("../modulo/config.js");

//Retorna todos os filmes
const controllerGetMovies = async function () {
    
    //Coleta os filmes no DB
    let filmes = await filmesDAO.getMovies();

    //Resposta para o endpoint
    let response;

    if (filmes.length > 0) {
        // Resposta de sucesso
        response = responsesMessages.MESSAGE_SUCCESS_GET;
        response.filmes = filmes;
        return response;
    } else if (filmes.length == 0) {
        // resposta de sucesso, porém sem dados para retornar
        response = responsesMessages.MESSAGE_SUCCESS_GET_NOT_FOUND;
        response.filmes = filmes;
        return response;
    } else {
        // resposta de erro
        response = responsesMessages.MESSAGE_ERROR_GET;
        return response;
    }
}


const controllerGetByNameOrSinopse = async function (movieName) {
    
    // verificação se o nome ou sinopse do filme é válido
    if (movieName == "" || movieName == undefined || movieName == null) {
        return responsesMessages.MESSAGE_ERROR_INVALID_NAME;
    } else {
        //Coleta os filmes no DB pelo nome
        let filmes = await filmesDAO.getMovieByNameOrSinopse(movieName);

        let response;

        if (filmes.length > 0) {
            response = responsesMessages.MESSAGE_SUCCESS_GET;
            response.filmes = filmes;
            return response;
        } else if (filmes.length == 0) {
            response = responsesMessages.MESSAGE_ERROR_NAME_NOT_FOUND;
            response.filmes = filmes;
            return response;
        } else {
            response = responsesMessages.MESSAGE_ERROR_GET;
            return response;
        }
    }

}

const controllerGetMovieById = async function(idMovie) {

    // vericação se o ID do filme é válido
    if (isNaN(idMovie) || idMovie <= 0) {
        return responsesMessages.MESSAGE_ERROR_INVALID_ID;
    } else {
        let filme = await filmesDAO.getMovieById(idMovie);

        let response;

        // resposta para o endpoint
        if (filme.length > 0) { //sucesso
            response = responsesMessages.MESSAGE_SUCCESS_GET;
            response.filmes = filme;
            return response;
        } else if (filme.length == 0) { //ID não encontrado
            response = responsesMessages.MESSAGE_ERROR_ID_NOT_FOUND;
            response.filmes = filme;
            return response;
        } else { //erro
            response = responsesMessages.MESSAGE_ERROR_GET;
            return response;
        }
    }
}

module.exports = {
    controllerGetMovies,
    controllerGetByNameOrSinopse,
    controllerGetMovieById
}