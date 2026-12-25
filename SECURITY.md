## Configuração de segurança (API)

Defina `JWT_SECRET` no ambiente antes de iniciar o servidor. Gere uma chave nova
com `openssl rand -hex 32` e guarde-a fora do Git. Não reutilize chaves antigas.
A troca de chave invalida tokens emitidos anteriormente. Nunca use senhas
nem dados clínicos reais no ambiente de desenvolvimento.

A API retorna somente os campos públicos da conta (não retorna senha nem hash).
As rotas de leitura, alteração e remoção por ID da conta são restritas ao
próprio fonoaudiólogo autenticado. A listagem de contas devolve somente a
própria conta; uma futura administração multiusuário exige papéis explícitos.

Se uma versão anterior foi implantada, revise registros de acesso, troque
a chave JWT e avalie a redefinição de credenciais que possam ter sido expostas.
