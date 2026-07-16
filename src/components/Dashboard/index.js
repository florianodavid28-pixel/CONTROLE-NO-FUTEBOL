import React, { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import './Dashboard.css';

function Dashboard({ responses, loading }) {
  const stats = useMemo(() => {
    if (!responses || responses.length === 0) {
      return {
        totalAthletes: 0,
        totalResponses: 0,
        avgWellBeing: 0,
        avgReadiness: 0,
        avgPse: 0,
        avgVolume: 0,
        athleteStats: [],
        timeSeriesData: [],
        intensityData: [],
        wellBeingTrend: [],
        readinessTrend: [],
        pseTrend: [],
      };
    }

    const athletes = new Set(responses.map((r) => r.athleteName));
    const totalAthletes = athletes.size;
    const totalResponses = responses.length;

    const avgWellBeing =
      responses.reduce((sum, r) => sum + r.wellBeing, 0) / totalResponses;
    const avgReadiness =
      responses.reduce((sum, r) => sum + r.readiness, 0) / totalResponses;
    const avgPse = responses.reduce((sum, r) => sum + r.pse, 0) / totalResponses;
    const avgVolume =
      responses.reduce((sum, r) => sum + r.trainingVolume, 0) / totalResponses;

    const athleteStats = Array.from(athletes).map((athlete) => {
      const athleteData = responses.filter((r) => r.athleteName === athlete);
      return {
        name: athlete,
        wellBeing: (
          athleteData.reduce((sum, r) => sum + r.wellBeing, 0) / athleteData.length
        ).toFixed(1),
        readiness: (
          athleteData.reduce((sum, r) => sum + r.readiness, 0) / athleteData.length
        ).toFixed(1),
        pse: (athleteData.reduce((sum, r) => sum + r.pse, 0) / athleteData.length).toFixed(1),
        volume: (
          athleteData.reduce((sum, r) => sum + r.trainingVolume, 0) / athleteData.length
        ).toFixed(1),
        responses: athleteData.length,
      };
    });

    const timeSeriesMap = {};
    responses.forEach((r) => {
      const date = new Date(r.timestamp).toLocaleDateString('pt-BR');
      if (!timeSeriesMap[date]) {
        timeSeriesMap[date] = {
          date,
          count: 0,
          wellBeing: 0,
          readiness: 0,
          pse: 0,
        };
      }
      timeSeriesMap[date].count += 1;
      timeSeriesMap[date].wellBeing += r.wellBeing;
      timeSeriesMap[date].readiness += r.readiness;
      timeSeriesMap[date].pse += r.pse;
    });

    const timeSeriesData = Object.values(timeSeriesMap)
      .map((item) => ({
        ...item,
        wellBeing: (item.wellBeing / item.count).toFixed(1),
        readiness: (item.readiness / item.count).toFixed(1),
        pse: (item.pse / item.count).toFixed(1),
      }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    const intensityCount = {};
    responses.forEach((r) => {
      const intensity =
        r.trainingIntensity === 'baixa'
          ? 'Baixa'
          : r.trainingIntensity === 'media'
          ? 'Média'
          : 'Alta';
      intensityCount[intensity] = (intensityCount[intensity] || 0) + 1;
    });

    const intensityData = Object.entries(intensityCount).map(([name, value]) => ({
      name,
      value,
    }));

    const recentResponses = responses.slice(0, 10).reverse();

    return {
      totalAthletes,
      totalResponses,
      avgWellBeing: avgWellBeing.toFixed(1),
      avgReadiness: avgReadiness.toFixed(1),
      avgPse: avgPse.toFixed(1),
      avgVolume: avgVolume.toFixed(1),
      athleteStats,
      timeSeriesData,
      intensityData,
      wellBeingTrend: recentResponses.map((r) => ({
        athlete: r.athleteName.split(' ')[0],
        value: r.wellBeing,
      })),
      readinessTrend: recentResponses.map((r) => ({
        athlete: r.athleteName.split(' ')[0],
        value: r.readiness,
      })),
      pseTrend: recentResponses.map((r) => ({
        athlete: r.athleteName.split(' ')[0],
        value: r.pse,
      })),
    };
  }, [responses]);

  const COLORS = ['#22c55e', '#eab308', '#ef4444'];

  if (loading) {
    return <div className="dashboard-loading">Carregando dashboard...</div>;
  }

  if (responses.length === 0) {
    return (
      <div className="dashboard-empty">
        <p>📊 Nenhum dado disponível ainda. Aguardando respostas dos atletas...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1>📊 Dashboard de Controle de Carga</h1>

      <div className="kpi-container">
        <div className="kpi-card">
          <div className="kpi-icon">👥</div>
          <div className="kpi-content">
            <div className="kpi-value">{stats.totalAthletes}</div>
            <div className="kpi-label">Atletas Ativos</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">📝</div>
          <div className="kpi-content">
            <div className="kpi-value">{stats.totalResponses}</div>
            <div className="kpi-label">Total de Respostas</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">😊</div>
          <div className="kpi-content">
            <div className="kpi-value">{stats.avgWellBeing}</div>
            <div className="kpi-label">Bem-estar Médio</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">⚡</div>
          <div className="kpi-content">
            <div className="kpi-value">{stats.avgReadiness}</div>
            <div className="kpi-label">Prontidão Média</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">💪</div>
          <div className="kpi-content">
            <div className="kpi-value">{stats.avgPse}</div>
            <div className="kpi-label">PSE Médio</div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon">⏱️</div>
          <div className="kpi-content">
            <div className="kpi-value">{Math.round(stats.avgVolume)}</div>
            <div className="kpi-label">Volume Médio (min)</div>
          </div>
        </div>
      </div>

      <div className="charts-container">
        {stats.timeSeriesData.length > 0 && (
          <div className="chart-card full-width">
            <h3>📈 Evolução Temporal - Últimos 7 Dias</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={stats.timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="date" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    border: '2px solid #667eea',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="wellBeing"
                  stroke="#22c55e"
                  name="Bem-estar"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="readiness"
                  stroke="#667eea"
                  name="Prontidão"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="pse"
                  stroke="#f59e0b"
                  name="PSE"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {stats.intensityData.length > 0 && (
          <div className="chart-card">
            <h3>🏃 Distribuição de Intensidade</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={stats.intensityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {stats.intensityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {stats.wellBeingTrend.length > 0 && (
          <div className="chart-card">
            <h3>😊 Bem-estar - Últimas Respostas</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.wellBeingTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="athlete" stroke="#666" />
                <YAxis stroke="#666" domain={[0, 10]} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    border: '2px solid #22c55e',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="value" fill="#22c55e" name="Bem-estar" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {stats.readinessTrend.length > 0 && (
          <div className="chart-card">
            <h3>⚡ Prontidão - Últimas Respostas</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.readinessTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="athlete" stroke="#666" />
                <YAxis stroke="#666" domain={[0, 10]} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    border: '2px solid #667eea',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="value" fill="#667eea" name="Prontidão" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {stats.pseTrend.length > 0 && (
          <div className="chart-card">
            <h3>💪 PSE - Últimas Respostas</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.pseTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="athlete" stroke="#666" />
                <YAxis stroke="#666" domain={[0, 10]} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    border: '2px solid #f59e0b',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="value" fill="#f59e0b" name="PSE" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {stats.athleteStats.length > 0 && (
        <div className="athletes-stats-card">
          <h3>📋 Resumo por Atleta</h3>
          <div className="stats-table">
            <div className="stats-table-header">
              <div>Atleta</div>
              <div>Bem-estar</div>
              <div>Prontidão</div>
              <div>PSE</div>
              <div>Volume (min)</div>
              <div>Respostas</div>
            </div>
            {stats.athleteStats.map((athlete) => (
              <div key={athlete.name} className="stats-table-row">
                <div className="athlete-name">{athlete.name}</div>
                <div>
                  <span className="badge" style={{ background: '#22c55e20', color: '#22c55e' }}>
                    {athlete.wellBeing}
                  </span>
                </div>
                <div>
                  <span className="badge" style={{ background: '#667eea20', color: '#667eea' }}>
                    {athlete.readiness}
                  </span>
                </div>
                <div>
                  <span className="badge" style={{ background: '#f59e0b20', color: '#f59e0b' }}>
                    {athlete.pse}
                  </span>
                </div>
                <div>
                  <span className="badge" style={{ background: '#8b5cf620', color: '#8b5cf6' }}>
                    {athlete.volume}
                  </span>
                </div>
                <div>
                  <span className="badge" style={{ background: '#667eea20', color: '#667eea' }}>
                    {athlete.responses}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;