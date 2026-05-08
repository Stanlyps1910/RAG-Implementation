import PDFUploader from './components/PDFUploader';
import ChatInterface from './components/ChatInterface';
import './App.css';

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
          <div>
            <h1>PDF Q&A</h1>
            <span className="sidebar-sub">RAG-powered assistant</span>
          </div>
        </div>
        <PDFUploader />
      </aside>
      <main className="main">
        <ChatInterface />
      </main>
    </div>
  );
}

export default App;
