# MelhoraAi — Landing institucional

Site oficial de marketing da plataforma MelhoraAi, publicado em [melhoraai.com.br](https://www.melhoraai.com.br).

O **produto** (feed de demandas, login municipal, dashboard) permanece em outro repositório e em outra origem. Esta pasta é só a landing.

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:5174`.

## Variáveis de ambiente

Copie `.env.example` para `.env`.

| Variável | Uso |
| --- | --- |
| `VITE_APP_URL` | Origem pública do produto. Só `https`. Se vazia, os botões de login ficam ocultos. |
| `VITE_APP_LOGIN_URL` | URL completa do login da prefeitura. Tem prioridade sobre `VITE_APP_URL`. |
| `VITE_ADMIN_LOGIN_URL` | URL completa do acesso administrativo. Se vazia, reutiliza o login da prefeitura quando ele existir. |
| `VITE_DEMO_URL` | Demo pública real. Se vazia, o CTA vira “Solicitar acesso à demonstração”. |
| `VITE_WEB3FORMS_ACCESS_KEY` | Destino atual dos formulários por e-mail. |
| `VITE_HABLLA_WEBHOOK_URL` | Webhook opcional do Hablla. |
| `VITE_LEAD_WEBHOOK_URL` | Webhook adicional de leads. `[PREENCHER]` se o CRM oficial mudar. |
| `VITE_SPONSOR_WEBHOOK_URL` | Webhook específico de patrocínio, opcional. |
| `VITE_ANALYTICS_PROVIDER` | Ex.: `ga4`. Não preencher com valor inventado. |
| `VITE_ANALYTICS_ID` | ID da ferramenta. `[PREENCHER]` |
| `VITE_VIDEO_URL` | Comercial no hero. |
| `VITE_WHATSAPP_NUMBER` | WhatsApp do site. |

`localhost` e `http://` não são publicados nos botões.

## Build

```bash
npm run build
npm test
npm run preview
```

O comercial do hero foi reduzido para 720p, cerca de 5,5 MB, para carregar melhor no celular.

Os textos de Termos e Privacidade são base para revisão jurídica. Campos `[PREENCHER]` precisam ser completados antes da publicação definitiva.
