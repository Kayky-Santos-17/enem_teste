# 🧪 Guia de Testes - ENEM AI Study

## 📋 Pré-requisitos para Testes

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Chave OpenRouter API (`sk-or-...`)
- Conexão com internet (testes iniciais)
- Tempo: ~30 minutos

## 🎯 Teste 1: Configuração Inicial

### Objetivo
Verificar se a app carrega e config funciona

### Passos
1. [ ] Abrir app local ou online
2. [ ] Verificar se carrega em < 3 segundos
3. [ ] Clicar em ⚙️
4. [ ] Modal abre corretamente
5. [ ] Colar chave API
6. [ ] Selecionar modelo
7. [ ] Clique "✓ Salvar"
8. [ ] Verificar se config foi salva

### Resultado Esperado
✅ App carrega rápido  
✅ Modal abre/fecha  
✅ Chave salva no localStorage  
✅ Modelo selecionado

---

## 💬 Teste 2: Chat IA

### Objetivo
Verificar funcionalidade de chat

### Passos
1. [ ] Clicar em 💬 Chat
2. [ ] Digitar pergunta simples: "Olá"
3. [ ] Clicar em "Enviar"
4. [ ] Aguardar resposta
5. [ ] Verificar se resposta aparece
6. [ ] Digitar nova pergunta: "Explique função quadrática"
7. [ ] Clicar em "Enviar"
8. [ ] Verificar se resposta é relevante
9. [ ] Clicar em "Limpar histórico"
10. [ ] Confirmar limpeza

### Teste de Erro
1. [ ] Remover chave API em ⚙️
2. [ ] Tentar enviar mensagem
3. [ ] Verificar se mostra erro apropriado

### Resultado Esperado
✅ Mensagens enviadas  
✅ Respostas recebidas do OpenRouter  
✅ Histórico persistente  
✅ Limpeza funciona  
✅ Erro sem chave é tratado

---

## 📝 Teste 3: Gerar Questões

### Objetivo
Verificar geração de questões estilo ENEM

### Passos
1. [ ] Clicar em 📝 Questões
2. [ ] Digitar tema: "Trigonometria"
3. [ ] Clicar em "Gerar"
4. [ ] Aguardar geração
5. [ ] Verificar enunciado apareceu
6. [ ] Verificar 5 alternativas aparecem
7. [ ] Selecionar alternativa
8. [ ] Clicar em "Verificar Resposta"
9. [ ] Verificar se mostra resultado
10. [ ] Verificar se mostra explicação

### Testes Diferentes Temas
- [ ] "Genética"
- [ ] "Revolução Francesa"
- [ ] "Equação do 2º grau"

### Teste de Validação
1. [ ] Clicar "Gerar" sem tema
2. [ ] Verificar se mostra alerta
3. [ ] Digitar tema com 300 caracteres
4. [ ] Verificar se aceita

### Resultado Esperado
✅ Questão gerada com formato correto  
✅ Enunciado, contexto, alternativas aparecem  
✅ Resposta correta pode ser verificada  
✅ Explicação é exibida  
✅ Histórico salvo

---

## 📚 Teste 4: Plano de Estudo

### Objetivo
Verificar criação de planos personalizados

### Passos
1. [ ] Clicar em 📚 Plano
2. [ ] Digitar Matéria: "Biologia"
3. [ ] Digitar Tempo: "2h por dia, 5 dias/semana"
4. [ ] Selecionar Dificuldade: "Intermediário"
5. [ ] Clicar "Gerar Plano"
6. [ ] Aguardar geração
7. [ ] Verificar se plano apareceu
8. [ ] Clicar "Exportar Plano"
9. [ ] Verificar se arquivo baixou

### Testes com Dados Diferentes
- [ ] Matéria: "História" | Tempo: "1h/dia" | Nível: "Iniciante"
- [ ] Matéria: "Química" | Tempo: "3h/dia" | Nível: "Avançado"

### Teste de Validação
1. [ ] Deixar campos vazios
2. [ ] Clicar "Gerar"
3. [ ] Verificar se mostra erro

### Resultado Esperado
✅ Plano gerado com estrutura  
✅ Contém cronograma  
✅ Exportação em TXT funciona  
✅ Histórico salvo

---

## ✏️ Teste 5: Resumir Conteúdo

### Objetivo
Verificar resumo automático de textos

