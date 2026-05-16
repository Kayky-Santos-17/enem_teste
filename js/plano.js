// plano.js - Gerenciamento de Planos de Estudo

class PlanManager {
  constructor() {
    this.currentPlan = null;
    this.history = [];
    this.loadHistory();
  }

  loadHistory() {
    this.history = Storage.getItems(STORAGE_KEYS.PLAN_HISTORY);
  }

  async generatePlan(subject, timeAvailable, difficulty) {
    try {
      const planContent = await apiClient.generateStudyPlan(subject, timeAvailable, difficulty);
      
      this.currentPlan = {
        id: Date.now().toString(),
        subject,
        timeAvailable,
        difficulty,
        content: planContent,
        timestamp: new Date().toISOString()
      };

      Storage.saveItem(STORAGE_KEYS.PLAN_HISTORY, {
        subject,
        timeAvailable,
        difficulty,
        content: planContent,
        timestamp: new Date().toISOString()
      });

      return this.currentPlan;
    } catch (error) {
      console.error('Erro ao gerar plano:', error);
      throw error;
    }
  }

  getCurrentPlan() {
    return this.currentPlan;
  }

  getHistory() {
    return Storage.getItems(STORAGE_KEYS.PLAN_HISTORY);
  }

  getRecentPlans(limit = 5) {
    return Storage.getRecentItems(STORAGE_KEYS.PLAN_HISTORY, limit);
  }

  clearHistory() {
    Storage.clearAll(STORAGE_KEYS.PLAN_HISTORY);
    this.history = [];
  }

  deletePlan(planId) {
    Storage.deleteItem(STORAGE_KEYS.PLAN_HISTORY, planId);
    this.history = this.getHistory();
  }

  exportPlan() {
    if (!this.currentPlan) {
      return null;
    }
    return {
      ...this.currentPlan,
      exportedAt: new Date().toISOString()
    };
  }
}

// Instância global
const planManager = new PlanManager();
