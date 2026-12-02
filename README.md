# API de tarefas

Backend em Node.js e Express. As tarefas são salvas no MongoDB.

## Preparar o MongoDB no Windows

1. Instale o MongoDB Community Server pelo [guia oficial](https://www.mongodb.com/docs/manual/administration/install-community-windows/).
2. Durante a instalação, escolha a opção para executar o MongoDB como um serviço do Windows.
3. O banco não precisa ser criado manualmente. Ele será criado quando a primeira tarefa for salva.

## Iniciar a API

1. Copie `.env.example` e renomeie a cópia para `.env`. Mantenha o endereço padrão:

   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/tarefas
   ```

2. Abra o terminal nesta pasta e instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o backend:

   ```bash
   npm run dev
   ```

   Se aparecer `API rodando na porta 3000`, a conexão funcionou. Depois, cadastre uma tarefa pelo aplicativo. O MongoDB criará o banco `tarefas` e a coleção `tasks`.

## Endereços da API

- `GET /api/tasks`: listar tarefas
- `POST /api/tasks`: criar tarefa, enviando `{ "title": "Estudar" }`
- `PUT /api/tasks/:id`: editar tarefa, enviando `{ "title": "Ler" }`
- `DELETE /api/tasks/:id`: excluir tarefa
