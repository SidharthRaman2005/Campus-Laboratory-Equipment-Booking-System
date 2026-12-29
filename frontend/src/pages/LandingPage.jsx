import { useEffect, useState } from 'react';
import { getBackendHealth } from '../services/api';

export default function LandingPage() {
  const [connection, setConnection] = useState('checking');

  useEffect(() => {
    const controller = new AbortController();
    getBackendHealth(controller.signal)
      .then((data) => setConnection(data.status === 'UP' ? 'connected' : 'disconnected'))
      .catch((error) => {
        if (error.name !== 'AbortError') setConnection('disconnected');
      });
    return () => controller.abort();
  }, []);

  const labels = {
    checking: 'Checking backend connection...',
    connected: 'Backend connected',
    disconnected: 'Backend unavailable',
  };

  return (
    <main className="landing">
      <section className="landing-card">
        <p className="eyebrow">Campus Laboratory</p>
        <h1>Campus Laboratory Equipment Booking System</h1>
        <p className="description">Project setup and service connectivity</p>
        <p className={`connection ${connection}`} role="status">
          <span className="status-dot" aria-hidden="true" />
          {labels[connection]}
        </p>
      </section>
    </main>
  );
}
