# ⚽ CONTROLE NO FUTEBOL

Aplicação completa para monitoramento e controle de carga em futebol com React 18 + Firebase Realtime Database.

## 🎯 Objetivo

Monitorar e controlar a carga de trabalho dos atletas através de questionários de bem-estar, prontidão, PSE (Percepção Subjetiva de Esforço) e volume de treino, com visualização em tempo real em um dashboard.

## 🎨 Funcionalidades

### 👤 Aba Atleta
- ✅ Registro de nome do atleta
- ✅ Questionário de Bem-estar (Escala 1-10)
- ✅ Questionário de Prontidão (Escala 1-10)
- ✅ PSE - Percepção Subjetiva de Esforço (Escala 0-10)
- ✅ Volume de Treino (em minutos)
- ✅ Intensidade de Treino (Baixa, Média, Alta)
- ✅ Envio em tempo real via Firebase

### 📊 Aba Controlador (Dashboard)
- ✅ KPIs em tempo real
- ✅ Gráficos de evolução temporal
- ✅ Distribuição de intensidade
- ✅ Últimas respostas em tabela
- ✅ Histórico individual por atleta
- ✅ Resumo estatístico por atleta
- ✅ Visualização de trends

## 🛠️ Stack Tecnológico

- **Frontend**: React 18.2.0
- **Styling**: CSS3 + Animations
- **Charts**: Recharts
- **Backend**: Firebase Realtime Database
- **Autenticação**: Firebase Auth

## 📋 Pré-requisitos

- Node.js 14+
- npm ou yarn
- Conta Firebase

## 🚀 Como Começar

### 1. Clone o repositório
```bash
git clone https://github.com/florianodavid28-pixel/controle-no-futebol.git
cd controle-no-futebol
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com)
2. Ative o Realtime Database
3. Copie as credenciais do seu projeto
4. Crie um arquivo `.env` na raiz do projeto com suas credenciais Firebase

### 4. Inicie o servidor
```bash
npm start
```

## 🎮 Como Usar

### Para Atletas
1. Clique na aba **👤 Atleta**
2. Digite seu nome completo
3. Responda os questionários usando os sliders
4. Insira o volume de treino em minutos
5. Selecione a intensidade do treino
6. Clique em **✉️ Enviar Resposta**

### Para Controlador
1. Clique na aba **📊 Controlador**
2. Visualize o Dashboard com KPIs e gráficos
3. Clique em um atleta para ver seu histórico detalhado

## 📊 Métricas

### Bem-estar (1-10)
- 1-3: Péssimo ❌
- 4-5: Ruim ⚠️
- 6-7: Bom ✓
- 8-10: Excelente ✅

### Prontidão (1-10)
- 1-3: Não Pronto ❌
- 4-5: Pouco Pronto ⚠️
- 6-7: Pronto ✓
- 8-10: Totalmente Pronto ✅

### PSE (0-10)
- 0-2: Repouso ✅
- 3-4: Baixo ✓
- 5-7: Moderado ⚠️
- 8-10: Alto ❌

## 📱 Responsividade

O app é totalmente responsivo:
- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1024px)
- ✅ Mobile (320px - 768px)

## 👨‍💻 Desenvolvedor

Floriano David - [@florianodavid28-pixel](https://github.com/florianodavid28-pixel)

## 📄 Licença

MIT License

⭐ Se este projeto foi útil, considere dar uma estrela!
