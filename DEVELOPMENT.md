# Guia de Desenvolvimento - ENEM AI Study

## 🎯 Ambiente de Desenvolvimento

### Requisitos

- Node.js (opcional, para servidor local)
- Git
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Chave OpenRouter API

### Setup Inicial

```bash
# 1. Clonar repositório
git clone https://github.com/Kayky-Santos-17/enem_teste.git
cd enem_teste

# 2. Instalar dependências (opcional)
npm install

# 3. Iniciar servidor local
npm start
# ou manualmente:
python -m http.server 8000
```

## 🏗️ Arquitetura

### Camadas

```
┌─────────────────────────────────────┐
│       index.html (UI)               │
│   - Navegação                       │
│   - Formulários                     │
│   - Display de resultados           │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│       app.js (Orquestrador)         │
│   - Roteamento                      │
│   - Event listeners                 │
│   - Renderização de páginas         │
└──────────────┬──────────────────────┘
               │
    ┌──────────┴──────────┬──────────┬──────────┐
    │                     │          │          │
┌───▼────┐ ┌────▼────┐ ┌──▼───┐ ┌──▼───┐ ┌──▼────┐
│chat.js │ │quest.js │ │plan  │ │resum │ │upload │
│Manager │ │Manager  │ │Manager│ │Manager│  │Manager│
└────┬───┘ └────┬────┘ └──┬───┘ └──┬───┘ └──┬────┘
     └─────┬────┴─────┬───┴────┬────┘      │
           │          │        │          │
        ┌──▼──┐    ┌──▼─┐  ┌───▼───┐      │
        │API  │    │STOR│  │UPLOAD │      │
        │     │    │AGE │  │       │      │
        └─────┘    └────┘  └───────┘      │
           │         │                    │
        ┌──▼────────▼────┐     ┌──────────▼─┐
        │ OpenRouter API │     │localStorage│
        │  (ia.openrouter)    │(Persistência)
        └────────────────┘     └────────────┘
```

## 📚 Fluxo de Dados

### Chat

```
Usuário digita msg
    ↓
app.js attachChatListeners()
    ↓
chatManager.sendMessage(msg)
    ↓
apiClient.sendMessage(msg)
    ↓
OpenRouter API
    ↓
Resposta IA
    ↓
Storage.saveItem(histórico)
    ↓
localStorage
    ↓
UI atualizada
```

### Questões

```
Usuário escreve tema
    ↓
questionManager.generateQuestion(topic)
    ↓
apiClient.generateQuestion(topic)
    ↓
OpenRouter com prompt específico
    ↓
JSON com questão + alternativas
    ↓
UI renderiza questão
    ↓
questionManager.checkAnswer(letra)
    ↓
Mostrar resultado + explicação
```

## 🔧 Componentes

### Storage (js/storage.js)

```javascript
// Salvar item
Storage.saveItem(STORAGE_KEYS.CHAT_HISTORY, data)

// Recuperar items
Storage.getItems(STORAGE_KEYS.CHAT_HISTORY)

// Deletar item
Storage.deleteItem(STORAGE_KEYS.CHAT_HISTORY, id)

// Limpar tudo
Storage.clearAll(STORAGE_KEYS.CHAT_HISTORY)

// Últimos N items
Storage.getRecentItems(STORAGE_KEYS.CHAT_HISTORY, 5)
```

### API (js/api.js)

```javascript
// Configurar chave
apiClient.setApiKey('sk-or-...')

// Chat genérico
await apiClient.sendMessage('Sua pergunta')

// Gerar questão
await apiClient.generateQuestion('Tema')

// Gerar plano
await apiClient.generateStudyPlan(subject, time, difficulty)

// Gerar resumo
await apiClient.generateSummary(content)
```

### Managers

#### ChatManager (js/chat.js)
```javascript
chatManager.sendMessage(msg)
chatManager.getMessages()
chatManager.clearMessages()
chatManager.deleteMessage(id)
chatManager.getHistory()
chatManager.clearHistory()
```

#### QuestionManager (js/questoes.js)
```javascript
questionManager.generateQuestion(topic)
questionManager.getCurrentQuestion()
questionManager.checkAnswer(letter)
questionManager.getHistory()
questionManager.getRecentQuestions(limit)
```

