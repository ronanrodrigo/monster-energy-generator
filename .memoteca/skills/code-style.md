# Skill: Code Style Guide

## Linguagens

### JavaScript/TypeScript

```javascript
// Prefira const sobre let
const x = 10;

// Use arrow functions para callbacks
const items = list.map(item => item.name);

// Template literals sobre concatenação
const msg = `Olá, ${name}`;

// Destructuring quando apropriado
const { id, name } = user;
const [first, ...rest] = array;
```

### Python

```python
# Type hints em funções
def process(data: list[str]) -> dict[str, int]:
    ...

# f-strings sobre .format()
msg = f"Olá, {name}"

# Context managers
with open("file.txt") as f:
    content = f.read()
```

### Go

```go
// Error handling explícito
result, err := doSomething()
if err != nil {
    return fmt.Errorf("falha: %w", err)
}

// Interfaces pequenas
type Reader interface {
    Read(p []byte) (n int, err error)
}
```

## Regras Gerais

- Indentação consistente (2 espaços ou tabs, nunca misturar)
- Max 100 caracteres por linha
- Funções com no máximo 30 linhas
- Nomes descritivos (evitar abreviações)
- Comentários explicam "porquê", não "o quê"
