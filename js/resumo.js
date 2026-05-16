// resumo.js - Gerenciamento de Resumos Automáticos

class SummaryManager {
  constructor() {
    this.currentSummary = null;
    this.history = [];
    this.loadHistory();
  }

  loadHistory() {
    this.history = Storage.getItems(STORAGE_KEYS.SUMMARY_HISTORY);
  }

  async generateSummary(content) {
    try {
      const summaryContent = await apiClient.generateSummary(content);
      
      this.currentSummary = {
        id: Date.now().toString(),
        originalContent: content.substring(0, 200) + '...',
        contentLength: content.length,
        summary: summaryContent,
        timestamp: new Date().toISOString()
      };

      Storage.saveItem(STORAGE_KEYS.SUMMARY_HISTORY, {
        originalContent: content.substring(0, 200),
        contentLength: content.length,
        summary: summaryContent,
        timestamp: new Date().toISOString()
      });

      return this.currentSummary;
    } catch (error) {
      console.error('Erro ao gerar resumo:', error);
      throw error;
    }
  }

  getCurrentSummary() {
    return this.currentSummary;
  }

  getHistory() {
    return Storage.getItems(STORAGE_KEYS.SUMMARY_HISTORY);
  }

  getRecentSummaries(limit = 5) {
    return Storage.getRecentItems(STORAGE_KEYS.SUMMARY_HISTORY, limit);
  }

  clearHistory() {
    Storage.clearAll(STORAGE_KEYS.SUMMARY_HISTORY);
    this.history = [];
  }

  deleteSummary(summaryId) {
    Storage.deleteItem(STORAGE_KEYS.SUMMARY_HISTORY, summaryId);
    this.history = this.getHistory();
  }

  exportSummary(format = 'text') {
    if (!this.currentSummary) {
      return null;
    }

    if (format === 'json') {
      return JSON.stringify(this.currentSummary, null, 2);
    }
    
    return this.currentSummary.summary;
  }
}

// Instância global
const summaryManager = new SummaryManager();
