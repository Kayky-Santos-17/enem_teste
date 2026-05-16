# ENEM AI Study - Aplicação Completa

Uma aplicação web progressiva (PWA) mobile-first para ajudar estudantes do ENEM a estudar com o suporte de Inteligência Artificial.

## 🚀 Funcionalidades

### ✅ Implementadas (MVP)

- **💬 Chat IA** - Converse com um professor especialista em ENEM
- **📝 Questões ENEM** - Gere questões estilo ENEM por tema
- **📚 Plano de Estudo** - Crie cronogramas personalizados
- **✏️ Resumos** - Resuma automaticamente seus textos
- **📁 Upload de Arquivos** - Envie TXT, PDF, JPG, PNG
- **💾 Histórico Local** - Todos os dados salvos no localStorage
- **📱 PWA** - Instale como aplicativo no celular
- **🔌 Offline Parcial** - Funcione parcialmente sem internet
- **⚙️ Configurações** - Gerencie sua chave API

## 📋 Pré-requisitos

1. **Chave OpenRouter API**
   - Acesse [openrouter.ai](https://openrouter.ai)
   - Crie uma conta
   - Gere uma chave API
   - Copie a chave (formato: `sk-or-...`)

## 🎯 Como Usar

### 1. Clonar e Executar Localmente

```bash
# Clonar repositório
git clone https://github.com/Kayky-Santos-17/enem_teste.git
cd enem_teste

# Executar servidor local (recomendado com Python)
python -m http.server 8000

# Ou com Node.js
npx http-server

# Acesse http://localhost:8000
```

### 2. Configurar API Key

1. Abra o app
2. Clique em ⚙️ (canto superior direito)
3. Cole sua chave OpenRouter
4. Escolha o modelo de IA (GPT-4 recomendado)
5. Clique em "✓ Salvar Configurações"

### 3. Usar a Aplicação

**Home**: Visão geral e acesso rápido às funcionalidades

**Chat**: 
- Digite sua pergunta
- Clique em "Enviar"
- Receba respostas de um professor especialista

**Questões**:
- Digite um tema (ex: "Função Quadrática")
- Clique em "Gerar"
- Resolva a questão
- Clique em "Verificar Resposta"

**Plano de Estudo**:
- Informe a matéria
- Tempo disponível
- Nível de dificuldade
- Clique em "Gerar Plano"
- Exporte em TXT se desejar

**Resumo**:
- Cole um texto OU envie um arquivo
- Clique em "Gerar Resumo"
- Exporte em TXT se desejar

## 📁 Estrutura de Pastas

```
enem_teste/
├── index.html              # Página principal
├── manifest.json           # Configuração PWA
├── service-worker.js       # Cache para offline
├── js/
│   ├── app.js             # Lógica principal
│   ├── api.js             # OpenRouter API
│   ├── storage.js         # LocalStorage
│   ├── chat.js            # Chat IA
│   ├── questoes.js        # Gerador de questões
│   ├── plano.js           # Gerador de planos
│   ├── resumo.js          # Resumidor
│   └── upload.js          # Upload de arquivos
├── docs/
│   └── PRD.md             # Especificação do produto
└── README.md              # Este arquivo
```

## 🔧 Requisitos Técnicos

- HTML5 + CSS3 + JavaScript Vanilla
- Tailwind CSS via CDN
- localStorage para persistência
- Service Worker para PWA
- OpenRouter API

## 🌐 Deploy

### Vercel (Recomendado)

```bash
npm i -g vercel
vercel
# Siga as instruções
```

### Netlify

```bash
# Fazer drag & drop da pasta no site netlify.com
# Ou usar CLI:
npm i -g netlify-cli
netlify deploy --prod --dir .
```

### GitHub Pages

```bash
# Push para GitHub e ativar Pages nas configurações
git push origin main
```

## 💡 Dicas

1. **API Key Segura**: 
   - No MVP, a chave fica no localStorage do browser
   - Para produção, use um backend proxy
   - Veja o comentário em `js/api.js`

2. **Modelos IA Disponíveis**:
   - GPT-4 Turbo (melhor qualidade)
   - GPT-3.5 Turbo (mais rápido)
   - Claude Opus (excelente)
   - Gemini 2.5 Pro (grátis)

3. **Otimizações**:
   - App funciona offline com conteúdo em cache
   - LocalStorage preserva histórico
   - PWA pode ser instalado no celular
   - Mobile-first design

## 📊 Dados Armazenados

- `historicoChat` - Conversas
- `historicoQuestoes` - Questões geradas
- `historicoPlano` - Planos criados
- `historicoResumo` - Resumos feitos
- `openrouter_api_key` - Sua chave (criptografar em produção!)

## 🚀 Próximas Fases

### Fase 2
- Login com Supabase
- Sincronização entre dispositivos
- Histórico em nuvem

### Fase 3
- Flashcards
- Simulados completos
- IA por voz
- OCR avançado com pdf.js
- Estatísticas de estudo

### Fase 4
- Gamificação
- Ranking de usuários
- Metas e badges

## ⚠️ Riscos e Mitigações

| Risco | Impacto | Mitigação |
|-------|---------|-----------|
| Exposição API Key | Alto | Usar backend proxy em produção |
| Limite de requisições | Médio | Implementar rate limiting |
| Dados perdidos | Alto | Adicionar backup automático |

## 📝 Prompts da IA

### Sistema
```
Você é um professor especialista em ENEM. 
Explique assuntos passo a passo. 
Utilize linguagem clara e acessível. 
Sempre: 1) explique o conceito, 2) dê um exemplo prático, 
3) mostre uma dica ENEM, 4) destaque erros comuns.
```

## 🤝 Contribuindo

Encontrou um bug? Quer adicionar uma funcionalidade?

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Suporte

Dúvidas ou problemas?

- 📧 Email: seu-email@exemplo.com
- 🐛 Issues: [GitHub Issues](https://github.com/Kayky-Santos-17/enem_teste/issues)
- 💬 Discord: [Link do servidor]

## 🙏 Agradecimentos

- [OpenRouter](https://openrouter.ai) pelos modelos IA
- [Tailwind CSS](https://tailwindcss.com) pelo design
- Comunidade ENEM por feedback

---

**Made with ❤️ para ajudar estudantes do ENEM**

ENEM AI Study v1.0 • MVP • Maio 2026
