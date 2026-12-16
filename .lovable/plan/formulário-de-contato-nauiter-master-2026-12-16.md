# Formulário de contato — Nauiter Master

## Objetivo
Adicionar um formulário inspirado no Nyet Future à seção de contato do Nauiter Master, com mensagens enviadas ao proprietário deste projeto no email utilizado para entrar no Lovable. Preservar Lucy, os ícones sociais e os canais atuais, sem reativar vendas, preços ou mentorias.

## Referência confirmada
- O Nyet Future tem nome, email, assunto opcional, mensagem, botão de envio e avisos de resultado.
- Seu formulário usa títulos destacados, campos escuros, contornos discretos e organização vertical, com nome e email lado a lado em telas maiores.
- O código de referência salva mensagens privadas e chama a notificação ao proprietário do Lovable. Isso confirma a implementação, não a entrega real de emails naquele projeto.
- Aqui, a seção de contato contém botões e redes sociais, sem formulário. Há painel administrativo e não há tabela pública `contact_submissions`.
- Este projeto não tem domínio de envio configurado. A notificação exclusiva ao proprietário não exige esse domínio nem a escolha de um endereço.

## Etapas

### 1. Aparência e integração
- Inserir o formulário na seção de contato existente, mantendo ícones, Lucy e acesso aos projetos.
- Seguir a estrutura da referência, adaptada ao fundo escuro, violeta/ciano, transparências e animações suaves do Nauiter Master.
- Usar nome, email, assunto opcional e mensagem; limites iguais aos da referência: 100, 255, 150 e 2.000 caracteres, respectivamente.
- Nome e email lado a lado no desktop e empilhados no celular; botão de envio confortável para toque.
- Traduzir rótulos, instruções, validações e resultados em PT/EN pelo sistema de idiomas existente.
- Manter identificação clara dos campos, foco visível e avisos acessíveis de envio, sucesso e erro.

### 2. Armazenamento privado
- Criar `contact_submissions` para nome, email, assunto, mensagem, página de origem, classificação de spam e estado da notificação, além de identificação e data.
- Validar os dados no formulário e novamente no servidor antes de salvar.
- Permitir envio público pelo servidor, mas impedir leitura, alteração e exclusão por visitantes.
- Disponibilizar as mensagens em uma aba de contato no painel administrativo, da mais recente para a mais antiga, exclusivamente para administradores.

### 3. Email ao proprietário
- Após salvar uma mensagem legítima, enviar uma notificação de texto pelo Lovable ao proprietário deste projeto, no email de acesso à sua conta Lovable.
- Incluir os dados de contato e a mensagem; configurar a resposta para o email informado pelo visitante.
- Usar um assunto fixo identificando Nauiter Master e uma identificação por mensagem para evitar notificações repetidas.
- Desativar o botão enquanto o envio estiver em andamento e incluir o campo invisível antispam da referência.
- Se a notificação falhar, preservar a mensagem e informar que foi recebida, sem afirmar que o email chegou nem incentivar envio duplicado.
- Não enviar confirmação ao visitante, não criar listas de divulgação e não adicionar serviços externos.
- O Lovable limita notificações por hora no conjunto dos projetos do workspace; a cópia privada protege contra perda quando um email não é enviado.

### 4. Verificação e documentação
- Testar campos vazios, email inválido, espaços, limites de caracteres e o campo antispam.
- Conferir PT/EN no celular e desktop, navegação por teclado, estados de envio e ausência de rolagem horizontal.
- Fazer um envio de teste pelo formulário, confirmar a mensagem salva e confirmar o resultado real da notificação ao proprietário.
- Verificar que visitantes não conseguem ler mensagens e que o painel de administradores consegue listá-las.
- Remover apenas a mensagem de teste e verificar os erros de compilação após as alterações.
- Atualizar a documentação de contato e registrar as decisões técnicas sem alterar outras áreas do site.

## Detalhes técnicos
- Preservar a arquitetura atual Vite/React; não copiar as funções TanStack Start do projeto de referência.
- Criar uma função de servidor no Lovable Cloud para validação, gravação e `notifyOwner` com `@lovable.dev/email-js` versão 0.12.0 ou superior.
- Verificar a existência de `LOVABLE_API_KEY` antes de integrar o envio; se faltar, provisionar pelo mecanismo do Lovable, sem expor a chave no navegador.
- Aplicar políticas de acesso à nova tabela usando o papel administrativo existente, sem modificar políticas de tabelas não relacionadas.
- Não copiar a limitação de envios por email implementada na referência; usar validação, campo antispam e prevenção de cliques repetidos, sem criar limitação personalizada no servidor.
- Implantar a função alterada antes dos testes de entrega. Só considerar o email confirmado após resultado real de envio bem-sucedido.

## Critérios de conclusão
- Formulário consistente com a referência e com o visual do Nauiter Master nos dois idiomas.
- Mensagens salvas privadamente e consultáveis por administradores.
- Notificação ao proprietário comprovada por um envio de teste, ou bloqueio exato documentado caso o serviço não esteja disponível.
- Lucy, redes sociais e canais de contato preservados; nenhuma oferta comercial reintroduzida.
