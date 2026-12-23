# Arquitetura inicial

```mermaid
flowchart TD
    UI[Angular Web App] --> AUTH[Auth Service - Micronaut]
    UI --> NOTES[Notes Service - Micronaut]
    UI --> REM[Reminder Service - Spring Boot]
    AUTH --> PG[(PostgreSQL)]
    NOTES --> PG
    NOTES --> K[(Kafka)]
    K --> REM
    REM --> M[(MongoDB)]
    NOTES --> R[(Redis Cache)]
```

## Responsabilidades
- **Auth Service:** cadastro, autenticação e emissão/validação de tokens.
- **Notes Service:** CRUD de notas, etiquetas, favoritos e arquivamento.
- **Reminder Service:** agendamento e processamento de lembretes.
- **Kafka:** integração assíncrona entre serviços.
- **Redis:** cache de consultas frequentes.
- **PostgreSQL:** dados transacionais.
- **MongoDB:** documentos e histórico flexível, conforme a evolução do domínio.

## Princípios
- Separação por domínio e responsabilidade.
- Ports and Adapters / Arquitetura Hexagonal.
- DTOs na borda da API.
- Não compartilhar tabelas entre serviços em uma evolução distribuída.
