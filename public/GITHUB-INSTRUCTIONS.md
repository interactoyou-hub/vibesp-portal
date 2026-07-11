# Como enviar para o GitHub — Passo a Passo

## ✅ Status do zip: 64 arquivos (abaixo do limite de 100)

O arquivo `vibesp-portal-github.zip` tem **64 arquivos reais** (pastas não contam). Você pode fazer upload direto pelo GitHub Web.

---

## Opção 1: Upload via GitHub Web (mais simples) ⭐

### Passo 1: Criar repositório
1. Acesse https://github.com/new
2. **Repository name**: `vibesp-portal`
3. **Description**: `Cinema LUTs portal with 681K SEO URLs`
4. Marque **Public**
5. **NÃO marque** "Add a README file"
6. **NÃO marque** "Add .gitignore"
7. Clique em **Create repository**

### Passo 2: Extrair o zip localmente
```bash
# No Windows: clique direito no zip → Extrair tudo
# No Mac/Linux:
unzip vibesp-portal-github.zip -d vibesp-portal
```

### Passo 3: Upload dos arquivos
1. No repositório criado, clique em **"uploading an existing file"**
2. Abra a pasta `vibesp-portal` extraída
3. Selecione **TODOS os arquivos e pastas** (Ctrl+A / Cmd+A)
4. Arraste para a área de upload do GitHub
5. Aguarde o upload (236KB, leva segundos)
6. Em **Commit changes**, digite: `Initial commit: Vibesp Creative portal`
7. Clique em **Commit changes**

### Passo 4: Deploy na Vercel
1. Acesse https://vercel.com/new
2. Clique em **Import** no repositório `vibesp-portal`
3. Clique em **Deploy**
4. Aguarde 1-2 minutos
5. Pronto! Seu portal estará no ar

---

## Opção 2: Git CLI (sem limite, método profissional)

Se preferir linha de comando:

```bash
# 1. Extrair o zip
unzip vibesp-portal-github.zip -d vibesp-portal
cd vibesp-portal

# 2. Inicializar git
git init
git add -A
git commit -m "Initial commit: Vibesp Creative portal with 681K SEO URLs"
git branch -M main

# 3. Criar repositório no GitHub (substitua SEU_USUARIO)
#    Acesse https://github.com/new e crie "vibesp-portal"

# 4. Conectar e fazer push
git remote add origin https://github.com/SEU_USUARIO/vibesp-portal.git
git push -u origin main
```

### Autenticação
Quando pedir senha, use um **Personal Access Token** (não a senha do GitHub):
1. Acesse https://github.com/settings/tokens
2. **Generate new token (classic)**
3. Marque o scope `repo`
4. Copie o token
5. Cole como senha no terminal

### Alternativa: GitHub CLI
Se tiver `gh` instalado:
```bash
gh repo create vibesp-portal --public --source=. --push
```

---

## Estrutura do zip (64 arquivos)

```
vibesp-portal/
├── .gitignore
├── Caddyfile
├── README.md
├── bun.lock
├── components.json
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── prisma/
│   └── schema.prisma
├── public/
│   ├── images/logo.png
│   ├── logo.svg
│   └── robots.txt
├── scripts/                    # Scripts de scraping (opcional)
│   ├── enrich_curl.py
│   ├── enrich_products.py
│   ├── fetch_og_images.py
│   ├── scrape_all_products.py
│   ├── scrape_shop_by_category.sh
│   └── products_fetch.txt
└── src/
    ├── app/
    │   ├── [...slug]/          # Páginas SEO dinâmicas
    │   ├── api/route.ts
    │   ├── luts/[[...slug]]/   # Páginas de LUT
    │   ├── sitemap.xml/
    │   ├── sitemaps/[name]/
    │   ├── globals.css
    │   ├── layout.tsx
    │   ├── page.tsx
    │   └── robots.ts
    ├── components/
    │   ├── portal/             # 10 componentes do portal
    │   └── ui/                 # 11 componentes shadcn/ui
    ├── data/
    │   ├── blog-posts.ts
    │   ├── products.ts         # 113 produtos Etsy
    │   └── seo-keywords.ts     # 9 brands × 73 models × 62 looks × 40 use-cases × 12 software
    ├── hooks/
    │   ├── use-mobile.ts
    │   └── use-toast.ts
    └── lib/
        ├── db.ts
        ├── sitemap-generator.ts  # 681,892 URLs
        └── utils.ts
```

## Após o upload

### Submita o sitemap no Google
1. Acesse https://search.google.com/search-console
2. Adicione seu domínio Vercel
3. Vá em **Sitemaps**
4. Submita: `sitemap.xml`
5. Aguarde algumas semanas para indexação completa das 681K URLs

### Configurar domínio personalizado (opcional)
1. Na Vercel: **Settings → Domains**
2. Adicione `vibesp-portal.seudominio.com`
3. Configure DNS no seu provedor
