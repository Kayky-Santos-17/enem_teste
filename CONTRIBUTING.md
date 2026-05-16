# Guia de Contribuição - ENEM AI Study

## 🎯 Seja Bem-vindo!

Obrigado por considerar contribuir para ENEM AI Study! Este é um projeto para ajudar estudantes do ENEM através de IA, e toda ajuda é bem-vinda.

## 📋 Código de Conduta

Este projeto adota um Código de Conduta inclusivo para garantir um ambiente acolhedor.

- Seja respeitoso com outros contribuidores
- Não tolere assédio ou discriminação
- Seja construtivo em suas críticas
- Foque no que é melhor para a comunidade

## 🚀 Como Contribuir

### Reportar Bugs

Antes de reportar um bug, verifique se já não foi reportado. Se encontrou um novo bug:

1. Vá para [Issues](https://github.com/Kayky-Santos-17/enem_teste/issues)
2. Clique em "New Issue"
3. Use o template de bug report
4. Inclua:
   - Descrição clara do bug
   - Passos para reproduzir
   - Comportamento esperado vs real
   - Screenshots se aplicável
   - Seu ambiente (navegador, SO, etc)

### Sugerir Melhorias

Ótimas ideias são bem-vindas!

1. Vá para [Issues](https://github.com/Kayky-Santos-17/enem_teste/issues)
2. Clique em "New Issue"
3. Use o template de feature request
4. Explique o seu caso de uso
5. Descreva a solução ideal

### Enviar Pull Request

#### Pré-requisitos

- Fork o repositório
- Clone sua fork
- Crie uma branch com nome descritivo

```bash
git clone https://github.com/seu-usuario/enem_teste.git
cd enem_teste
git checkout -b feature/sua-feature
```

#### Fazendo Mudanças

1. **Código**: Siga os padrões existentes
2. **Testes**: Teste manualmente sua mudança
3. **Commits**: Use mensagens claras
4. **Documentação**: Atualize READMEs se necessário

#### Exemplo de Fluxo

```bash
# 1. Fazer mudanças
# 2. Testar localmente
npm start
# 3. Commit
git add .
git commit -m "feat: adiciona flashcards"
# 4. Push
git push origin feature/flashcards
# 5. Abrir PR no GitHub
```

## 📝 Padrões de Commit

Use mensagens descritivas com prefixo:

```
feat: adiciona nova funcionalidade
fix: corrige um bug
docs: atualiza documentação
style: formata código (não altera lógica)
refactor: reorganiza código
test: adiciona testes
chore: atualiza dependências
perf: melhora performance
ci: altera configuração CI/CD
```

Exemplos:
```bash
git commit -m "feat: adiciona suporte a flashcards"
git commit -m "fix: corrige bug no carregamento de chat"
git commit -m "docs: atualiza guia de desenvolvimento"
```

## 🧹 Checklist antes de PR

- [ ] Código segue os padrões do projeto
- [ ] Testei a funcionalidade localmente
- [ ] Adicionei comentários em código complexo
- [ ] Atualizei a documentação
- [ ] Minhas mudanças não quebram nada
- [ ] Commits têm mensagens claras
- [ ] Removi código de debug

## 📂 Estrutura para Novas Funcionalidades

Se adicionar uma nova funcionalidade importante:

```
1. Criar arquivo em js/
   └── js/nova-funcao.js

2. Criar Manager (seguir padrão existente)
   └── class NovaFuncaoManager { }

3. Integrar em app.js
   └── setupNovaFuncaoListeners()
   └── getNovaFuncaoPage()

4. Adicionar em index.html
   └── Nova aba na navegação
   └── <script src="/js/nova-funcao.js"></script>

5. Adicionar em storage.js
   └── STORAGE_KEYS.NOVA_FUNCAO

6. Testar completo
```

## 🧪 Testando Localmente

### Iniciar servidor

```bash
npm start
# Acesse http://localhost:8000
```

### Testar PWA

1. Chrome DevTools (F12)
2. Aba "Application"
3. Seção "Service Workers"
4. Verificar registro

### Testar Offline

1. Chrome DevTools
2. Aba "Network"
3. Marcar "Offline"
4. Recarregar página
5. Verificar se funciona parcialmente

### Testar LocalStorage

```javascript
// No console do navegador
Storage.getItems('historicoChat')
localStorage.getItem('historicoChat')
```

## 📚 Recursos para Contribuidores

- [Documentação de Desenvolvimento](DEVELOPMENT.md)
- [PRD do Projeto](docs/PRD.md)
- [MDN Web Docs](https://developer.mozilla.org)
- [OpenRouter API](https://openrouter.ai/docs)

## 🎓 Áreas de Contribuição

### Código
- Novas funcionalidades
- Bug fixes
- Otimizações de performance
- Refatoração

### Documentação
- Melhorar READMEs
- Adicionar exemplos
- Traduzir documentação
- Criar guias

### Design
- Melhorar UI/UX
- Criar ícones
- Designs de features

### Comunidade
- Responder issues
- Ajudar outros
- Compartilhar feedback
- Testar e reportar bugs

## ❓ Dúvidas?

- 📧 Abra uma issue com tag "question"
- 💬 Pergunte em discussions
- 📚 Leia DEVELOPMENT.md

## 🏆 Reconhecimento

Todos os contribuidores serão reconhecidos em:
- README.md
- Página de contribuidores
- Releases notes

## 📄 Licença

By contributing, you agree that your contributions will be licensed under the MIT License.

---

**Obrigado por contribuir! 🎉**

Let's make ENEM AI Study better together! 🚀
