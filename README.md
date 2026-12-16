# Casa São Domingos Sávio — Jogos Beneficentes (Next.js)

Front-end em **Next.js (App Router) + TypeScript**, organizado em camadas seguindo os princípios **SOLID**.
Projeto demonstrativo: não há API, banco, autenticação nem cobrança Pix reais. Rifas e vaquinhas criadas pelo usuário ficam salvas no `localStorage` do navegador.

## Executar
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build && npm start
```
Requer Node.js 18.18+ (recomendado 20+).

## Arquitetura

```
src/
├─ app/            Roteamento do Next.js. Páginas finas: chamam um caso de uso e renderizam uma View.
├─ presentation/   UI: components/, features/<área>/, hooks/, styles/
├─ application/    Casos de uso (1 classe = 1 ação) e serviços de aplicação
├─ domain/         Entidades, regras puras, validadores e CONTRATOS (interfaces)
├─ infrastructure/ Implementações concretas (repositórios) + container.ts (injeção de dependência)
└─ shared/lib/     Utilitários sem regra de negócio
```

Regra de dependência: `app → presentation → application → domain` e `infrastructure → domain`.
O `domain` não importa nada de React, Next ou storage.

## Onde cada princípio aparece

| Princípio | Aplicação no projeto |
|---|---|
| **S** — Responsabilidade única | Um caso de uso por ação (`submit-donation`, `list-raffles`…); hooks separados por assunto (`use-number-selection`, `use-participant-form`, `use-checkout`); componentes de tela só montam UI. |
| **O** — Aberto/fechado | Novo item de menu em `nav-items.ts`; novo tipo de participação em `participationTypeLabel` + um novo caso de uso, sem alterar os existentes; cards da Home vêm de listas de dados. |
| **L** — Substituição de Liskov | `InMemoryRaffleRepository` pode ser trocado por um `HttpRaffleRepository` sem alterar casos de uso ou telas (ambos cumprem `RaffleRepository`, retornando `Promise`). |
| **I** — Segregação de interfaces | `ParticipationWriter` e `ParticipationReader` são separadas: quem só grava não depende da leitura. Repositórios de rifa e bingo são contratos distintos. |
| **D** — Inversão de dependência | Casos de uso recebem interfaces no construtor; somente `infrastructure/container.ts` conhece as classes concretas. |

## Server × Client Components
- Server: `app/*/page.tsx`, `HomeView`, `RafflesView`, `RaffleCard`, `BingoView`, `Footer`.
- Client (`'use client'`): telas com estado/interação — `RaffleDetails`, `BingoDetails`, `FundraisingView`, `PaymentView`, `Header`.

## Como ligar a API real
1. Crie `src/infrastructure/repositories/http-raffle-repository.ts` implementando `RaffleRepository` (use `process.env.NEXT_PUBLIC_API_URL`).
2. Troque a instância em `src/infrastructure/container.ts`.
Nenhum outro arquivo precisa mudar. Para pagamento real, crie um `PaymentGateway` no domínio e um caso de uso `CreatePixCharge`.


## Rifas e vaquinhas (cadastro, listagem e contribuição)

| Rota | O que faz |
|---|---|
| `/rifas` | Listagem dinâmica + botão **Criar nova rifa** |
| `/rifas/nova` | Formulário de cadastro (título, imagem, descrição, prêmio e detalhes, valor, nº de números, encerramento, sorteio, contato) |
| `/rifas/[id]` | Detalhes e escolha de números |
| `/vaquinha` | Listagem dinâmica + botão **Criar vaquinha** |
| `/vaquinha/nova` | Formulário de cadastro (nome, imagem, descrição, finalidade, meta, encerramento) |
| `/vaquinha/[id]` | Tela de contribuição da vaquinha escolhida (a antiga tela "Vaquinha solidária" virou a vaquinha `vaquinha-solidaria`) |
| `/pagamento` | Resumo + campanha escolhida + botão **Gerar pagamento Pix** |

- **Persistência:** `LocalStorageRaffleRepository` e `LocalStorageFundraiserRepository` (chaves `jb:raffles:v1` e `jb:fundraisers:v1`). Para usar uma API, troque-os no `container.ts`; telas e casos de uso não mudam.
- **Imagens:** reduzidas no navegador (máx. 1200 px, JPEG) antes de salvar. Sem imagem, usa-se uma imagem padrão do projeto.
- **Validação:** regras em `domain/validators`, aplicadas pelos casos de uso `CreateRaffle`/`CreateFundraiser` (erros aparecem por campo).
- **Rifa/vaquinha encerrada** (data passada): selo "Encerrada" e participação bloqueada.

## Pagamento — o que ainda depende de serviços externos
O front-end está pronto (`PaymentGateway` → `HttpPaymentGateway` → `POST /api/payments`), mas **não há cobrança real**:
1. Escolher um provedor Pix e obter credenciais; definir `PAYMENT_PROVIDER` e `PAYMENT_API_KEY` em `.env.local` (somente servidor).
2. Implementar o adaptador em `src/app/api/payments/route.ts` (hoje responde 501 e a tela mostra "pagamento ainda não configurado").
3. Criar um webhook de confirmação e um backend/banco para atualizar **arrecadado** e **números vendidos** — hoje esses valores não mudam após uma contribuição.
4. Para reserva de números sem conflito entre pessoas, é necessário backend (ver recomendação de Redis/fila).
