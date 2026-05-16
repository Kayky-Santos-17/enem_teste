// api.js - Integração com OpenRouter API

class OpenRouterAPI {
  constructor(apiKey = null) {
    this.baseURL = 'https://openrouter.ai/api/v1/chat/completions';
    this.apiKey = apiKey || localStorage.getItem('openrouter_api_key');
    this.model = 'openai/gpt-4-turbo-preview';
  }

  setApiKey(apiKey) {
    this.apiKey = apiKey;
    localStorage.setItem('openrouter_api_key', apiKey);
  }

  getApiKey() {
    return this.apiKey;
  }

  async sendMessage(userMessage, systemMessage = null) {
    if (!this.apiKey) {
      throw new Error('API key não configurada. Por favor, configure sua chave OpenRouter.');
    }

    const defaultSystem = 'Você é um professor especialista em ENEM. Explique assuntos passo a passo. Utilize linguagem clara e acessível. Sempre: 1) explique o conceito, 2) dê um exemplo prático, 3) mostre uma dica ENEM, 4) destaque erros comuns. Evite respostas excessivamente técnicas.';

    try {
      const response = await fetch(this.baseURL, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'ENEM AI Study'
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: systemMessage || defaultSystem
            },
            {
              role: 'user',
              content: userMessage
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || `API Error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('Erro ao chamar API:', error);
      throw error;
    }
  }

  async generateQuestion(topic) {
    const prompt = `Gere uma questão estilo ENEM sobre o tema: ${topic}

Formato exato (em JSON):
{
  "enunciado": "texto do enunciado",
  "contexto": "contexto/texto base",
  "alternativas": {
    "a": "texto alternativa A",
    "b": "texto alternativa B",
    "c": "texto alternativa C",
    "d": "texto alternativa D",
    "e": "texto alternativa E"
  },
  "resposta_correta": "letra",
  "explicacao": "explicação detalhada"
}`;

    const systemMessage = 'Você é um especialista em questões do ENEM. Gere apenas um objeto JSON válido, sem texto adicional.';
    
    try {
      const response = await this.sendMessage(prompt, systemMessage);
      return JSON.parse(response);
    } catch (error) {
      console.error('Erro ao gerar questão:', error);
      throw error;
    }
  }

  async generateStudyPlan(subject, timeAvailable, difficulty) {
    const prompt = `Crie um plano de estudo personalizado com os seguintes dados:
- Matéria: ${subject}
- Tempo disponível: ${timeAvailable}
- Nível de dificuldade: ${difficulty}

Formato: liste os tópicos em ordem de importância, com tempo estimado para cada um.`;

    try {
      return await this.sendMessage(prompt);
    } catch (error) {
      console.error('Erro ao gerar plano:', error);
      throw error;
    }
  }

  async generateSummary(content) {
    const prompt = `Crie um resumo estruturado do seguinte conteúdo:

${content}

O resumo deve:
1. Identificar conceitos-chave
2. Organizar hierarquicamente
3. Incluir pontos de atenção
4. Ser conciso mas completo`;

    try {
      return await this.sendMessage(prompt);
    } catch (error) {
      console.error('Erro ao gerar resumo:', error);
      throw error;
    }
  }
}

// Instância global
const apiClient = new OpenRouterAPI();
