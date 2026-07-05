# Regras do Projeto

## Convenções de Código

### Nomenclatura
- Variáveis e funções: `camelCase` (JS/TS), `snake_case` (Python/Go)
- Classes: `PascalCase`
- Constantes: `UPPER_SNAKE_CASE`
- Arquivos: `kebab-case`

### Estrutura de Pastas
- `/src` - Código fonte
- `/tests` - Testes
- `/docs` - Documentação
- `/scripts` - Scripts de utilidade

### Git
- Commits seguem Conventional Commits
- Branches: `feature/`, `fix/`, `chore/`
- PRs com descrição clara

## Segurança

- Nunca committar secrets
- Usar variáveis de ambiente
- Validar toda entrada do usuário
- Dependencies atualizadas

## Performance

- Lazy loading quando possível
- Cache adequado
- Queries otimizadas
- Medir antes de otimizar

## Testes

> A convenção detalhada por stack vive em
> [`agents/devoto/TESTING.md`](../agents/devoto/TESTING.md).

- **Stack padrão para projetos Next.js**: Vitest + React Testing
  Library + jsdom + `@vitest/coverage-v8`. Para scripts Node CLI:
  ambiente `node` override via `environmentMatchGlobs`.
- **Cobertura** focada em código determinístico (`src/lib/**` +
  componentes interativos críticos). Threshold típico:
  **70 % lines/functions/statements, 60 % branches** —
  `coverage.include` deve listar **apenas** os arquivos com teste.
- **Testes colados** ao arquivo testado (`*.test.ts`/`*.spec.ts`).
  Integração em `scripts/` ganha suíte própria.
- **Setup global** em `src/test/setup-dom.ts` (jsdom) — registra
  matchers `jest-dom`, mocka `next/link` e `next/navigation`,
  garante `matchMedia`.
- **CI** requer `.github/workflows/test.yml` que rode
  `pnpm test:coverage` em todo push e em PR para `main`. Lockfile
  congelado com `--frozen-lockfile`. Falha do gate de cobertura
  impede merge.
- Mínimo 80% cobertura geral (regra global); pode ser exceção
  pontual por projeto enquanto o threshold do Vitest fica em 70 %
  na lib determinística.
- Testes unitários para lógica
- Testes de integração para APIs
- Testes E2E para fluxos críticos

## Skills e Agentes

O memoteca usa uma estrutura local para skills e agentes:

### Estrutura

```
memoteca/
├── .memoteca/                  # Conteúdo agnóstico de plataforma
│   ├── agents/                 # Agentes
│   │   └── <nome>.md           # Agente (arquivo único)
│   ├── skills/                 # Skills
│   │   └── <nome>.md           # Skill (arquivo único)
│   ├── rules/                  # Regras
│   ├── memories/               # Memórias
│   ├── tasks/                  # Templates de tarefas
│   ├── projects/               # Projetos
│   └── wiki/                   # Base de conhecimento
└── .opencode/                  # Wrappers que o OpenCode carrega
    ├── agent/
    │   └── <nome>.md           # Wrapper do agente → importa @.memoteca/agents/<nome>
    └── skills/
        └── <nome>/
            └── SKILL.md        # Wrapper da skill → importa @.memoteca/skills/<nome>
```

### Regras

- Conteúdo real fica em `.memoteca/` (agents, skills, rules, etc.), sempre arquivos flat
- Wrappers em `.opencode/` são finos — apenas frontmatter + import via `@`
- Use `@.memoteca/agents/<nome>` para importar agentes
- Use `@.memoteca/skills/<nome>` para importar skills
- **Nunca** colocar conteúdo diretamente em `.opencode/` — apenas wrappers
