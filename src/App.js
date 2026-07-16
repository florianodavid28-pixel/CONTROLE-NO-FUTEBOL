import React, { useState } from 'react';
import AthleteTab from './components/AthleteTab';
import ControllerTab from './components/ControllerTab';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('athlete');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>⚽ CONTROLE NO FUTEBOL</h1>
        <p>Sistema de Monitoramento de Carga</p>
      </header>

      <div className="tabs-container">
        <button
          className={`tab-button ${activeTab === 'athlete' ? 'active' : ''}`}
          onClick={() => setActiveTab('athlete')}
        >
          👤 Atleta
        </button>
        <button
          className={`tab-button ${activeTab === 'controller' ? 'active' : ''}`}
          onClick={() => setActiveTab('controller')}
        >
          📊 Controlador
        </button>
      </div>

      <main className="main-content">
        {activeTab === 'athlete' && <AthleteTab />}
        {activeTab === 'controller' && <ControllerTab />}
      </main>
    </div>
  );
}

export default App;