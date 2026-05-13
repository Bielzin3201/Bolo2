const validaLogin = require('./function');

test('Teste LOGIN', () => {
    expect(validaLogin('gabriel', '123')).toBe(true);
});