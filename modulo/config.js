const MESSAGE_SUCCESS_GET = { status: true, status_code: 200, message: "Dados obtidos com sucesso." };

const MESSAGE_SUCCESS_GET_NOT_FOUND = { status: true, status_code: 200, message: "Nenhum dado encontrado." };

const MESSAGE_ERROR_GET = { status: false, status_code: 500, message: "Não foi possível obter os dados." };

const MESSAGE_ERROR_INVALID_NAME = { status: false, status_code: 400, message: "sintaxe inválida" };

const MESSAGE_ERROR_NAME_NOT_FOUND = { status: false, status_code: 200, message: "Nome ou descrição do filme não encontrado" };

const MESSAGE_ERROR_INVALID_ID = { status: false, status_code: 400, message: "ID inválido" };

const MESSAGE_ERROR_ID_NOT_FOUND = { status: false, status_code: 404, message: "ID não encontrado" };

module.exports = {
    MESSAGE_SUCCESS_GET,
    MESSAGE_SUCCESS_GET_NOT_FOUND,
    MESSAGE_ERROR_GET,
    MESSAGE_ERROR_INVALID_NAME,
    MESSAGE_ERROR_NAME_NOT_FOUND,
    MESSAGE_ERROR_INVALID_ID,
    MESSAGE_ERROR_ID_NOT_FOUND
}
