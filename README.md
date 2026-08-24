# Planej.ai

## O que o projeto faz

O Planej.ai é uma aplicação de planejamento financeiro. A pessoa informa sua renda, seus gastos, suas dívidas e uma meta financeira. Ao final, a aplicação calcula quanto deve ser economizado por mês e gera um diagnóstico personalizado usando a API do Google Gemini.

## Como executar a aplicação

É necessário ter Node.js e pnpm instalados.

1. Instale as dependências:

   ```bash
   pnpm install
   ```

2. Crie o arquivo `.env.local` na raiz do projeto e informe sua chave da Gemini:

   ```env
   VITE_GEMINI_API_KEY=sua_chave_aqui
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   pnpm dev
   ```

4. Abra o endereço mostrado pelo Vite, normalmente `http://localhost:5173`.

## Tecnologias usadas

- React 19 com TypeScript
- Vite
- Tailwind CSS
- React Router
- Google Gemini API
- Lucide React para os ícones
- LocalStorage para salvar as simulações
- ESLint e Prettier para qualidade e formatação do código

## Melhoria implementada

O fluxo de insights da Gemini foi conectado à página de resultados. O card agora busca a análise, mostra um carregamento enquanto aguarda a resposta e exibe uma opção de tentar novamente quando ocorre um erro.

Também foi adicionado suporte a respostas JSON da Gemini, tratamento de respostas inválidas e novas tentativas automáticas para erros temporários da API. O arquivo de ambiente foi ajustado para `.env.local`, que é reconhecido pelo Vite.

## Como testar o fluxo principal

1. Execute `pnpm dev`.
2. Na tela inicial, preencha renda mensal, custos fixos, dívidas, nome da meta, custo da meta e prazo.
3. Clique em **Gerar simulação**.
4. Na página de resultados, confira os cards com os cálculos financeiros.
5. Aguarde o card **Insight Financeiro Personalizado** carregar a análise da Gemini.
6. Para validar os checks do projeto, execute:

   ```bash
   pnpm lint
   pnpm build
   ```

## O que aprendi durante o desafio

Aprendi a organizar um fluxo completo em React, passando dados do formulário para a página de resultados e persistindo simulações no LocalStorage. Também aprendi a integrar uma API de inteligência artificial, solicitar respostas em JSON, tratar falhas de rede e criar estados de carregamento, erro e nova tentativa para melhorar a experiência da pessoa usuária.

```

```
