function validaCadastro(user, password) {
    if (user === 'gabriel@gmail.com' && password === '123') return true;
    else return false;
}

module.exports = validaCadastro