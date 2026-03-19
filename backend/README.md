# 📝 Mural de Recados API

Esta API foi construída em Node.js com TypeScript e Express. Ela permite aos usuários criar e visualizar recados públicos em um mural seguro e persistente.

## 🚀 Como testar e iniciar localmente

1. Navegue até o diretório do projeto
```bash
cd /home/emilly-barreto/.gemini/antigravity/scratch/mural-de-recados
```
2. Inicialize o servidor de desenvolvimento:
```bash
npm run dev
```

> **A API estará disponível em:** `http://localhost:3000`

## 🗂 Estrutura e Segurança
A arquitetura base utiliza camadas focadas em responsabilidade única (Controllers/Routes/Services) com os seguintes cuidados de segurança:
- **Prevenção de SQL Injection:** Usamos ORM Prisma, que sanitiza e parametriza instruções SQL automaticamente.
- **Prevenção de XSS:** A biblioteca genérica HTML Sanitizer (`xss`) remove scripts maliciosos injetados na mensagem e nome.
- **Validação estrita:** Zod assegura que objetos incompletos nem atinjam a lógica de negócio.

## 📥 Exemplos de Requisições

### POST /recados - Criando um recado
```bash
curl -X POST http://localhost:3000/recados \
-H "Content-Type: application/json" \
-d '{"nome": "Maria Silva", "mensagem": "Este é o meu primeiro recado! Olá mundo!"}'
```
**Saída Esperada (201 Created):**
```json
{
  "mensagem": "Recado criado com sucesso!",
  "recado": {
    "id": 1,
    "nome": "Maria Silva",
    "mensagem": "Este é o meu primeiro recado! Olá mundo!",
    "data": "2026-03-19T14:15:30.000Z"
  }
}
```

### GET /recados - Listando os recados (Com paginação)
```bash
curl -X GET "http://localhost:3000/recados?pagina=1&limite=5"
```
**Saída Esperada (200 OK):**
```json
{
  "total": 1,
  "paginaAtual": 1,
  "totalPaginas": 1,
  "recados": [
    {
      "id": 1,
      "nome": "Maria Silva",
      "mensagem": "Este é o meu primeiro recado! Olá mundo!",
      "data": "2026-03-19T14:15:30.000Z"
    }
  ]
}
```
