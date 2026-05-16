// upload.js - Gerenciamento de Upload de Arquivos

class FileUploadManager {
  constructor() {
    this.allowedTypes = ['text/plain', 'image/jpeg', 'image/png', 'application/pdf'];
    this.maxFileSize = 10 * 1024 * 1024; // 10MB
  }

  async handleFile(file) {
    // Validar arquivo
    if (!this.isValidFile(file)) {
      throw new Error('Arquivo inválido. Aceitos: TXT, JPG, PNG, PDF. Máximo 10MB.');
    }

    try {
      const content = await this.extractContent(file);
      return content;
    } catch (error) {
      console.error('Erro ao processar arquivo:', error);
      throw error;
    }
  }

  isValidFile(file) {
    if (!file) return false;
    if (file.size > this.maxFileSize) return false;
    
    const mimeType = file.type;
    const fileName = file.name.toLowerCase();
    
    // Validar MIME type
    if (!this.allowedTypes.includes(mimeType)) {
      // Validar por extensão também
      const ext = fileName.split('.').pop();
      if (!['txt', 'jpg', 'jpeg', 'png', 'pdf'].includes(ext)) {
        return false;
      }
    }

    return true;
  }

  async extractContent(file) {
    const fileName = file.name.toLowerCase();

    if (fileName.endsWith('.txt')) {
      return await this.readTextFile(file);
    } else if (fileName.endsWith('.pdf')) {
      return await this.readPdfFile(file);
    } else if (fileName.match(/\.(jpg|jpeg|png)$/i)) {
      return await this.readImageFile(file);
    }

    throw new Error('Tipo de arquivo não suportado');
  }

  readTextFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = reject;
      reader.readAsText(file);
    });
  }

  readImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        // Para imagens, retornar informação básica
        // OCR avançado fica para fase futura
        resolve(`[Imagem: ${file.name}]\nTamanho: ${(file.size / 1024).toFixed(2)}KB\nTipo: ${file.type}\n\nNota: Para extrair texto de imagens, use a funcionalidade OCR avançado (disponível em versões futuras).`);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async readPdfFile(file) {
    // MVP: retornar mensagem informativa
    // Processamento real fica para fase futura com pdf.js
    return `[Arquivo PDF: ${file.name}]\nTamanho: ${(file.size / 1024).toFixed(2)}KB\n\nNota: Para extrair texto de PDFs, use a funcionalidade avançada (disponível em versões futuras).\n\nAlternativa: Copie e cole o texto do PDF diretamente no resumidor.`;
  }

  validateImageUrl(url) {
    try {
      new URL(url);
      return /^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(url);
    } catch {
      return false;
    }
  }

  async loadImageFromUrl(url) {
    if (!this.validateImageUrl(url)) {
      throw new Error('URL de imagem inválida');
    }
    
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      return await this.readImageFile(blob);
    } catch (error) {
      throw new Error('Erro ao carregar imagem da URL');
    }
  }
}

// Instância global
const fileUploadManager = new FileUploadManager();
