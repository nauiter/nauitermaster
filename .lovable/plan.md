# Revisão geral do sistema — Nauiter Master (dez/2026)

## O que já está funcionando
- O site público (nauitermaster.com) está no ar, em português e inglês, no celular e no computador. A página aparece inteira, sem rolagem lateral e sem erros que travem o carregamento.
- Os 6 projetos, o GitHub, o e-mail e as redes sociais abrem corretamente.
- O endereço antigo (nauitermaster.lovable.app) leva automaticamente ao domínio oficial.
- O robots.txt, o sitemap, o llms.txt e a imagem de compartilhamento estão no ar.
- Não há alertas de monitoramento nem erros na última versão do site.

## Problemas encontrados e o que proponho

### 1. "www.nauitermaster.com" não abre (prioridade alta)
Quem digita o endereço com "www" não chega a lugar nenhum, porque esse endereço não está configurado.
- Ação: conectar o "www" ao site para ele levar ao endereço oficial. Isso depende de um ajuste no seu provedor de domínio, e eu passo o passo a passo.

### 2. Peças de terceiros com falhas de segurança conhecidas (prioridade alta)
A verificação encontrou atualizações de segurança pendentes em peças prontas que o site usa: a navegação entre páginas, a conexão com a assistente Lucy e o gráfico do painel.
- Ação: atualizar essas peças para versões corrigidas da mesma linha, sem mudar nada visível.
- Ação: tirar do pacote publicado as ferramentas usadas só em testes e na revisão ortográfica. Elas continuam disponíveis para os testes, e isso elimina parte dos alertas.
- Fica de fora: a ferramenta de validação de formulários. A correção dela exige uma mudança grande de versão, com risco de quebrar o login do painel. Fica registrada para depois.

### 3. Dados abertos ao público sem necessidade (prioridade média)
Três listas internas podem ser lidas por qualquer pessoa: os antigos valores de mentoria (desativados), as configurações do site e a base de conhecimento da Lucy. Nenhuma delas precisa ser pública: o painel lê essas listas com o seu login, e a Lucy lê pelo servidor.
- Ação: limitar a leitura dessas listas aos administradores. A Lucy continua funcionando normalmente.
- Depois: rodar uma nova verificação de segurança, já que a última é de 14/11.

### 4. Ícone da aba do navegador guardado fora do site (prioridade média)
Se o arquivo externo sair do ar, o ícone some. Também falta o ícone usado quando alguém salva o site na tela inicial do celular.
- Ação: trazer o ícone para dentro do site e adicionar o ícone para celular.

### 5. Pequenos ajustes de qualidade (prioridade baixa)
- As imagens que ainda não apareceram na tela ficam sem endereço e são contadas como "quebradas" por ferramentas de auditoria. Ação: usar uma imagem leve de espera até elas aparecerem.
- Uma regra de proteção do site bloqueia um aviso interno da plataforma no site publicado. Isso não afeta o visitante. Ação: investigar e, se for seguro, deixar passar só o necessário.
- Atualizar a data do mapa do site para a data desta revisão.

### 6. Pendências que dependem de você (sem mudança agora)
- Conectar o Google Search Console.
- Decidir sobre o guia "o que é engenharia de prompt".

## Como vou conferir
- Abrir o site no celular, no tablet e no computador: as páginas em português e inglês, a conversa com a Lucy, o login do painel e os links dos projetos.
- Rodar de novo a verificação de segurança e a de peças de terceiros, e conferir se os alertas caíram.

## Detalhes técnicos
- Atualizar dependências: `@supabase/supabase-js` (para a versão mais recente da 2.x, que traz ws >= 8.23), `react-router-dom` (para a 6.30.x mais recente, mantendo a v6; as correções que só existem na v7 ficam registradas) e `recharts` (2.x mais recente, com lodash corrigido). Mover `cspell` e `@playwright/test` para devDependencies. Não migrar o zod para a v4.
- Migração de RLS: remover as políticas `USING (true)` de SELECT em `mentorship_tiers`, `site_settings` e `lucy_knowledge` e criar SELECT para `authenticated` com `has_role(auth.uid(),'admin')`. O edge function `lucy-chat` usa a service role, então não é afetado. `MentorshipSection.tsx` não está renderizado.
- Favicon: baixar para `public/favicon.png` e criar `apple-touch-icon.png` (180 px), depois atualizar os `<link>` no `index.html`.
- `LazyImage`: usar um placeholder transparente (data URI) em vez de `src` indefinido enquanto a imagem não entra na tela.
- CSP: investigar o bloqueio do script `data:` no site publicado e não afrouxar `script-src` sem confirmar a origem.
- Domínio www: adicionar `www.nauitermaster.com` em Project Settings → Domains (registro A 185.158.133.1) e redirecionar para o domínio raiz.
- Sem `manualChunks` no Vite (regra do projeto).
