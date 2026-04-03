# Mentoring Club Impere

Estrutura inicial do projeto com:

- `backend/`: API em Django para captação de leads, envio de e-mail e persistência em banco
- `frontend/`: landing page em Next.js pronta para deploy na Vercel

## Arquitetura

- Backend: Django + SQLite em desenvolvimento e `DATABASE_URL` para produção no Render
- Frontend: Next.js App Router com integração via `NEXT_PUBLIC_API_URL`
- Fluxo: formulário envia lead para a API, salva no banco, dispara e-mail e abre WhatsApp com os dados preenchidos

## Pastas

```text
backend/
frontend/
```

## Backend no Render

1. Criar serviço Web apontando para a pasta `backend`
2. Definir variáveis:
   - `DJANGO_SECRET_KEY`
   - `DJANGO_DEBUG=False`
   - `DJANGO_ALLOWED_HOSTS=.onrender.com,seu-dominio.com`
   - `DJANGO_CORS_ALLOWED_ORIGINS=https://seu-frontend.vercel.app`
   - `DATABASE_URL=postgresql://...`
   - `EMAIL_HOST`
   - `EMAIL_PORT`
   - `EMAIL_HOST_USER`
   - `EMAIL_HOST_PASSWORD`
   - `EMAIL_USE_TLS=True`
   - `DEFAULT_FROM_EMAIL`
3. Build command: `pip install -r requirements.txt && python manage.py migrate && python manage.py collectstatic --noinput`
4. Start command: `gunicorn config.wsgi:application`

## Frontend na Vercel

1. Importar o repositório e apontar para a pasta `frontend`
2. Definir:
   - `NEXT_PUBLIC_API_URL=https://seu-backend.onrender.com`
3. Build command padrão do Next.js

## Desenvolvimento local

### Backend

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## GitHub e deploy contínuo

A estrutura já está organizada para conectar o GitHub depois e automatizar commit/deploy no Render e na Vercel.
