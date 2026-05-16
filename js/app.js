// app.js - Inicialização geral da aplicação

class App {
  constructor() {
    this.currentPage = 'home';
    this.init();
  }

  async init() {
    // Registrar service worker
    if ('serviceWorker' in navigator) {
      try {
        await navigator.serviceWorker.register('/service-worker.js');
        console.log('Service Worker registrado com sucesso');
      } catch (error) {
        console.error('Erro ao registrar Service Worker:', error);
      }
    }

    // Configurar listeners de navegação
    this.setupNavigation();
    
    // Carregar página inicial
    this.loadPage('home');
  }

  setupNavigation() {
    const navItems = document.querySelectorAll('[data-nav]');
    navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const page = item.getAttribute('data-nav');
        this.loadPage(page);
      });
    });
  }

  async loadPage(page) {
    try {
      this.currentPage = page;
      const mainContent = document.getElementById('main-content');
      
      if (!mainContent) {
        console.error('Elemento main-content não encontrado');
        return;
      }

      let content = '';
      
      switch (page) {
        case 'home':
          content = this.getHomePage();
          break;
        case 'chat':
          content = await this.getChatPage();
          break;
        case 'questoes':
          content = await this.getQuestionsPage();
          break;
        case 'plano':
          content = await this.getPlanPage();
          break;
        case 'resumo':
          content = await this.getSummaryPage();
          break;
        default:
          content = this.getHomePage();
      }

      mainContent.innerHTML = content;
      this.attachEventListeners(page);
    } catch (error) {
      console.error('Erro ao carregar página:', error);
    }
  }

  getHomePage() {
    const recentChat = Storage.getRecentItems(STORAGE_KEYS.CHAT_HISTORY, 1);
    const recentQuestion = Storage.getRecentItems(STORAGE_KEYS.QUESTIONS_HISTORY, 1);
    
    return `
      <div class="space-y-6 pb-20">
        <!-- Header -->
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6 rounded-lg">
          <h1 class="text-3xl font-bold mb-2">Olá! 👋</h1>
          <p class="text-blue-100">Pronto para estudar hoje?</p>
        </div>

        <!-- Cards de Funcionalidades -->
        <div class="space-y-3">
          <div class="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition" data-nav="chat">
            <div class="flex items-start">
              <div class="text-3xl mr-3">💬</div>
              <div>
                <h3 class="font-bold text-lg">Tirar Dúvidas</h3>
                <p class="text-gray-600 text-sm">Chat com IA especialista</p>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition" data-nav="questoes">
            <div class="flex items-start">
              <div class="text-3xl mr-3">📝</div>
              <div>
                <h3 class="font-bold text-lg">Gerar Questões</h3>
                <p class="text-gray-600 text-sm">Questões estilo ENEM</p>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition" data-nav="plano">
            <div class="flex items-start">
              <div class="text-3xl mr-3">📚</div>
              <div>
                <h3 class="font-bold text-lg">Criar Plano</h3>
                <p class="text-gray-600 text-sm">Plano de estudo personalizado</p>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition" data-nav="resumo">
            <div class="flex items-start">
              <div class="text-3xl mr-3">✏️</div>
              <div>
                <h3 class="font-bold text-lg">Resumir</h3>
                <p class="text-gray-600 text-sm">Resumos automáticos</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Histórico Recente -->
        ${recentChat.length > 0 || recentQuestion.length > 0 ? `
          <div>
            <h2 class="font-bold text-lg mb-3">Recentes</h2>
            <div class="space-y-2">
              ${recentChat.length > 0 ? `
                <div class="bg-gray-50 p-3 rounded-lg text-sm cursor-pointer" data-nav="chat">
                  <p class="text-gray-600">💬 ${recentChat[0].conteudo.user?.substring(0, 50)}...</p>
                </div>
              ` : ''}
              ${recentQuestion.length > 0 ? `
                <div class="bg-gray-50 p-3 rounded-lg text-sm cursor-pointer" data-nav="questoes">
                  <p class="text-gray-600">📝 ${recentQuestion[0].conteudo.topic?.substring(0, 50)}...</p>
                </div>
              ` : ''}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  async getChatPage() {
    return `
      <div class="space-y-4 pb-20">
        <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg">
          <h1 class="text-2xl font-bold">💬 Chat IA</h1>
          <p class="text-blue-100 text-sm">Tire suas dúvidas sobre qualquer assunto</p>
        </div>

        <!-- Mensagens -->
        <div id="chat-messages" class="space-y-3 min-h-96 max-h-96 overflow-y-auto">
          <!-- Mensagens carregadas aqui -->
        </div>

        <!-- Input -->
        <div class="bg-white fixed bottom-0 left-0 right-0 p-4 border-t">
          <div class="flex gap-2">
            <input 
              type="text" 
              id="chat-input" 
              placeholder="Digite sua pergunta..."
              class="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
              id="chat-send-btn"
              class="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Enviar
            </button>
          </div>
          <div id="api-key-warning" class="text-xs text-red-600 mt-2 hidden">
            Chave API não configurada. Clique em ⚙️ para configurar.
          </div>
        </div>

        <button 
          id="clear-chat-btn"
          class="bg-red-100 text-red-700 px-3 py-1 rounded text-sm hover:bg-red-200 transition"
        >
          Limpar histórico
        </button>
      </div>
    `;
  }

  async getQuestionsPage() {
    return `
      <div class="space-y-4 pb-20">
        <div class="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg">
          <h1 class="text-2xl font-bold">📝 Questões ENEM</h1>
          <p class="text-green-100 text-sm">Pratique com questões geradas por IA</p>
        </div>

        <!-- Input para tema -->
        <div class="bg-white p-4 rounded-lg shadow">
          <label class="block font-semibold mb-2">Tema da Questão:</label>
          <div class="flex gap-2 mb-3">
            <input 
              type="text" 
              id="question-topic" 
              placeholder="Ex: Revolução Francesa, Matemática Financeira..."
              class="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button 
              id="generate-question-btn"
              class="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition"
            >
              Gerar
            </button>
          </div>
        </div>

        <!-- Questão -->
        <div id="question-container" class="hidden bg-white p-4 rounded-lg shadow space-y-4">
          <!-- Questão carregada aqui -->
        </div>

        <button 
          id="clear-questions-btn"
          class="bg-red-100 text-red-700 px-3 py-1 rounded text-sm hover:bg-red-200 transition"
        >
          Limpar histórico
        </button>
      </div>
    `;
  }

  async getPlanPage() {
    return `
      <div class="space-y-4 pb-20">
        <div class="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg">
          <h1 class="text-2xl font-bold">📚 Plano de Estudo</h1>
          <p class="text-purple-100 text-sm">Crie um cronograma personalizado</p>
        </div>

        <!-- Formulário -->
        <div class="bg-white p-4 rounded-lg shadow space-y-3">
          <div>
            <label class="block font-semibold mb-2">Matéria:</label>
            <input 
              type="text" 
              id="plan-subject" 
              placeholder="Ex: Biologia, História..."
              class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label class="block font-semibold mb-2">Tempo Disponível:</label>
            <input 
              type="text" 
              id="plan-time" 
              placeholder="Ex: 2 horas por dia, 5 dias por semana..."
              class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label class="block font-semibold mb-2">Nível de Dificuldade:</label>
            <select id="plan-difficulty" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
              <option value="iniciante">Iniciante</option>
              <option value="intermediario">Intermediário</option>
              <option value="avancado">Avançado</option>
            </select>
          </div>

          <button 
            id="generate-plan-btn"
            class="w-full bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition"
          >
            Gerar Plano
          </button>
        </div>

        <!-- Plano -->
        <div id="plan-container" class="hidden bg-white p-4 rounded-lg shadow">
          <!-- Plano carregado aqui -->
        </div>

        <button 
          id="clear-plans-btn"
          class="bg-red-100 text-red-700 px-3 py-1 rounded text-sm hover:bg-red-200 transition"
        >
          Limpar histórico
        </button>
      </div>
    `;
  }

  async getSummaryPage() {
    return `
      <div class="space-y-4 pb-20">
        <div class="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-lg">
          <h1 class="text-2xl font-bold">✏️ Resumir Conteúdo</h1>
          <p class="text-orange-100 text-sm">Resumos automáticos de seus textos</p>
        </div>

        <!-- Opções de entrada -->
        <div class="bg-white p-4 rounded-lg shadow space-y-3">
          <div>
            <label class="block font-semibold mb-2">Cole seu texto aqui:</label>
            <textarea 
              id="summary-input" 
              placeholder="Cole o conteúdo que deseja resumir..."
              class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 h-32"
            ></textarea>
          </div>

          <div class="border-y py-3">
            <p class="text-sm text-gray-600 text-center">OU</p>
          </div>

          <div>
            <label class="block font-semibold mb-2">Envie um arquivo:</label>
            <input 
              type="file" 
              id="summary-file" 
              accept=".txt,.pdf,.jpg,.jpeg,.png"
              class="w-full px-4 py-2 border rounded-lg"
            />
            <p class="text-xs text-gray-500 mt-1">Aceitos: TXT, PDF, JPG, PNG (até 10MB)</p>
          </div>

          <button 
            id="generate-summary-btn"
            class="w-full bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition"
          >
            Gerar Resumo
          </button>
        </div>

        <!-- Resumo -->
        <div id="summary-container" class="hidden bg-white p-4 rounded-lg shadow">
          <!-- Resumo carregado aqui -->
        </div>

        <button 
          id="clear-summaries-btn"
          class="bg-red-100 text-red-700 px-3 py-1 rounded text-sm hover:bg-red-200 transition"
        >
          Limpar histórico
        </button>
      </div>
    `;
  }

  attachEventListeners(page) {
    if (page === 'home') {
      document.querySelectorAll('[data-nav]').forEach(el => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          const targetPage = el.getAttribute('data-nav');
          this.loadPage(targetPage);
        });
      });
    }

    if (page === 'chat') {
      this.setupChatListeners();
    } else if (page === 'questoes') {
      this.setupQuestionsListeners();
    } else if (page === 'plano') {
      this.setupPlanListeners();
    } else if (page === 'resumo') {
      this.setupSummaryListeners();
    }
  }

  setupChatListeners() {
    const sendBtn = document.getElementById('chat-send-btn');
    const input = document.getElementById('chat-input');
    const clearBtn = document.getElementById('clear-chat-btn');
    const messagesContainer = document.getElementById('chat-messages');
    const apiKeyWarning = document.getElementById('api-key-warning');

    // Verificar se API key está configurada
    if (!apiClient.getApiKey()) {
      apiKeyWarning.classList.remove('hidden');
    }

    const loadMessages = () => {
      messagesContainer.innerHTML = '';
      const messages = chatManager.getHistory();
      messages.forEach(msg => {
        const div = document.createElement('div');
        div.className = 'bg-gray-50 p-3 rounded-lg text-sm';
        div.innerHTML = `
          <p class="font-semibold text-gray-700">${msg.tipo === STORAGE_KEYS.CHAT_HISTORY ? 'Chat' : 'Você'}:</p>
          <p class="text-gray-600 mt-1"><strong>Você:</strong> ${msg.conteudo.user}</p>
          <p class="text-gray-700 mt-2"><strong>IA:</strong> ${msg.conteudo.assistant}</p>
          <p class="text-gray-500 text-xs mt-2">${new Date(msg.data).toLocaleString()}</p>
        `;
        messagesContainer.appendChild(div);
      });
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    };

    const sendMessage = async () => {
      const message = input.value.trim();
      if (!message) return;

      if (!apiClient.getApiKey()) {
        alert('Por favor, configure sua chave API OpenRouter');
        return;
      }

      input.value = '';
      input.disabled = true;
      sendBtn.disabled = true;
      sendBtn.textContent = 'Enviando...';

      try {
        await chatManager.sendMessage(message);
        loadMessages();
      } catch (error) {
        alert('Erro ao enviar mensagem: ' + error.message);
      } finally {
        input.disabled = false;
        sendBtn.disabled = false;
        sendBtn.textContent = 'Enviar';
      }
    };

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });

    clearBtn.addEventListener('click', () => {
      if (confirm('Tem certeza que deseja limpar o histórico?')) {
        chatManager.clearHistory();
        loadMessages();
      }
    });

    loadMessages();
  }

  setupQuestionsListeners() {
    const generateBtn = document.getElementById('generate-question-btn');
    const topicInput = document.getElementById('question-topic');
    const container = document.getElementById('question-container');
    const clearBtn = document.getElementById('clear-questions-btn');

    const displayQuestion = (question) => {
      if (!question) return;
      
      container.innerHTML = `
        <div>
          <h3 class="font-bold text-lg mb-3">Questão</h3>
          <p class="text-gray-700 mb-2">${question.enunciado}</p>
          ${question.contexto ? `<div class="bg-gray-50 p-3 rounded mb-3 text-sm">${question.contexto}</div>` : ''}
        </div>
        
        <div>
          <h4 class="font-semibold mb-2">Alternativas:</h4>
          <div class="space-y-2">
            ${['a', 'b', 'c', 'd', 'e'].map(letter => `
              <label class="flex items-center p-2 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input type="radio" name="answer" value="${letter}" class="mr-2"/>
                <span><strong>${letter.toUpperCase()})</strong> ${question.alternativas[letter]}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <button id="check-answer-btn" class="w-full bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition mt-3">
          Verificar Resposta
        </button>

        <div id="result-container"></div>
      `;

      container.classList.remove('hidden');

      document.getElementById('check-answer-btn').addEventListener('click', () => {
        const selected = document.querySelector('input[name="answer"]:checked');
        if (!selected) {
          alert('Selecione uma alternativa');
          return;
        }

        const result = questionManager.checkAnswer(selected.value);
        const resultDiv = document.getElementById('result-container');
        resultDiv.innerHTML = `
          <div class="mt-3 p-3 rounded-lg ${result.isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}">
            <p class="font-bold ${result.isCorrect ? 'text-green-700' : 'text-red-700'}">
              ${result.isCorrect ? '✓ Resposta Correta!' : '✗ Resposta Incorreta'}
            </p>
            <p class="text-sm mt-2"><strong>Resposta correta:</strong> ${result.correctAnswer.toUpperCase()}</p>
            <p class="text-sm mt-2"><strong>Explicação:</strong> ${result.explanation}</p>
          </div>
        `;
      });
    };

    const generateQuestion = async () => {
      const topic = topicInput.value.trim();
      if (!topic) {
        alert('Digite um tema');
        return;
      }

      generateBtn.disabled = true;
      generateBtn.textContent = 'Gerando...';

      try {
        const question = await questionManager.generateQuestion(topic);
        displayQuestion(question);
        topicInput.value = '';
      } catch (error) {
        alert('Erro ao gerar questão: ' + error.message);
      } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Gerar';
      }
    };

    generateBtn.addEventListener('click', generateQuestion);
    topicInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') generateQuestion();
    });

    clearBtn.addEventListener('click', () => {
      if (confirm('Tem certeza que deseja limpar o histórico?')) {
        questionManager.clearHistory();
      }
    });

    if (questionManager.getCurrentQuestion()) {
      displayQuestion(questionManager.getCurrentQuestion());
    }
  }

  setupPlanListeners() {
    const generateBtn = document.getElementById('generate-plan-btn');
    const subjectInput = document.getElementById('plan-subject');
    const timeInput = document.getElementById('plan-time');
    const difficultySelect = document.getElementById('plan-difficulty');
    const container = document.getElementById('plan-container');
    const clearBtn = document.getElementById('clear-plans-btn');

    const displayPlan = (plan) => {
      if (!plan) return;
      
      container.innerHTML = `
        <div>
          <h3 class="font-bold text-lg mb-2">${plan.subject}</h3>
          <p class="text-sm text-gray-600 mb-3">
            Tempo: ${plan.timeAvailable} | Nível: ${plan.difficulty}
          </p>
          <div class="whitespace-pre-wrap text-sm text-gray-700 mb-3">${plan.content}</div>
          <button id="export-plan-btn" class="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition">
            Exportar Plano
          </button>
        </div>
      `;

      container.classList.remove('hidden');

      document.getElementById('export-plan-btn').addEventListener('click', () => {
        const planData = planManager.exportPlan();
        const text = `PLANO DE ESTUDO\n${planData.subject}\nTempo: ${planData.timeAvailable}\nNível: ${planData.difficulty}\n\n${planData.content}`;
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `plano-${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      });
    };

    const generatePlan = async () => {
      const subject = subjectInput.value.trim();
      const time = timeInput.value.trim();
      const difficulty = difficultySelect.value;

      if (!subject || !time) {
        alert('Preencha todos os campos');
        return;
      }

      generateBtn.disabled = true;
      generateBtn.textContent = 'Gerando...';

      try {
        const plan = await planManager.generatePlan(subject, time, difficulty);
        displayPlan(plan);
      } catch (error) {
        alert('Erro ao gerar plano: ' + error.message);
      } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Gerar Plano';
      }
    };

    generateBtn.addEventListener('click', generatePlan);
    clearBtn.addEventListener('click', () => {
      if (confirm('Tem certeza que deseja limpar o histórico?')) {
        planManager.clearHistory();
      }
    });

    if (planManager.getCurrentPlan()) {
      displayPlan(planManager.getCurrentPlan());
    }
  }

  setupSummaryListeners() {
    const generateBtn = document.getElementById('generate-summary-btn');
    const textInput = document.getElementById('summary-input');
    const fileInput = document.getElementById('summary-file');
    const container = document.getElementById('summary-container');
    const clearBtn = document.getElementById('clear-summaries-btn');

    const displaySummary = (summary) => {
      if (!summary) return;
      
      container.innerHTML = `
        <div>
          <h3 class="font-bold text-lg mb-2">Resumo Gerado</h3>
          <div class="whitespace-pre-wrap text-sm text-gray-700 mb-3">${summary.summary}</div>
          <p class="text-xs text-gray-500">Conteúdo original: ${summary.contentLength} caracteres</p>
          <button id="export-summary-btn" class="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 transition mt-3">
            Exportar Resumo
          </button>
        </div>
      `;

      container.classList.remove('hidden');

      document.getElementById('export-summary-btn').addEventListener('click', () => {
        const text = summaryManager.exportSummary('text');
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `resumo-${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      });
    };

    const generateSummary = async () => {
      let content = textInput.value.trim();

      if (fileInput.files.length > 0) {
        try {
          content = await fileUploadManager.handleFile(fileInput.files[0]);
        } catch (error) {
          alert('Erro ao processar arquivo: ' + error.message);
          return;
        }
      }

      if (!content) {
        alert('Digite um texto ou selecione um arquivo');
        return;
      }

      generateBtn.disabled = true;
      generateBtn.textContent = 'Gerando...';

      try {
        const summary = await summaryManager.generateSummary(content);
        displaySummary(summary);
        textInput.value = '';
        fileInput.value = '';
      } catch (error) {
        alert('Erro ao gerar resumo: ' + error.message);
      } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Gerar Resumo';
      }
    };

    generateBtn.addEventListener('click', generateSummary);
    clearBtn.addEventListener('click', () => {
      if (confirm('Tem certeza que deseja limpar o histórico?')) {
        summaryManager.clearHistory();
      }
    });

    if (summaryManager.getCurrentSummary()) {
      displaySummary(summaryManager.getCurrentSummary());
    }
  }
}

// Inicializar app quando DOM estiver pronto
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new App();
});