### Teste 5A: Texto Direto
1. [ ] Clicar em ✏️ Resumo
2. [ ] Colar texto:
```
A fotossíntese é o processo em que as plantas utilizam 
a luz solar para sintetizar alimento. Ocorre principalmente 
nas folhas, contém clorofila. Existem dois tipos: reações 
luminosas e ciclo de Calvin. É essencial para vida no planeta.
```
3. [ ] Clicar "Gerar Resumo"
4. [ ] Verificar se resumo apareceu
5. [ ] Clicar "Exportar Resumo"
6. [ ] Verificar se arquivo baixou

### Teste 5B: Upload de Arquivo (TXT)
1. [ ] Criar arquivo test.txt com conteúdo
2. [ ] Selecionar arquivo em "Envie um arquivo"
3. [ ] Clicar "Gerar Resumo"
4. [ ] Verificar se resumo gerou

### Teste 5C: Upload de Arquivo (Outros)
1. [ ] Tentar upload de PDF
2. [ ] Verificar se aceita com mensagem informativa
3. [ ] Tentar upload de JPG
4. [ ] Verificar se aceita com mensagem informativa

### Teste 5D: Validação
1. [ ] Tentar upload arquivo > 10MB
2. [ ] Verificar se rejeita
3. [ ] Tentar arquivo .exe
4. [ ] Verificar se rejeita
5. [ ] Deixar campos vazios
6. [ ] Clicar "Gerar"
7. [ ] Verificar se mostra erro

### Resultado Esperado
✅ Texto resumido corretamente  
✅ Arquivo TXT processado  
✅ Mensagens informativas para PDF/JPG  
✅ Validação de tamanho funciona  
✅ Validação de tipo funciona  
✅ Exportação funciona

---

## 📱 Teste 6: Responsividade & Mobile

### Objetivo
Verificar funcionamento em diferentes tamanhos

### Teste em Desktop
1. [ ] Abrir em 1920x1080
2. [ ] Verificar se layout não quebra
3. [ ] Testar todas as funcionalidades

### Teste em Tablet
1. [ ] Chrome DevTools: device emulation
2. [ ] Selecionar iPad (768x1024)
3. [ ] Testar navegação
4. [ ] Testar inputs
5. [ ] Verificar modal de config

### Teste em Mobile
1. [ ] Chrome DevTools: device emulation
2. [ ] Selecionar iPhone (375x667)
3. [ ] Testar todas funcionalidades
4. [ ] Verificar bottom navigation
5. [ ] Teste keyboard em inputs
6. [ ] Teste scroll

### Resultado Esperado
✅ Layout responsivo  
✅ Sem scroll horizontal  
✅ Bottom nav sempre visível  
✅ Inputs usáveis em mobile  
✅ Modal acessível

---

## 🔌 Teste 7: PWA & Offline

### Teste 7A: Service Worker
1. [ ] Abrir DevTools
2. [ ] Aba "Application"
3. [ ] Seção "Service Workers"
4. [ ] Verificar se aparece registrado
5. [ ] Marcar "offline"
6. [ ] Clicar back/forward
7. [ ] Verificar se volta online

### Teste 7B: Instalação (Chrome Desktop)
1. [ ] Abrir app
2. [ ] Clicar ícone install (no endereço)
3. [ ] Clicar "Instalar"
4. [ ] Verificar se app abre em nova janela
5. [ ] Verificar se tem ícone 📚

### Teste 7C: Instalação (Mobile)
1. [ ] Abrir em Chrome Mobile
2. [ ] Clique 3 pontos
3. [ ] "Instalar app"
4. [ ] App instalado na tela inicial

### Teste 7D: Offline (após service worker cache)
1. [ ] Carregar página com internet
2. [ ] Desativar internet (modo avião)
3. [ ] Recarregar página
4. [ ] Verificar se carrega do cache
5. [ ] Verificar se UI aparece
6. [ ] Testar chat (mostra erro ou falha elegante)

### Resultado Esperado
✅ Service Worker registrado  
✅ App instalável  
✅ Funciona offline (UI + histórico)  
✅ Graceful fallback para operações que precisam internet

---

## 💾 Teste 8: LocalStorage & Dados

### Teste 8A: Persistência
1. [ ] Enviar 3 mensagens no chat
2. [ ] Recarregar página (F5)
3. [ ] Verificar se histórico apareceu
4. [ ] Gerar 2 questões
5. [ ] Recarregar
6. [ ] Verificar se questões aparecem

### Teste 8B: Exportar Dados
1. [ ] Ir em ⚙️
2. [ ] Clicar "📥 Exportar Dados"
3. [ ] Verificar se JSON baixou
4. [ ] Abrir JSON em editor
5. [ ] Verificar estrutura:
   - historicoChat
   - historicoQuestoes
   - historicoPlano
   - historicoResumo

