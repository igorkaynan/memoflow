# MemoFlow — Smart Notes & Productivity Platform

Starter monorepo para uma plataforma de notas e produtividade, com foco em demonstrar Java, Micronaut, Spring Boot, APIs REST, microsserviços, Docker e testes.

## Stack
- Frontend: Angular (estrutura inicial)
- Auth e Notes: Java + Micronaut
- Reminders: Java + Spring Boot
- PostgreSQL, MongoDB, Redis e Kafka
- Docker Compose

> Este ZIP é uma base inicial executável para evolução. A autenticação e as operações de notas estão como endpoints demonstrativos; antes de produção, implemente persistência, hash de senha, validação, JWT real, autorização, migrations e testes de integração.

## Requisitos
- JDK 21
- Docker + Docker Compose
- Node.js 20+ e Angular CLI (para desenvolver o frontend)

## Subir a infraestrutura
```bash
docker compose up -d
```

Serviços locais:
- PostgreSQL: `localhost:5432` (memoflow / memoflow)
- MongoDB: `localhost:27017`
- Redis: `localhost:6379`
- Kafka: `localhost:9092`

## Backend
Cada serviço possui seu próprio README e configuração Gradle/Maven. Para iniciar os serviços Java, abra cada pasta na IDE e execute a classe principal ou use o wrapper Gradle/Maven após gerar/instalar o wrapper na sua máquina.

## Estrutura
```text
memoflow/
├── frontend/
├── backend/
│   ├── auth-service/       # Micronaut
│   ├── notes-service/      # Micronaut
│   └── reminder-service/   # Spring Boot
├── infrastructure/
├── docs/
└── docker-compose.yml
```

## Próximos passos recomendados
1. Implementar cadastro/login com BCrypt e JWT no `auth-service`.
2. Persistir usuários e notas no PostgreSQL com migrations.
3. Implementar autorização por usuário no `notes-service`.
4. Publicar eventos `NoteCreated` e `ReminderScheduled` no Kafka.
5. Consumir eventos no `reminder-service`.
6. Adicionar testes unitários e Testcontainers.
7. Criar pipeline CI com build, testes e análise estática.
