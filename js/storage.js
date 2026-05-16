// storage.js - Gerenciamento de LocalStorage

const STORAGE_KEYS = {
  CHAT_HISTORY: 'historicoChat',
  PLAN_HISTORY: 'historicoPlano',
  QUESTIONS_HISTORY: 'historicoQuestoes',
  SUMMARY_HISTORY: 'historicoResumo'
};

class Storage {
  static saveItem(key, data) {
    try {
      const items = JSON.parse(localStorage.getItem(key) || '[]');
      items.push({
        id: Date.now().toString(),
        data: new Date().toISOString(),
        tipo: key,
        conteudo: data
      });
      localStorage.setItem(key, JSON.stringify(items));
      return true;
    } catch (error) {
      console.error('Erro ao salvar:', error);
      return false;
    }
  }

  static getItems(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '[]');
    } catch (error) {
      console.error('Erro ao recuperar:', error);
      return [];
    }
  }

  static deleteItem(key, id) {
    try {
      const items = JSON.parse(localStorage.getItem(key) || '[]');
      const filtered = items.filter(item => item.id !== id);
      localStorage.setItem(key, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Erro ao deletar:', error);
      return false;
    }
  }

  static clearAll(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Erro ao limpar:', error);
      return false;
    }
  }

  static getRecentItems(key, limit = 5) {
    const items = this.getItems(key);
    return items.slice(-limit).reverse();
  }
}
