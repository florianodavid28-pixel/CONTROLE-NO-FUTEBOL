import React, { useState, useEffect } from 'react';
import { getAllResponses, getUniqueAthletes, getAthleteResponses } from '../../services/dataService';
import Dashboard from '../Dashboard';
import './ControllerTab.css';

function ControllerTab() {
  const [responses, setResponses] = useState([]);
  const [athletes, setAthletes] = useState([]);
  const [selectedAthlete, setSelectedAthlete] = useState(null);
  const [athleteResponses, setAthleteResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('all');

  useEffect(() => {
    setLoading(true);
    getAllResponses((data) => {
      setResponses(data);
      setLoading(false);
    });

    getUniqueAthletes((data) => {
      setAthletes(data);
    });
  }, []);

  const handleSelectAthlete = (athleteName) => {
    setSelectedAthlete(athleteName);
    setViewMode('athlete');
    getAthleteResponses(athleteName, (data) => {
      setAthleteResponses(data);
    });
  };

  const handleBackToAll = () => {
    setSelectedAthlete(null);
    setViewMode('all');
    setAthleteResponses([]);
  };

  const getStatusColor = (value, type) => {
    if (type === 'wellBeing' || type === 'readiness') {
      if (value <= 3) return '#ef4444';
      if (value <= 5) return '#f59e0b';
      if (value <= 7) return '#eab308';
      return '#22c55e';
    } else if (type === 'pse') {
      if (value <= 2) return '#22c55e';
      if (value <= 4) return '#eab308';
      if (value <= 7) return '#f59e0b';
      return '#ef4444';
    }
  };

  const getStatusLabel = (value, type) => {
    if (type === 'wellBeing') {
      if (value <= 3) return 'Péssimo';
      if (value <= 5) return 'Ruim';
      if (value <= 7) return 'Bom';
      return 'Excelente';
    } else if (type === 'readiness') {
      if (value <= 3) return 'Não Pronto';
      if (value <= 5) return 'Pouco Pronto';
      if (value <= 7) return 'Pronto';
      return 'Totalmente Pronto';
    } else if (type === 'pse') {
      if (value <= 2) return 'Repouso';
      if (value <= 4) return 'Baixo';
      if (value <= 7) return 'Moderado';
      return 'Alto';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR') + ' ' + date.toLocaleTimeString('pt-BR');
  };

  return (
    <div className="controller-tab">
      {viewMode === 'all' ? (
        <>
          <Dashboard responses={responses} loading={loading} />

          <div className="athletes-section">
            <h2>📋 Atletas Registrados</h2>
            {athletes.length === 0 ? (
              <div className="empty-state">
                <p>Nenhum atleta registrado ainda.</p>
              </div>
            ) : (
              <div className="athletes-grid">
                {athletes.map((athlete) => (
                  <div
                    key={athlete}
                    className="athlete-card-controller"
                    onClick={() => handleSelectAthlete(athlete)}
                  >
                    <h3>{athlete}</h3>
                    <p>
                      {responses.filter((r) => r.athleteName === athlete).length} respostas
                    </p>
                    <button className="view-details-btn">Ver Detalhes →</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="recent-responses-section">
            <h2>⏱️ Últimas Respostas</h2>
            {loading ? (
              <div className="loading">Carregando...</div>
            ) : responses.length === 0 ? (
              <div className="empty-state">
                <p>Nenhuma resposta registrada ainda.</p>
              </div>
            ) : (
              <div className="responses-table">
                <div className="table-header">
                  <div className="col-athlete">Atleta</div>
                  <div className="col-well">Bem-estar</div>
                  <div className="col-ready">Prontidão</div>
                  <div className="col-pse">PSE</div>
                  <div>Volume (min)</div>
                  <div>Intensidade</div>
                  <div>Data/Hora</div>
                </div>
                {responses.slice(0, 10).map((response) => (
                  <div key={response.id} className="table-row">
                    <div className="col-athlete">{response.athleteName}</div>
                    <div
                      className="col-well"
                      style={{
                        backgroundColor: getStatusColor(response.wellBeing, 'wellBeing') + '20',
                        borderLeft: `4px solid ${getStatusColor(response.wellBeing, 'wellBeing')}`,
                      }}
                    >
                      <span>{response.wellBeing}/10</span>
                      <small>{getStatusLabel(response.wellBeing, 'wellBeing')}</small>
                    </div>
                    <div
                      className="col-ready"
                      style={{
                        backgroundColor: getStatusColor(response.readiness, 'readiness') + '20',
                        borderLeft: `4px solid ${getStatusColor(response.readiness, 'readiness')}`,
                      }}
                    >
                      <span>{response.readiness}/10</span>
                      <small>{getStatusLabel(response.readiness, 'readiness')}</small>
                    </div>
                    <div
                      className="col-pse"
                      style={{
                        backgroundColor: getStatusColor(response.pse, 'pse') + '20',
                        borderLeft: `4px solid ${getStatusColor(response.pse, 'pse')}`,
                      }}
                    >
                      <span>{response.pse}/10</span>
                      <small>{getStatusLabel(response.pse, 'pse')}</small>
                    </div>
                    <div>{response.trainingVolume}</div>
                    <div>
                      {response.trainingIntensity === 'baixa' && '🟢 Baixa'}
                      {response.trainingIntensity === 'media' && '🟡 Média'}
                      {response.trainingIntensity === 'alta' && '🔴 Alta'}
                    </div>
                    <div>{formatDate(response.timestamp)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      ) : (
        <div>
          <button className="back-button" onClick={handleBackToAll}>
            ← Voltar
          </button>

          <div className="athlete-detail-header">
            <h2>📊 Histórico: {selectedAthlete}</h2>
            <p>{athleteResponses.length} respostas registradas</p>
          </div>

          {athleteResponses.length === 0 ? (
            <div className="empty-state">Nenhuma resposta para este atleta.</div>
          ) : (
            <div className="athlete-responses-container">
              {athleteResponses.map((response, idx) => (
                <div key={response.id || idx} className="response-card">
                  <div className="response-date">{formatDate(response.timestamp)}</div>
                  <div className="response-metrics">
                    <div className="metric">
                      <label>Bem-estar</label>
                      <div className="metric-value" style={{ color: getStatusColor(response.wellBeing, 'wellBeing') }}>
                        {response.wellBeing}/10
                      </div>
                      <small>{getStatusLabel(response.wellBeing, 'wellBeing')}</small>
                    </div>
                    <div className="metric">
                      <label>Prontidão</label>
                      <div className="metric-value" style={{ color: getStatusColor(response.readiness, 'readiness') }}>
                        {response.readiness}/10
                      </div>
                      <small>{getStatusLabel(response.readiness, 'readiness')}</small>
                    </div>
                    <div className="metric">
                      <label>PSE</label>
                      <div className="metric-value" style={{ color: getStatusColor(response.pse, 'pse') }}>
                        {response.pse}/10
                      </div>
                      <small>{getStatusLabel(response.pse, 'pse')}</small>
                    </div>
                    <div className="metric">
                      <label>Volume</label>
                      <div className="metric-value">{response.trainingVolume} min</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ControllerTab;