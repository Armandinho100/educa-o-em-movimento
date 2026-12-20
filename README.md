# Educação em Movimento

Projeto inicial profissional em React + TypeScript + Vite, com identidade editorial acadêmica, rotas, jogo de matemática baseado na atividade enviada e integração opcional com Supabase.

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

O painel `/admin` exige login. O primeiro usuário autenticado pode entrar nesta versão-base; para produção, restrinja o acesso por tabela de administradores conforme indicado no SQL.

## Conteúdo que precisa ser substituído/completado
- `public/images/ana-claudia.jpg`: retrato profissional autorizado.
- Vídeos reais em Libras e legendas revisadas.
- Textos e produtos aprovados pela professora.
- Preços, links de pagamento e política de entrega.
- Conteúdo da atividade de Português: o arquivo correspondente não está incluído nesta entrega, então não inventei perguntas.

## Acessibilidade
- Navegação por teclado e foco visível.
- Contraste elevado e tamanho de texto ajustável.
- Respeita `prefers-reduced-motion`.
- Feedback de jogo por texto e ícone, não apenas cor.
- Vídeos precisam de legenda e versão em Libras revisada por pessoa fluente.
- VLibras é opcional e não substitui vídeos em Libras nem revisão humana.

## Segurança e publicação
Antes de publicar:
- Troque o acesso provisório de admin por allowlist/roles no banco.
- Configure domínio, HTTPS, políticas de privacidade e consentimento.
- Não publique dados residenciais, documentos pessoais ou dados de estudantes.
- Materiais pagos devem ficar em bucket privado e ser entregues por links assinados ou plataforma de checkout.
- Não armazene dados de alunos menores sem base legal, consentimento e desenho de proteção adequado.
