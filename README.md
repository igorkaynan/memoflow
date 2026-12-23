# 📝 MemoFlow

<img width="1366" height="768" alt="screencapture-file-C-Projetos-memoflow-frontend-MemoFlow-frontend-index-html-2026-12-23-00_49_30" src="https://github.com/user-attachments/assets/cc324e54-92c4-4956-8d18-5ad6a029578f" />

### Organize suas ideias. Simplifique seu fluxo.

O *MemoFlow* é uma aplicação de organização e produtividade desenvolvida para facilitar a criação, edição e gerenciamento de anotações, tarefas e lembretes.

O projeto utiliza uma arquitetura baseada em serviços, com *Java e Micronaut no backend*, buscando uma estrutura modular, organizada e preparada para evolução.

## 🚀 Tecnologias utilizadas

### Backend
- Java
- Micronaut Framework
- Gradle
- Spring Boot (serviço de lembretes)

### Frontend
- HTML5
- CSS3
- JavaScript

### Banco de dados e infraestrutura
- PostgreSQL
- MongoDB
- Redis
- Apache Kafka
- Docker
- Docker Compose

## ✨ Funcionalidades

- [x] Criar anotações
- [x] Editar anotações
- [x] Excluir anotações
- [x] Fixar anotações importantes
- [x] Criar listas de tarefas
- [x] Organizar anotações por etiquetas
- [x] Pesquisar anotações
- [x] Alterar cores das notas
- [x] Arquivar anotações
- [x] Modo escuro
- [x] Salvar dados localmente no navegador
- [ ] Autenticação completa de usuários
- [ ] Persistência integrada com banco de dados
- [ ] Integração completa entre frontend e backend
- [ ] Sistema de notificações de lembretes

## 🏗️ Arquitetura do projeto

text
MemoFlow/
│
├── backend/
│   ├── auth-service/
│   │   └── Micronaut
│   │
│   ├── notes-service/
│   │   └── Micronaut
│   │
│   └── reminder-service/
│       └── Spring Boot
│
├── frontend/
│   └── MemoFlow-frontend/
│       ├── index.html
│       ├── styles.css
│       └── app.js
│
├── docker-compose.yml
└── README.md


## ⚙️ Como executar

### 1. Clonar o repositório

bash
git clone URL_DO_SEU_REPOSITORIO


### 2. Acessar o projeto

bash
cd memoflow


### 3. Executar a infraestrutura

bash
docker compose up -d


### 4. Executar o frontend

Entre na pasta:

bash
cd frontend/MemoFlow-frontend


Abra o arquivo index.html no navegador.

### 5. Executar os serviços backend

Os serviços Micronaut possuem projetos Gradle. Para executar cada serviço, entre em sua respectiva pasta e utilize:

bash
gradlew run


No Windows, caso necessário:

bash
.\gradlew.bat run


## 🎯 Objetivo do projeto

O MemoFlow foi desenvolvido como projeto de estudo e portfólio, com o objetivo de aplicar conhecimentos em desenvolvimento backend com Java, Micronaut, APIs REST, arquitetura de serviços, frontend e infraestrutura com Docker.

## 📌 Status

*Em desenvolvimento.*

Novas funcionalidades, integrações e melhorias estão sendo implementadas continuamente.

## 👨‍💻 Autor

Desenvolvido por *Igor Kaynan*.

---

⭐ Se este projeto chamou sua atenção, acompanhe sua evolução!
