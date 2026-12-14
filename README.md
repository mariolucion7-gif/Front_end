# Casa São Domingos Sávio — Jogos Beneficentes (Next.js)

Front-end em **Next.js (App Router) + TypeScript**, organizado em camadas seguindo os princípios **SOLID**.
Projeto demonstrativo: não há API, banco, autenticação nem cobrança Pix reais.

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