### Teste 8C: Limpar Dados
1. [ ] Ir em ⚙️
2. [ ] Clicar "🗑️ Limpar Tudo"
3. [ ] Confirmar diálogo
4. [ ] Verificar se página recarregou
5. [ ] Verificar se histórico vazio

### Resultado Esperado
✅ Dados persistem entre recargas  
✅ Export gera JSON válido  
✅ Limpeza funciona  
✅ LocalStorage adequado (~5MB)

---

## 🎨 Teste 9: UI/UX

### Objetivo
Verificar usabilidade e design

### Verificações
- [ ] Layout limpo e organizado
- [ ] Cores consistentes
- [ ] Ícones carregam (emojis)
- [ ] Hover effects funcionam
- [ ] Transições suaves
- [ ] Texto legível
- [ ] Contraste adequado
- [ ] Botões grandes (mobile-friendly)
- [ ] Inputs com placeholder
- [ ] Mensagens de erro claras
- [ ] Mensagens de sucesso
- [ ] Loading state durante API call

### Resultado Esperado
✅ Interface profissional  
✅ Experiência fluida  
✅ Feedback visual adequado

---

## 🔒 Teste 10: Segurança & Validação

### Teste 10A: Input Validation
1. [ ] Chat: Enviar 5000+ caracteres
2. [ ] Questões: Tema com caracteres especiais
3. [ ] Plano: Matéria com números
4. [ ] Resumo: Texto muito longo (5MB)

### Teste 10B: XSS (Básico)
1. [ ] Chat: Enviar `<script>alert('xss')</script>`
2. [ ] Verificar se renderiza como texto (não executa)
3. [ ] Resumo: Colar HTML
4. [ ] Verificar se sanitiza

### Teste 10C: API Key
1. [ ] Colocar chave inválida
2. [ ] Tentar enviar msg
3. [ ] Verificar se mostra erro apropriado
4. [ ] Verificar se não exponha detalhes da erro

### Resultado Esperado
✅ Input validado  
✅ XSS prevenido  
✅ Erros tratados  
✅ Chave não exposta em logs

---

## ⚡ Teste 11: Performance

### Teste 11A: Tempo de Carregamento
1. [ ] Abrir DevTools
2. [ ] Aba "Lighthouse"
3. [ ] "Analyze page load"
4. [ ] Verificar scores:
   - Performance: > 80
   - Accessibility: > 80
   - Best Practices: > 80
   - PWA: > 80

### Teste 11B: Velocidade de Operações
1. [ ] Timer: Medir tempo chat responder
   - Esperado: < 10 segundos
2. [ ] Timer: Medir geração questão
   - Esperado: < 15 segundos
3. [ ] Timer: Medir geração plano
   - Esperado: < 15 segundos
4. [ ] Timer: Medir geração resumo
   - Esperado: < 15 segundos

### Resultado Esperado
✅ Lighthouse scores > 80  
✅ Operações < 15 segundos

---

## 📊 Teste 12: Compatibilidade

### Navegadores
- [ ] Chrome (último)
- [ ] Firefox (último)
- [ ] Safari (último)
- [ ] Edge (último)
- [ ] Chrome Mobile
- [ ] Safari Mobile

### Sistemas Operacionais
- [ ] Windows 10/11
- [ ] macOS
- [ ] Linux
- [ ] Android
- [ ] iOS

### Resultado Esperado
✅ Funciona em todos os navegadores principais  
✅ Sem erros de console

---

## 📋 Checklist Final

| Teste | Status | Notas |
|-------|--------|-------|
| Configuração | [ ] | |
| Chat | [ ] | |
| Questões | [ ] | |
| Plano | [ ] | |
| Resumo | [ ] | |
| Responsividade | [ ] | |
| PWA/Offline | [ ] | |
| LocalStorage | [ ] | |
| UI/UX | [ ] | |
| Segurança | [ ] | |
| Performance | [ ] | |
| Compatibilidade | [ ] | |

---

## 🐛 Relatar Bugs

Se encontrou um problema:

1. [ ] Descreva exatamente o que aconteceu
2. [ ] Passos para reproduzir
3. [ ] Comportamento esperado
4. [ ] Navegador + SO
5. [ ] Screenshot/video
6. [ ] Abra issue no GitHub

---

## ✅ Teste Completo!

Se passou em todos os testes, a app está pronta para:
- ✅ Produção
- ✅ Feedback de usuários
- ✅ Fase 2 de desenvolvimento
- ✅ Marketing

**Parabéns! 🎉**

---

**Tempo estimado**: 30-45 minutos  
**Data**: Maio 2026  
**MVP Status**: APROVADO
