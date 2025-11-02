# Automation Exercise Test Project

## 📋 Descrição

Este projeto implementa testes automatizados para o site [Automation Exercise](https://automationexercise.com/) usando Playwright com TypeScript. O projeto segue as melhores práticas de automação de testes e implementa os casos de teste 1, 2, 3, 4, 5, 6, 8, 9, 10 e 15.

## 🧪 Casos de Teste Implementados

- **Test Case 1**: Register User
- **Test Case 2**: Login User with correct email and password
- **Test Case 3**: Login User with incorrect email and password
- **Test Case 4**: Logout User
- **Test Case 5**: Register User with existing email
- **Test Case 6**: Contact Us Form
- **Test Case 8**: Verify All Products and product detail page
- **Test Case 9**: Search Product
- **Test Case 10**: Verify Subscription in home page
- **Test Case 15**: Place Order: Register before Checkout

## 🏗️ Arquitetura do Projeto

### Estrutura de Pastas

```
├── .github/
│   ├── workflows/          # CI/CD pipeline (GitHub Actions)
│   └── copilot-instructions.md
├── data/                   # Dados de teste
├── pages/                  # Page Object Model
├── tests/                  # Especificações de teste
├── utils/                  # Utilitários e helpers
├── reports/                # Relatórios de execução
├── playwright.config.ts    # Configuração do Playwright
├── package.json
└── tsconfig.json
```

### Padrões Utilizados

- **Page Object Model (POM)**: Separação clara entre lógica de teste e interação com elementos
- **Data-Driven Testing**: Dados de teste centralizados em arquivos JSON
- **TypeScript**: Tipagem estática para maior confiabilidade
- **GitHub Actions**: CI/CD pipeline automatizado

## 🚀 Configuração e Execução

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clonar o repositório
git clone <url-do-repositorio>
cd pgats

# Instalar dependências
npm install

# Instalar navegadores do Playwright
npm run install:browsers
```

### Comandos Disponíveis

```bash
# Executar todos os testes
npm test

# Executar testes em modo visual (headed)
npm run test:headed

# Executar testes em modo debug
npm run test:debug

# Executar testes com interface UI
npm run test:ui

# Executar testes em um navegador específico
npm run test:chrome
npm run test:firefox
npm run test:safari

# Gerar e abrir relatório HTML
npm run test:report

# Executar linting
npm run lint
npm run lint:fix
```

## 📊 Relatórios

O projeto gera múltiplos formatos de relatório:

- **HTML Report**: Interface visual interativa com screenshots e vídeos
- **JSON Report**: Dados estruturados para integração
- **JUnit Report**: Compatível com ferramentas de CI/CD

### Visualizando Relatórios

```bash
# Abrir relatório HTML
npm run test:report

# Os relatórios ficam salvos em:
# reports/html-report/     - Relatório HTML
# reports/results.json     - Relatório JSON
# reports/results.xml      - Relatório JUnit
```

## 🔧 Configurações

### Playwright Configuration

- **Navegadores**: Chrome, Firefox, Safari, Mobile Chrome, Mobile Safari
- **Screenshots**: Capturados apenas em falhas
- **Vídeos**: Gravados em falhas
- **Timeout**: 30s para navegação, 10s para ações
- **Retries**: 2 tentativas em ambiente CI

### GitHub Actions

- **Triggers**: Push/PR para main/master, execução manual
- **Matrix Strategy**: Testes paralelos em múltiplos navegadores
- **Artifacts**: Upload automático de relatórios e screenshots
- **Timeout**: 60 minutos máximo por job

## 🎯 Funcionalidades Testadas

### Autenticação

- ✅ Registro de novo usuário
- ✅ Login com credenciais válidas
- ✅ Login com credenciais inválidas
- ✅ Logout de usuário
- ✅ Registro com email existente

### Navegação e Produtos

- ✅ Visualização de todos os produtos
- ✅ Detalhes do produto
- ✅ Busca de produtos
- ✅ Subscription em home page

### E-commerce

- ✅ Formulário de contato
- ✅ Processo completo de compra

## 🔍 Boas Práticas Implementadas

### Seletores

- Uso de atributos `data-qa` quando disponíveis
- Seletores CSS robustos como fallback
- Evita seletores frágeis (como xpath com índices)

### Waits e Sincronização

- Esperas implícitas do Playwright
- Verificações de visibilidade antes de interações
- Timeouts apropriados para diferentes tipos de ação

### Dados de Teste

- Geração dinâmica de dados únicos
- Separação de dados por tipo de teste
- Reutilização através de arquivos JSON

### Relatórios

- Screenshots automáticos em falhas
- Vídeos para debugging
- Trace files para análise detalhada

## 🚦 CI/CD Pipeline

### GitHub Actions Workflow

```yaml
# Execução automática em:
- Push para main/master
- Pull Requests
- Execução manual (workflow_dispatch)

# Features:
- Testes paralelos em múltiplos navegadores
- Upload de artifacts (relatórios, screenshots)
- Timeout de segurança (60 min)
- Cache de dependências Node.js
```

### Status da Pipeline

Os testes são executados automaticamente a cada push e geram:

- ✅ Badge de status no README
- 📊 Relatórios detalhados como artifacts
- 🐛 Screenshots e vídeos de falhas
- 📈 Métricas de execução

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🔗 Links Úteis

- [Site de Teste - Automation Exercise](https://automationexercise.com/)
- [Casos de Teste Oficiais](https://automationexercise.com/test_cases)
- [Documentação do Playwright](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

---

**Desenvolvido por**: Carlos  
**Projeto**: Trabalho Final Individual - Automação de Testes  
**Framework**: Playwright + TypeScript  
**Padrão**: Page Object Model
