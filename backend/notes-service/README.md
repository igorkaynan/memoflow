# Notes Service — Micronaut

Porta padrão: `8082`

- `GET /api/notes`
- `POST /api/notes`
- `GET /api/notes/{id}`
- `DELETE /api/notes/{id}`

A implementação atual mantém notas em memória para demonstrar o contrato REST. Próxima etapa: PostgreSQL, ownership por usuário, validação, paginação, edição, arquivamento, etiquetas e testes.
