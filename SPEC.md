# Especificação do Projeto

Desenvolva um blog técnico pessoal utilizando **Astro** como framework principal, **Tailwind CSS** para estilização e **JavaScript puro** para todas as funcionalidades interativas (não utilizar React, Vue, Svelte ou qualquer outro framework frontend, exceto se absolutamente necessário).

O projeto deve priorizar:

* performance;
* simplicidade;
* acessibilidade;
* organização do código;
* SEO;
* facilidade para manutenção futura.

Todo o site deverá ser gerado estaticamente (SSG).

---

# Inspiração visual

A identidade visual deve seguir o conceito de:

* terminal Unix;
* documentação técnica;
* blogs minimalistas;
* páginas do OpenBSD, suckless, Arch Wiki e hiago.sh.

Características:

* muito espaço em branco;
* design limpo;
* ausência de animações chamativas;
* poucas cores;
* tipografia monoespaçada;
* foco absoluto na leitura.

O objetivo é transmitir uma aparência de ferramenta técnica construída por um engenheiro, e não de um produto de marketing.

---

# Paleta de cores

Modo claro:

* fundo branco (#ffffff)
* texto preto quase puro (#111827)
* links azul (#2563eb)
* blocos de código cinza escuro (#1e293b)

Modo escuro:

* fundo #0f172a
* texto #e2e8f0
* links #60a5fa
* blocos de código #020617

A troca de tema deve utilizar:

* localStorage
* preferência do sistema (prefers-color-scheme)

---

# Tipografia

Utilizar:

* JetBrains Mono

Fallback:

* ui-monospace
* SFMono-Regular
* Menlo
* monospace

Tamanhos devem priorizar leitura confortável.

O conteúdo nunca deve ocupar toda a largura da tela.

Largura máxima:

750–800px

---

# Estrutura do site

O site deve ser uma Single Page Application apenas do ponto de vista da navegação (uma única página principal com várias seções), mantendo geração estática.

Apenas os artigos do blog devem possuir páginas individuais.

Estrutura:

/

├── Hero
├── Sobre
├── Experiência
├── Projetos
├── Tecnologias
├── Artigos recentes
├── Contato
└── Footer

/blog/

├── artigo-1
├── artigo-2
└── artigo-n

# Header

No topo:

Nome

Pequena descrição

Menu simples

Exemplo:

**gust4vo**.sh

GitHub

X (twitter)

LinkedIn

RSS

---

# Home

Mostrar:

breve apresentação

últimos artigos

projetos em destaque

---

# Blog

Os artigos devem ficar em:

src/content/blog

Cada post deve utilizar Markdown.

Exemplo:

---

title:
description:
date:
tags:
cover:
draft:
------

O Astro deve gerar automaticamente:

* slug
* página
* navegação

---

# Página de artigo

Cada artigo deve possuir:

Título

Data

Tags

Índice automático (TOC)

Conteúdo

Botão "voltar" (Esc também deve executar esta funcionalidade)

Botão copiar link

Compartilhamento simples

---

# Código

Utilizar syntax highlighting.

Adicionar botão "Copiar código".

Mostrar linguagem.

Exemplo:

Python

JavaScript

Rust

Go

C

Bash

---

# Busca

Implementar busca totalmente estática.

Durante o build gerar automaticamente:

search.json

A pesquisa deve procurar por:

* título
* descrição
* tags
* conteúdo

A busca deve ocorrer no navegador utilizando Fuse.js.

Sem backend.

---

# Tags

Criar automaticamente páginas:

/tags/linux

/tags/python

/tags/security

Cada página lista todos os artigos daquela tag.

---

# RSS

Gerar automaticamente:

rss.xml

---

# Sitemap

Gerar automaticamente:

sitemap.xml

---

# SEO

Cada página deve conter:

title

description

canonical

robots

JSON-LD

---

# Projetos

Criar uma coleção separada.

Cada projeto possui:

nome

descrição

tecnologias

GitHub

demo

status

imagem

---

# Footer

Mostrar:

Copyright

GitHub

LinkedIn

RSS

Tema atual

Versão do site

Última atualização

---

# Componentes

Criar componentes reutilizáveis:

Navbar

Footer

ArticleCard

ProjectCard

ThemeToggle

SearchBar

CodeBlock

ReadingProgress

Breadcrumb

Tag

TOC

Pagination

Hero

Stats

---

# Estrutura

Organizar o projeto seguindo:

src/

components/

layouts/

pages/

content/

styles/

utils/

assets/

public/

---

# Organização

Separar claramente:

lógica

componentes

estilos

conteúdo

utilitários

Evitar arquivos gigantes.

---

# Performance

Pontuação Lighthouse superior a 95 em:

Performance

Accessibility

Best Practices

SEO

Utilizar lazy loading onde fizer sentido.

---

# Responsividade

Compatível com:

desktop

tablet

mobile

Sem perder a aparência minimalista.

---

# Acessibilidade

Garantir:

contraste adequado

atalhos de teclado

focus states

ARIA quando necessário

navegação completa por teclado

---

# JavaScript

Utilizar JavaScript apenas quando houver necessidade.

Priorizar HTML e CSS.

Evitar hidratação desnecessária.

---

# Extras

Implementar:

✓ contador de leitura

✓ breadcrumbs

✓ botão voltar ao topo

✓ progresso de leitura

✓ modo escuro

✓ página 404 personalizada

✓ página de arquivo cronológico

✓ página por ano

✓ página por tag

✓ artigos relacionados

✓ copiar código

✓ copiar URL do artigo

✓ feed RSS

✓ sitemap

✓ robots

✓ favicon

✓ manifest

✓ PWA opcional

---

# Qualidade do código

Utilizar:

JavaScript

ESLint

Prettier

Astro Content Collections

Código documentado quando necessário.

---

# Objetivo final

O resultado deve parecer um blog pessoal de um desenvolvedor experiente: extremamente rápido, minimalista, elegante, focado em conteúdo técnico e inspirado na estética de terminais Unix e documentação clássica.

Não utilizar elementos de marketing, gradientes exagerados, animações chamativas, cards excessivamente arredondados, sombras pesadas ou efeitos modernos desnecessários.

A prioridade absoluta deve ser a experiência de leitura, organização do conteúdo e facilidade para adicionar novos artigos apenas criando arquivos Markdown.
