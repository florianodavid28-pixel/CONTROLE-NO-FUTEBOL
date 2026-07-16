import React, { useState } from 'react';
import { saveAthleteResponse } from '../../services/dataService';
import './AthleteTab.css';

function AthleteTab() {
  const [athleteName, setAthleteName] = useState('');
  const [wellBeing, setWellBeing] = useState(5);
  const [readiness, setReadiness] = useState(5);
  const [pse, setPse] = useState(5);
  const [trainingVolume, setTrainingVolume] = useState('');
  const [trainingIntensity, setTrainingIntensity] = useState('media');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!athleteName.trim()) {
      setError('Por favor, digite seu nome!');
      return;
    }

    if (!trainingVolume) {
      setError('Por favor, insira o volume de treino!');
      return;
    }

    setLoading(true);
    try {
      await saveAthleteResponse({
        athleteName: athleteName.trim(),
        wellBeing: parseInt(wellBeing),
        readiness: parseInt(readiness),
        pse: parseInt(pse),
        trainingVolume: parseInt(trainingVolume),
        trainingIntensity,
      });

      setSuccessMessage('✅ Resposta enviada com sucesso!');
      setAthleteName('');
      setWellBeing(5);
      setReadiness(5);
      setPse(5);
      setTrainingVolume('');
      setTrainingIntensity('media');

      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('❌ Erro ao enviar resposta. Tente novamente!');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="athlete-tab">
      <div className="athlete-card">
        <h2>👤 Formulário do Atleta</h2>
        <p className="subtitle">Preencha seus dados de bem-estar e desempenho</p>

        {successMessage && <div className="success-message">{successMessage}</div>}
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="athlete-form">
          <div className="form-group">
            <label htmlFor="athleteName">Nome do Atleta *</label>
            <input
              id="athleteName"
              type="text"
              value={athleteName}
              onChange={(e) => setAthleteName(e.target.value)}
              placeholder="Digite seu nome completo"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="wellBeing">
              Bem-estar: <span className="scale-value">{wellBeing}/10</span>
            </label>
            <div className="slider-container">
              <input
                id="wellBeing"
                type="range"
                min="1"
                max="10"
                value={wellBeing}
                onChange={(e) => setWellBeing(e.target.value)}
                disabled={loading}
                style={{
                  background: `linear-gradient(to right, #ef4444 0%, #f59e0b 40%, #eab308 70%, #22c55e 100%)`,
                }}
              />
              <div className="slider-labels">
                <span>Péssimo</span>
                <span>Excelente</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="readiness">
              Prontidão: <span className="scale-value">{readiness}/10</span>
            </label>
            <div className="slider-container">
              <input
                id="readiness"
                type="range"
                min="1"
                max="10"
                value={readiness}
                onChange={(e) => setReadiness(e.target.value)}
                disabled={loading}
                style={{
                  background: `linear-gradient(to right, #ef4444 0%, #f59e0b 40%, #eab308 70%, #22c55e 100%)`,
                }}
              />
              <div className="slider-labels">
                <span>Não Pronto</span>
                <span>Totalmente Pronto</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="pse">
              PSE (Percepção Subjetiva): <span className="scale-value">{pse}/10</span>
            </label>
            <div className="slider-container">
              <input
                id="pse"
                type="range"
                min="0"
                max="10"
                value={pse}
                onChange={(e) => setPse(e.target.value)}
                disabled={loading}
                style={{
                  background: `linear-gradient(to right, #22c55e 0%, #eab308 40%, #f59e0b 70%, #ef4444 100%)`,
                }}
              />
              <div className="slider-labels">
                <span>Repouso</span>
                <span>Máximo</span>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="trainingVolume">Volume de Treino (minutos) *</label>
            <input
              id="trainingVolume"
              type="number"
              value={trainingVolume}
              onChange={(e) => setTrainingVolume(e.target.value)}
              placeholder="Ex: 90"
              min="0"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="trainingIntensity">Intensidade de Treino *</label>
            <select
              id="trainingIntensity"
              value={trainingIntensity}
              onChange={(e) => setTrainingIntensity(e.target.value)}
              disabled={loading}
            >
              <option value="baixa">🟢 Baixa</option>
              <option value="media">🟡 Média</option>
              <option value="alta">🔴 Alta</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="submit-button">
            {loading ? '⏳ Enviando...' : '✉️ Enviar Resposta'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AthleteTab;