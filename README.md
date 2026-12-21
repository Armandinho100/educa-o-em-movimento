# Matemática em Movimento

Projeto inicial profissional em React + TypeScript + Vite, com identidade editorial acadêmica, rotas, páginas institucionais, widget VLibras e integração opcional com Supabase.

## Requisitos
- Node.js 20+
- npm

## Executar localmente
```bash
npm install
cp .env.example .env
npm run dev
```
No Windows PowerShell, copie `.env.example` para `.env` manualmente.

## Build
```bash
npm run build
npm run preview
```

## Supabase
1. Crie um projeto no Supabase.
2. Abra SQL Editor e execute `supabase/schema.sql`.
3. Copie URL e anon key para `.env`.
4. Crie o usuário da professora em Authentication > Users.
5. Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`.
6. Nunca coloque `service_role` no frontend.
7. Revise políticas RLS antes de publicar.

O painel `/admin` exige login e confere no banco (função `is_admin`) se o usuário está em `admin_users`. Depois de criar o usuário em Authentication > Users, cadastre-o como administrador no SQL Editor:

```sql
insert into public.admin_users (user_id) select id from auth.users where email = 'EMAIL_DA_PROFESSORA';
```

## Conteúdo que precisa ser substituído/completado
- `public/images/ana-claudia.jpg`: retrato profissional autorizado.
- Vídeos reais em Libras e legendas revisadas.
- Textos e produtos aprovados pela professora.
- Preços, links de pagamento e política de entrega.
- Jogos: nenhum publicado por enquanto; a página `/atividades` (que também atende `/jogos` e `/materiais`) mostra um aviso de "em preparação".

## Acessibilidade
- Navegação por teclado e foco visível.
- Contraste elevado e tamanho de texto ajustável.
- Respeita `prefers-reduced-motion`.
- Feedback de jogo por texto e ícone, não apenas cor.
- Vídeos precisam de legenda e versão em Libras revisada por pessoa fluente.
- VLibras (widget oficial do governo federal) está integrado; ele não substitui vídeos em Libras nem revisão humana.

## Segurança e publicação
Antes de publicar:
- Configure domínio, HTTPS, políticas de privacidade e consentimento.
- Não publique dados residenciais, documentos pessoais ou dados de estudantes.
- Materiais pagos devem ficar em bucket privado e ser entregues por links assinados ou plataforma de checkout.
- Não armazene dados de alunos menores sem base legal, consentimento e desenho de proteção adequado.
