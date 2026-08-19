# estrutura do Eco Health

```text
meu-app-residuos/
├── .gitignore
├── README.md
├── docs/
│   ├── diagrama-db.dbml
│   ├── fluxograma-triagem.png
│   ├── regras-negocio-anvisa.md
│   └── requisitos.md
└── app/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   ├── favicon.ico
    │   ├── icons/
    │   │   ├── icon-192x192.png
    │   │   └── icon-512x512.png
    │   └── manifest.json
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── assets/
        │   └── logo.svg
        ├── components/
        │   ├── common/
        │   │   ├── Button.jsx
        │   │   ├── Input.jsx
        │   │   └── Modal.jsx
        │   └── layout/
        │       ├── Header.jsx
        │       ├── Navbar.jsx
        │       └── Sidebar.jsx
        ├── pages/
        │   ├── Home.jsx
        │   ├── Triagem.jsx
        │   ├── Rastreabilidade.jsx
        │   ├── AbrigoTemporario.jsx
        │   ├── Mtr.jsx
        │   ├── Coletores.jsx
        │   ├── LojaReciclados.jsx
        │   └── Configuracoes.jsx
        ├── services/
        │   ├── supabaseClient.js
        │   ├── cameraService.js
        │   └── locationService.js
        ├── hooks/
        │   ├── useAuth.js
        │   ├── useOfflineSync.js
        │   └── useTriagemIA.js
        ├── context/
        │   └── AuthContext.jsx
        └── utils/
        │    ├── constants.js
        │    └── formatters.js
        ├── routes/
        │   └── AppRoutes.jsx    