#### PlanManager (js/plano.js)
```javascript
planManager.generatePlan(subject, time, difficulty)
planManager.getCurrentPlan()
planManager.getHistory()
planManager.exportPlan()
```

#### SummaryManager (js/resumo.js)
```javascript
summaryManager.generateSummary(content)
summaryManager.getCurrentSummary()
summaryManager.getHistory()
summaryManager.exportSummary(format)
```

#### FileUploadManager (js/upload.js)
```javascript
fileUploadManager.handleFile(file)
fileUploadManager.isValidFile(file)
fileUploadManager.extractContent(file)
```

## 🚀 Adicionar Nova Funcionalidade

### Exemplo: Flashcards

1. Criar `js/flashcards.js`

```javascript
class FlashcardManager {
  constructor() {
    this.cards = [];
    this.loadHistory();
  }
  
  loadHistory() {
    this.cards = Storage.getItems(STORAGE_KEYS.FLASHCARD_HISTORY);
  }
  
  async generateFlashcards(topic) {
    // Implementar...
  }
}

const flashcardManager = new FlashcardManager();
```

2. Adicionar constante em `storage.js`

```javascript
STORAGE_KEYS = {
  // ... existing ...
  FLASHCARD_HISTORY: 'historicoFlashcards'
};
```

3. Adicionar em `index.html` nav

```html
<button class="nav-item" data-nav="flashcards">
  📇 Flashcards
</button>
```

4. Criar método em `app.js`

```javascript
getFlashcardsPage() {
  return `<!-- HTML da página -->`;
}

setupFlashcardsListeners() {
  // Implementar listeners
}
```

5. Adicionar case em `loadPage()`

```javascript
case 'flashcards':
  content = await this.getFlashcardsPage();
  break;
```

6. Adicionar script no HTML

```html
<script src="/js/flashcards.js"></script>
```

## 🧪 Testes Manual

### Checklist

- [ ] Chat com pergunta simples
- [ ] Gerar questão e responder
- [ ] Criar plano de estudo
- [ ] Resumir texto
- [ ] Upload de arquivo TXT
- [ ] Limpar histórico
- [ ] Verificar localStorage
- [ ] Instalar como PWA
- [ ] Funcionar offline
- [ ] Exportar dados

## 📝 Padrões de Código

### Nomeação
- Classes: PascalCase (ChatManager)
- Funções: camelCase (sendMessage)
- Constantes: UPPER_SNAKE_CASE (STORAGE_KEYS)
- IDs HTML: kebab-case (chat-input)

### Comentários
```javascript
// Para uma linha
/* Para múltiplas
   linhas */
/** Para documentação */
```

### Tratamento de Erros
```javascript
try {
  // ação
} catch (error) {
  console.error('Contexto:', error);
  // mostrar para usuário
  throw error;
}
```

## 🐛 Debug

### Console
```javascript
// Logar dados
console.log('variável:', variable);

// Tabular
console.table(Storage.getItems(STORAGE_KEYS.CHAT_HISTORY));

// Timing
console.time('label');
// código
console.timeEnd('label');
```

### LocalStorage
```javascript
// Inspecionar
console.log(localStorage.getItem('historicoChat'));

// Limpar
localStorage.clear();

// Ver tamanho aproximado
const size = new Blob(Object.values(localStorage)).size;
console.log(size / 1024 + 'KB');
```

## 📊 Performance

### Otimizações
- Lazy loading de módulos
- Cache com Service Worker
- Minificação de assets
- Compressão Gzip

### Monitoramento
```javascript
// Medir tempo de operação
const start = performance.now();
// operação
const end = performance.now();
console.log(`Tempo: ${end - start}ms`);
```

## 🔐 Segurança

1. **API Key**: 
   - Nunca commitar chaves
   - Usar backend proxy em produção
   - Considerar env vars

2. **LocalStorage**:
   - Dados em plain text
   - Vulnerável a XSS
   - Para dados sensíveis, usar criptografia

3. **Validação**:
   - Validar entrada do usuário
   - Sanitizar HTML
   - Verificar tamanho de uploads

## 📚 Recursos

- [MDN Web Docs](https://developer.mozilla.org)
- [OpenRouter API Docs](https://openrouter.ai/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

---

**Happy Coding! 🚀**
