// chat.js - Gerenciamento do Chat IA

class ChatManager {
  constructor() {
    this.messages = [];
    this.loadHistory();
  }

  loadHistory() {
    this.messages = Storage.getItems(STORAGE_KEYS.CHAT_HISTORY);
  }

  async sendMessage(userMessage) {
    try {
      // Mostrar mensagem do usuário
      const userMsg = {
        id: Date.now().toString(),
        role: 'user',
        content: userMessage,
        timestamp: new Date().toISOString()
      };
      this.messages.push(userMsg);

      // Obter resposta da IA
      const aiResponse = await apiClient.sendMessage(userMessage);
      
      const aiMsg = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString()
      };
      this.messages.push(aiMsg);

      // Salvar histórico
      Storage.saveItem(STORAGE_KEYS.CHAT_HISTORY, {
        user: userMessage,
        assistant: aiResponse,
        timestamp: new Date().toISOString()
      });

      return aiResponse;
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      throw error;
    }
  }

  getMessages() {
    return this.messages;
  }

  clearMessages() {
    this.messages = [];
  }

  deleteMessage(messageId) {
    this.messages = this.messages.filter(msg => msg.id !== messageId);
  }

  getHistory() {
    return Storage.getItems(STORAGE_KEYS.CHAT_HISTORY);
  }

  clearHistory() {
    Storage.clearAll(STORAGE_KEYS.CHAT_HISTORY);
    this.messages = [];
  }
}

// Instância global
const chatManager = new ChatManager();
