# Arquitetura

## Stack
React, TypeScript, Vite, Tailwind CSS, React Router, Zod, Vitest, React Testing Library, Playwright, ESLint, Prettier. Motion/Framer apenas se CSS puro não bastar. Versões fixadas na F1.

## Estrutura
```text
qa-automation-portfolio/
├── public/ (images, icons, resume)
├── src/
│   ├── app/          # router, providers (theme, i18n), layout raiz
│   ├── components/   # ui/ (Button, Card, Badge, CodeBlock), layout/ (Header, Footer, Nav)
│   ├── features/     # home, about, experience, projects, skills, contact
│   ├── content/
│   │   ├── schema.ts        # tipos + validação Zod
│   │   ├── profile.ts       # dados neutros de idioma
│   │   ├── projects/        # um arquivo por projeto
│   │   └── verification.ts  # confirmed | pending | demo
│   ├── i18n/         # pt.json, en.json (apenas texto traduzível)
│   ├── hooks/        # useTheme, useLocale, useReveal
│   ├── styles/
│   └── tests/
├── tests/e2e/
├── scripts/          # scan de privacidade
├── docs/
├── AGENTS.md
└── README.md
```

## Decisões
- **Sem duplicação entre idiomas:** estrutura em `content/`, narrativa em i18n por chave. Teste valida paridade de chaves PT/EN.
- **Campo `verification`:** `confirmed | pending | demo`. Build/teste falha se `pending` aparecer em produção.
- **Rotas:** `/` → redireciona para `/pt/`; `/pt/` e `/en/`; `/:lang/projects/:slug`; `*` → 404.
- **Tema sem flash:** script inline mínimo no `<head>` define `data-theme` antes da pintura.
- **Hospedagem estática:** GitHub Pages é a decisão adotada. Como não há rewrite nativo garantido para rotas profundas, o build deve produzir `404.html` e entradas HTML estáticas para `/pt/`, `/en/` e cada rota pública de projeto. A abertura direta e o recarregamento dessas rotas fazem parte do plano E2E.
- **SEO por rota:** geração estática no build para as páginas públicas, com meta tags específicas por rota. Isso é compatível com React + Vite + React Router desde que o build execute uma etapa de geração/pré-renderização e preserve a navegação client-side; a escolha da ferramenta e a validação do output ficam para a implementação, não para a F0.
- **Quality dashboard:** `src/content/qualityDashboard.ts` concentra o modelo tipado e as evidências; `src/i18n/quality-dashboard-*.json` concentra textos PT/EN; a página não consulta serviços externos.
- **Dashboard routes:** `/pt/quality/` e `/en/quality/` são incluídas na geração estática e carregam o conteúdo sob demanda.
- **Code blocks:** realce em build-time (Shiki) ou highlighter leve; comparar bundle na F2.

## Tipo de projeto (resumo)
```ts
type Status = "confirmed" | "pending" | "demo";
type Project = {
  slug: string;
  featured: boolean;
  stack: string[];
  repo?: { url: string; visibility: "public" | "private" }; // private: URL nunca exibida
  sections: Record<CaseStudySection, { i18nKey: string; verification: Status }>;
  metrics: { label: string; value: string; scope: string; asOf: string; evidence: string; verification: Status }[];
  evidence: { src: string; alt: string; approved: boolean }[];
  snippets: { language: string; code: string; isDemo: boolean }[];
};
```
