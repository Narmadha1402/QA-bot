import React, { useEffect, useState } from 'react';
import './styles.css';

let bridgeView;
let bridgeInvoke;
try {
  // @ts-ignore
  const bridge = require('@forge/bridge');
  bridgeView = bridge.view;
  bridgeInvoke = bridge.invoke;
} catch (e) {
  bridgeView = null;
  bridgeInvoke = null;
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function AgentCard({ agent, highlight }) {
  return (
    <div className={"agent-card " + (highlight ? 'agent-card--highlight' : '')}>
      <div className="agent-header">
        <div className="agent-rank">#{agent.rank}</div>
        <div className="agent-name">
          <div className="name-main">{agent.displayName}</div>
          <div className="name-sub">{agent.username} • Level {agent.level}</div>
        </div>
        <div className="agent-xp">⚡ {agent.xp} <span className="muted">XP</span></div>
      </div>
      <div className="agent-body">
        <Stat label="Correct" value={agent.correct} />
        <Stat label="Total" value={agent.total} />
        <Stat label="Accuracy" value={agent.accuracy} />
      </div>
      <div className="agent-footer">
        <div className="badge">First Steps</div>
      </div>
    </div>
  );
}

function AgentListRow({ agent }) {
  return (
    <div className="agent-row">
      <div className="row-left">
        <div className="row-rank">#{agent.rank}</div>
        <div className="row-avatar">{agent.initials}</div>
        <div className="row-info">
          <div className="row-name">{agent.displayName}</div>
          <div className="row-sub">Level {agent.level} • {agent.xp} XP</div>
        </div>
      </div>
      <div className="row-right">
        <div className="row-stats">
          <div className="row-stat"><div className="value">{agent.correct}</div><div className="label">Correct</div></div>
          <div className="row-stat"><div className="value">{agent.total}</div><div className="label">Total</div></div>
          <div className="row-stat"><div className="value">{agent.accuracy}</div><div className="label">Accuracy</div></div>
        </div>
        <div className="row-action">🎯</div>
      </div>
    </div>
  );
}

export default function View() {
  const [context, setContext] = useState({ extension: { entryPoint: 'view' } });
  const [data, setData] = useState(null);

  useEffect(() => {
    if (bridgeView && bridgeView.getContext) {
      bridgeView.getContext().then(setContext).catch(() => {
        // keep default
      });
    }

    if (bridgeInvoke && bridgeInvoke.invoke) {
      bridgeInvoke('getText', { example: 'my-invoke-variable' }).then(setData).catch(() => {});
    }
  }, []);

  // Mocked leaderboard data - replace with API data as needed
  const agents = [
    { rank: 1, displayName: 'Sriguru Karthikeyan', username: 'sk', level: 1, xp: 30, correct: 3, total: 3, accuracy: '100%', initials: 'SK' },
    { rank: 2, displayName: 'sriguru.karthikeyan', username: 'sriguru.karthikeyan', level: 1, xp: 14, correct: 1, total: 3, accuracy: '33%', initials: 'S' }
  ];

  return (
    <div className="leaderboard-root">
      <header className="leaderboard-header">
        <div className="title">
          <div className="trophy">🏆</div>
          <div>
            <h1>Gamification Leaderboard</h1>
            <div className="subtitle">Agent experience points and achievements</div>
          </div>
        </div>
      </header>

      <section className="summary-cards">
        <AgentCard agent={agents[0]} highlight />
        <AgentCard agent={agents[1]} />
      </section>

      <section className="all-agents">
        <h2>All Agents</h2>
        <p className="muted">Complete rankings of all team members</p>
        <div className="agent-list">
          {agents.map(a => <AgentListRow key={a.rank} agent={a} />)}
        </div>
      </section>

      <section className="today-quizzes">
        <h2>Quizzes to complete today</h2>
        <p className="muted">Short quizzes assigned to you for today</p>
        <div className="quiz-list">
          {/* Mocked quiz items - wire to real data as needed */}
          <div className="quiz-card">
            <div className="quiz-info">
              <div className="quiz-title">Customer Support Basics</div>
              <div className="quiz-meta">5 questions • 3 min</div>
            </div>
            <div className="quiz-action">
              <button className="btn btn-primary">Start</button>
            </div>
          </div>

          <div className="quiz-card">
            <div className="quiz-info">
              <div className="quiz-title">Product Onboarding</div>
              <div className="quiz-meta">8 questions • 5 min</div>
            </div>
            <div className="quiz-action">
              <button className="btn">Review</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
