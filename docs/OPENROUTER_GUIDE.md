# Guia de Integração OpenRouter

## 🚀 O que é OpenRouter?

OpenRouter é uma plataforma que oferece acesso a múltiplos modelos de IA com uma API única, facilitando o uso de diferentes provedores (OpenAI, Anthropic, Google, etc.) sem precisar de contas separadas.

## 🔑 Obtendo sua Chave API

### Passo 1: Criar Conta
1. Acesse [openrouter.ai](https://openrouter.ai)
2. Clique em "Sign In" → "Sign Up"
3. Use email ou conta social (Google, GitHub, etc)
4. Confirme seu email

### Passo 2: Gerar Chave API
1. Vá para [https://openrouter.ai/keys](https://openrouter.ai/keys)
2. Clique em "Create New Key"
3. Dê um nome (ex: "ENEM AI Study")
4. Copie a chave (começa com `sk-or-`)
5. **Guarde em lugar seguro!**

### Passo 3: Configurar Créditos
1. Vá para [https://openrouter.ai/account](https://openrouter.ai/account)
2. Adicione um método de pagamento
3. Configure limite de gastos (recomendado: $5-10 por mês)
4. OpenRouter cobra por token usado

## 💰 Custos

### Preços por Modelo (aproximados)

| Modelo | Input | Output | Uso |
|--------|-------|--------|-----|
| GPT-3.5 Turbo | $0.0005/1k | $0.0015/1k | Rápido, barato |
| GPT-4 Turbo | $0.01/1k | $0.03/1k | Melhor qualidade |
| Claude Opus | $0.015/1k | $0.075/1k | Excelente redação |
| Gemini 2.5 | $0 | $0 | Gratuito* |

*Limite de requisições para gratuito

### Exemplo de Custo

Se usar GPT-4 Turbo:
- 1 chat com 500 tokens in + 500 tokens out ≈ $0.02
- 50 chats por dia ≈ $1/dia ≈ $30/mês

**Recomendação**: Comece com GPT-3.5 ou Gemini gratuito

## 🔒 Segurança

### ⚠️ Nunca compartilhe sua chave!

- Não commit no GitHub
- Não compartilhe screenshots
- Não dê para amigos
- Não publique em redes sociais

### Se a chave vazar:

1. Vá em [https://openrouter.ai/keys](https://openrouter.ai/keys)
2. Delete a chave comprometida
3. Crie uma nova chave
4. Atualize no app

### Em Produção

Use um backend proxy:

```
Cliente (sem chave) 
    ↓ 
Seu servidor (com chave)
    ↓
OpenRouter API
```

## 📱 Usando no ENEM AI Study

### 1. Configurar Chave

```
1. Abra o app
2. Clique em ⚙️ (canto superior direito)
3. Cola sua chave: sk-or-...
4. Escolha modelo
5. Clique "✓ Salvar"
```

### 2. Usar Funcionalidades

**Chat**
```
"Explique revolução francesa"
↓
API recebe pergunta
↓
Retorna resposta
```

**Questões**
```
"Genética"
↓
Gera questão + alternativas
↓
Mostra resposta correta + explicação
```

**Plano de Estudo**
```
Matéria: "Biologia"
Tempo: "2h/dia"
Nível: "Intermediário"
↓
Retorna cronograma
```

**Resumo**
```
Cole texto
↓
API processa
↓
Retorna resumo estruturado
```

## 🧪 Testando a API

### No Console do Navegador

```javascript
// Testar conexão
await apiClient.sendMessage("Teste")

// Gerar questão
await apiClient.generateQuestion("Trigonometria")

// Gerar resumo
await apiClient.generateSummary("Digite um texto aqui")
```

### cURL (terminal)

```bash
curl -X POST https://openrouter.ai/api/v1/chat/completions \
  -H "Authorization: Bearer sk-or-SEU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "openai/gpt-4-turbo-preview",
    "messages": [
      {"role": "user", "content": "Olá"}
    ]
  }'
```

## 🎯 Modelos Recomendados

### Para ENEM

1. **GPT-4 Turbo** ⭐⭐⭐⭐⭐
   - Melhor para explicações
   - Questões de qualidade
   - Mais caro

2. **Claude Opus** ⭐⭐⭐⭐
   - Excelente redação
   - Bom custo-benefício
   - Recomendado

3. **Gemini 2.5** ⭐⭐⭐⭐
   - Gratuito
   - Bom desempenho
   - Recomendado para começar

4. **GPT-3.5 Turbo** ⭐⭐⭐
   - Rápido e barato
   - Menos profundo
   - Bom para chats rápidos

## 📊 Monitorando Uso

### Dashboard OpenRouter

1. Vá em [https://openrouter.ai/activity](https://openrouter.ai/activity)
2. Veja todas as suas requisições
3. Custos acumulados
4. Modelos mais usados
5. Taxa de erro

### Dicas de Economia

1. Use Claude ou Gemini quando possível
2. Limite tamanho de prompts
3. Reutilize contexto (não repita perguntas)
4. Cache de respostas localmente
5. Implemente rate limiting

## 🔄 Rate Limiting

OpenRouter tem limites:

- Novos usuários: ~20 req/min
- Usuários verificados: Maior limite
- Limite total de tokens: Varia por modelo

### Implementar no App

```javascript
class RateLimiter {
  constructor(limit = 10, window = 60000) {
    this.limit = limit;
    this.window = window;
    this.requests = [];
  }

  async canRequest() {
    const now = Date.now();
    this.requests = this.requests.filter(t => t > now - this.window);
    
    if (this.requests.length >= this.limit) {
      return false;
    }
    
    this.requests.push(now);
    return true;
  }
}
```

## ❌ Troubleshooting

### Erro: "401 Unauthorized"
- [ ] Chave está correta?
- [ ] Chave começa com `sk-or-`?
- [ ] Chave não expirou?
- [ ] Deletou a chave no OpenRouter?

### Erro: "429 Too Many Requests"
- Aguarde alguns minutos
- Implementar retry com backoff
- Verificar limite da conta

### Erro: "500 Internal Server Error"
- Problema no OpenRouter
- Tente novamente em 1 minuto
- Verifique status em status.openrouter.ai

### Resposta vazia
- Chave pode estar sem créditos
- Adicione método de pagamento
- Verifique limite de gastos

## 📚 Recursos

- [OpenRouter Docs](https://openrouter.ai/docs)
- [API Reference](https://openrouter.ai/docs/api/v1)
- [Status Page](https://status.openrouter.ai)
- [Community Forum](https://openrouter.io)

## 💡 Dicas Avançadas

### 1. System Prompts Efetivos

```javascript
const systemMessage = `
Você é um professor especialista em ENEM com 20 anos de experiência.
Suas respostas devem:
- Ser clara e objetiva
- Incluir exemplos práticos
- Apontar erros comuns
- Ser motivadora

Sempre estruture em: Conceito → Exemplo → Dica ENEM
`;
```

### 2. Prompts Estruturados

```javascript
const prompt = `
CONTEXTO: Estou estudando para ENEM

PERGUNTA: Explique fotossíntese

FORMATO ESPERADO:
1. Definição simples
2. Fórmula química
3. Etapas principais
4. Dica ENEM
5. Exercício exemplo
`;
```

### 3. Caching

```javascript
// Cache de respostas
const cache = {};

async function sendMessageCached(msg) {
  if (cache[msg]) {
    return cache[msg];
  }
  
  const response = await apiClient.sendMessage(msg);
  cache[msg] = response;
  return response;
}
```

---

**Dúvidas? Abra uma issue no GitHub!** 🚀
