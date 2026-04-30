function verificacao(email) {
    if (typeof email !== 'string') {
        throw new Error('O email deve ser uma string');
    }

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

module.exports = verificacao;