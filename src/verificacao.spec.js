const verificacao = require('./verificacao'); 

describe('verificação', () => { 

    test('deve ser verdadeiro quando o email for válido', () => { 
        expect(verificacao('teste@example.com')).toBe(true);
    });

    test('deve ser falso quando o email for inválido', () => { 
        expect(verificacao('teste@example')).toBe(false);
    });
    
    test('deve retornar falso se o email estiver vazio', () => { 
        expect(verificacao('')).toBe(false);
    });
    
    test('deve gerar um erro se o valor informado não for uma string', () => {  
        expect(() => verificacao(123)).toThrow('O email deve ser uma string');
    });
    
    test('deve retornar falso se o email contiver espaços', () => { 
        expect(verificacao('teste @example.com')).toBe(false);
    });
});