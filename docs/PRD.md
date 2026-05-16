# PRD.md
# Projeto Provisório: ENEM AI Study

Versão: 1.0  
Status: MVP  
Autor: Product Owner + Pesquisa em Engenharia de Software  
Plataforma: PWA Mobile First  
Data: Maio/2026

---

# 1. Visão do Produto

ENEM AI Study é uma aplicação web progressiva (PWA) com foco em estudantes do ENEM que desejam estudar de forma personalizada usando Inteligência Artificial.

A aplicação utilizará a API OpenRouter para oferecer suporte educacional em tempo real, explicações passo a passo, criação de questões no estilo ENEM, planos de estudo e resumos automáticos.

O objetivo do produto é transformar o celular em um assistente de estudos inteligente e acessível.

---

# 2. Problema

Muitos estudantes:

- possuem dúvidas durante os estudos
- não conseguem encontrar explicações simples
- têm dificuldade em montar rotina
- estudam de forma desorganizada
- não possuem acompanhamento personalizado
- dependem de vídeos longos ou cursinhos caros

Além disso:

Estudantes do ENEM frequentemente usam celulares como principal dispositivo de estudo.

---

# 3. Objetivos do Produto

Objetivos principais:

- Permitir estudo assistido por IA
- Ajudar alunos a resolver dúvidas instantaneamente
- Gerar questões semelhantes ao ENEM
- Criar planos de estudo personalizados
- Resumir conteúdos automaticamente
- Funcionar bem em celular
- Possibilitar uso como aplicativo (PWA)

---

# 4. Público Alvo

### Primário

Estudantes entre:

16–25 anos

Preparando-se para:

- ENEM
- vestibulares
- concursos

---

# 5. Personas

## Persona 1

Nome: Lucas  
Idade: 17

Características:

- estuda pelo celular
- possui pouco tempo
- dificuldade em matemática
- usa IA para aprender

Dores:

- dúvidas frequentes
- não sabe organizar estudos
- se distrai facilmente

Objetivos:

- melhorar nota
- estudar rapidamente
- aprender com linguagem simples

---

## Persona 2

Nome: Amanda  
Idade: 18

Características:

- estuda para medicina
- utiliza cronograma

Objetivos:

- revisar conteúdos
- resolver exercícios
- obter explicações detalhadas

---

# 6. Escopo MVP

Funcionalidades:

### 1. Chat IA

Usuário envia perguntas.

Exemplo:

"Explique função do segundo grau"

A IA responde usando linguagem educacional.

---

### 2. Questões estilo ENEM

Usuário informa tema:

Exemplo:

"Genética"

IA gera:

- enunciado
- contexto
- alternativas
- resposta correta
- explicação

---

### 3. Plano de estudo

Usuário informa:

- tempo disponível
- matérias
- dificuldade

IA cria:

cronograma personalizado

---

### 4. Resumos automáticos

Usuário:

cola texto

ou

envia arquivo

IA gera:

resumo organizado

---

### 5. Upload de arquivo

MVP:

Aceitar:

- PDF
- imagem
- TXT

Objetivo:

Extrair conteúdo para resumir.

Observação:

Inicialmente processamento simples client-side.

---

# 7. Fora do MVP

Não implementar inicialmente:

- login
- gamificação
- ranking
- notificações
- grupos
- modo professor
- pagamentos
- sincronização multi-dispositivo
- dashboard avançado

---

# 8. Requisitos Funcionais

RF-01

Sistema deve possuir chat IA.

---

RF-02

Sistema deve enviar prompts para OpenRouter.

---

RF-03

Sistema deve mostrar histórico local.

---

RF-04

Sistema deve salvar histórico no localStorage.

---

RF-05

Sistema deve gerar questões ENEM.

---

RF-06

Sistema deve gerar planos de estudo.

---

RF-07

Sistema deve resumir conteúdos.

---

RF-08

Sistema deve aceitar upload.

---

RF-09

Sistema deve funcionar como PWA.

---

RF-10

Sistema deve funcionar offline parcialmente.

---

# 9. Requisitos Não Funcionais

RNF-01

Mobile First obrigatório

---

RNF-02

Responsividade:

320px → Desktop

---

RNF-03

Tempo inicial:

até 3 segundos

---

RNF-04

Aplicação leve

---

RNF-05

PWA instalável

---

RNF-06

Tailwind via CDN

---

RNF-07

Sem frameworks

---

RNF-08

HTML + CSS + JS puro

---

RNF-09

Dados locais via localStorage

---

# 10. Arquitetura

Stack:

Frontend:

- HTML
- Tailwind CDN
- Javascript Vanilla

IA:

OpenRouter API

Persistência:

localStorage

PWA:

manifest.json
service-worker.js

Hospedagem:

- Vercel
- Netlify
- Github Pages

---

# 11. Estrutura de Pastas

