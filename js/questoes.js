// questoes.js - Gerenciamento de Questões estilo ENEM

class QuestionManager {
  constructor() {
    this.currentQuestion = null;
    this.history = [];
    this.loadHistory();
  }

  loadHistory() {
    this.history = Storage.getItems(STORAGE_KEYS.QUESTIONS_HISTORY);
  }

  async generateQuestion(topic) {
    try {
      const question = await apiClient.generateQuestion(topic);
      this.currentQuestion = {
        ...question,
        id: Date.now().toString(),
        topic: topic,
        timestamp: new Date().toISOString()
      };
      
      Storage.saveItem(STORAGE_KEYS.QUESTIONS_HISTORY, {
        topic: topic,
        question: question,
        timestamp: new Date().toISOString()
      });

      return this.currentQuestion;
    } catch (error) {
      console.error('Erro ao gerar questão:', error);
      throw error;
    }
  }

  getCurrentQuestion() {
    return this.currentQuestion;
  }

  checkAnswer(selectedAlternative) {
    if (!this.currentQuestion) {
      return null;
    }

    const isCorrect = selectedAlternative.toLowerCase() === this.currentQuestion.resposta_correta.toLowerCase();
    
    return {
      isCorrect,
      selectedAlternative,
      correctAnswer: this.currentQuestion.resposta_correta,
      explanation: this.currentQuestion.explicacao
    };
  }

  getHistory() {
    return Storage.getItems(STORAGE_KEYS.QUESTIONS_HISTORY);
  }

  getRecentQuestions(limit = 10) {
    return Storage.getRecentItems(STORAGE_KEYS.QUESTIONS_HISTORY, limit);
  }

  clearHistory() {
    Storage.clearAll(STORAGE_KEYS.QUESTIONS_HISTORY);
    this.history = [];
  }

  deleteQuestion(questionId) {
    Storage.deleteItem(STORAGE_KEYS.QUESTIONS_HISTORY, questionId);
    this.history = this.getHistory();
  }
}

// Instância global
const questionManager = new QuestionManager();
