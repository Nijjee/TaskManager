import { Component } from 'react';

const styles = {
  wrap: {
    padding: 40,
    fontFamily: 'system-ui, sans-serif',
    maxWidth: 720,
    margin: '0 auto',
    textAlign: 'center',
  },
  title: { fontSize: 24, marginBottom: 8 },
  text: { color: '#64748b', marginBottom: 16 },
  details: {
    textAlign: 'left',
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  stack: {
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    fontSize: 12,
    color: '#475569',
    fontFamily: 'ui-monospace, monospace',
    maxHeight: 240,
    overflow: 'auto',
    margin: '8px 0 0',
  },
  actions: { display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' },
  btnPrimary: {
    padding: '10px 20px',
    borderRadius: 10,
    border: 'none',
    background: '#6366f1',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
  },
  btnDanger: {
    padding: '10px 20px',
    borderRadius: 10,
    border: '1px solid #ef4444',
    background: '#fff',
    color: '#ef4444',
    fontWeight: 600,
    cursor: 'pointer',
  },
};

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    this.setState({ info });
    console.error('Ошибка в приложении:', error, info);
  }

  resetApp = () => {
    localStorage.removeItem('tasks');
    window.location.reload();
  };

  render() {
    const { error, info } = this.state;
    if (error) {
      return (
        <div style={styles.wrap}>
          <h1 style={styles.title}>Что-то пошло не так 😔</h1>
          <p style={styles.text}>{String(error.message || error)}</p>
          {(error.stack || info?.componentStack) && (
            <details style={styles.details}>
              <summary>Технические детали (пришлите этот текст, если нужна помощь)</summary>
              <pre style={styles.stack}>
                {error.stack}
                {info?.componentStack ? '\n\nКомпоненты:\n' + info.componentStack : ''}
              </pre>
            </details>
          )}
          <div style={styles.actions}>
            <button onClick={() => window.location.reload()} style={styles.btnPrimary}>
              Перезагрузить
            </button>
            <button onClick={this.resetApp} style={styles.btnDanger}>
              Сбросить данные и перезапустить
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