```txt
enem-ai/
│
├── index.html
│
├── pages/
│   ├── chat.html
│   ├── plano.html
│   ├── resumo.html
│   └── questoes.html
│
├── js/
│   ├── app.js
│   ├── api.js
│   ├── chat.js
│   ├── resumo.js
│   ├── questoes.js
│   ├── plano.js
│   ├── storage.js
│   └── upload.js
│
├── assets/
│
├── manifest.json
│
├── service-worker.js
│
└── styles/
```

---

# 12. Fluxo Principal

Abrir aplicação

↓

Tela inicial

↓

Escolher função

↓

Chat IA

ou

Questões

ou

Plano

ou

Resumo

↓

Enviar informação

↓

OpenRouter

↓

Resposta

↓

Salvar localmente

---

# 13. Navegação

Bottom Navigation:

🏠 Home

💬 Chat

📝 Questões

📚 Plano

⚙ Configurações

---

# 14. Tela Inicial

Componentes:

Header

Mensagem:

"Olá, pronto para estudar hoje?"

Barra de pesquisa

Cards:

- Tirar dúvidas
- Gerar questões
- Criar plano
- Resumir conteúdo

Histórico recente

---

# 15. Fluxo Chat IA

Usuário digita:

"Explique revolução francesa"

Sistema:

envia prompt

Mostra:

loading

Recebe:

resposta

Salva histórico

---

# 16. Prompt Base da IA

Prompt de sistema:

Você é um professor especialista em ENEM.

Explique assuntos passo a passo.

Utilize linguagem clara.

Sempre:

1. explique
2. dê exemplo
3. mostre dica ENEM
4. destaque erros comuns

Evite respostas excessivamente técnicas.

---

# 17. OpenRouter

Endpoint:

https://openrouter.ai/api/v1/chat/completions

Método:

POST

Exemplo:

```javascript
async function enviarMensagem(msg){

const response = await fetch(
"https://openrouter.ai/api/v1/chat/completions",
{

method:"POST",

headers:{

"Authorization":"Bearer SUA_API",

"Content-Type":"application/json"

},

body:JSON.stringify({

model:"openai/gpt-4.1",

messages:[

{
role:"system",
content:"Você é professor do ENEM"
},

{
role:"user",
content:msg
}

]

})

});

return response.json();

}
```

---

# 18. Modelo Inicial Recomendado

Prioridade:

Qualidade

Sugestão:

openai/gpt-4.1

Alternativas:

anthropic/claude-sonnet

google/gemini-2.5-pro

---

# 19. Estratégia de Upload MVP

Fluxo:

Usuário envia:

PDF

↓

Extrair texto

↓

Enviar conteúdo para IA

↓

Gerar resumo

Bibliotecas futuras:

pdf.js

FileReader API

---

# 20. LocalStorage

Estrutura:

```javascript
historicoChat

historicoPlano

historicoQuestoes

historicoResumo
```

Formato:

```javascript
{

id:"",
data:"",
tipo:"",
conteudo:""

}
```

---

# 21. PWA

Necessário:

manifest.json

service worker

cache:

- HTML
- JS
- ícones
- assets

Objetivo:

abrir sem internet parcialmente

---

# 22. Backlog Priorizado

P0

- Chat IA
- integração OpenRouter
- histórico local
- PWA
- questões ENEM

---

P1

- plano estudo
- resumo automático
- upload

---

P2

- Supabase
- login
- sincronização

---

# 23. Critérios de Aceite

Chat:

Dado usuário enviar pergunta

Quando clicar em enviar

Então sistema responde corretamente

---

Questões:

Dado tema informado

Quando gerar

Então questão estilo ENEM aparece

---

Resumo:

Dado conteúdo enviado

Quando resumir

Então resumo estruturado é exibido

---

# 24. Riscos

R1

Exposição da chave API no frontend

Impacto:
alto

Mitigação futura:

backend proxy

---

R2

Custos OpenRouter

Impacto:
médio

Mitigação:

limitar tamanho prompts

---

R3

Limites de navegador mobile

---

# 25. Evolução Pós-MVP

Fase 2:

- Supabase
- Login
- Sincronização

Fase 3:

- Flashcards
- Simulados
- IA por voz
- OCR avançado
- estatísticas

Fase 4:

- Gamificação
- Ranking
- metas

---

# 26. Métricas

Tempo médio por sessão

Mensagens enviadas

Questões geradas

Resumos criados

Retenção semanal

Tempo de estudo

---

# 27. Decisões Técnicas

Decisão:

Sem framework

Motivo:

reduzir complexidade inicial

---

Decisão:

localStorage

Motivo:

MVP rápido

---

Decisão:

PWA Mobile First

Motivo:

maior público usa celular

---

Decisão:

OpenRouter

Motivo:

acesso a múltiplos modelos

---

FIM