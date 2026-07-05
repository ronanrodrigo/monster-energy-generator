# Skill: Commit Convention

## Descrição

Formatar mensagens de commit seguindo Conventional Commits.

## Formato

```
<tipo>(<escopo>): <descrição>

[corpo opcional]

[footer opcional]
```

## Tipos

| Tipo | Descrição |
|------|-----------|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Documentação |
| `style` | Formatação (não afeta lógica) |
| `refactor` | Refatoração sem mudança de comportamento |
| `test` | Adição/correção de testes |
| `chore` | Tarefas de manutenção |
| `perf` | Melhoria de performance |
| `ci` | Mudanças em CI/CD |
| `build` | Sistema de build |
| `revert` | Reverter commit anterior |

## Exemplos

```
feat(auth): adicionar login com OAuth2
fix(api): corrigir timeout na busca de usuarios
docs(readme): atualizar instrucoes de instalacao
refactor(core): extrair servico de validacao
```

## Regras

- Descrição em imperativo (adicionar, não adicionado)
- Máximo 72 caracteres na primeira linha
- Escopo opcional, mas recomendado
- Breaking changes: `feat!: mudanca radical` ou `BREAKING CHANGE:` no footer
