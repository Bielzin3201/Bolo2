const validaCadastro = require('./function');

test('Teste Cadastro', () => {
    expect(validaCadastro('gabriel@gmail.com', '123')).toBe(true);
});