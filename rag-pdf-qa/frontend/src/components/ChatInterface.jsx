import { useState, useEffect, useRef } from 'react';
import { useQuery } from '../hooks/useQuery';
import LoadingSpinner from './LoadingSpinner';

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const BotIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <circle cx="12" cy="16" r="1" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

const ChatInterface = () => {
  const { askQuestion, queryLoading, chatHistory, setChatHistory } = useQuery();
  const [question, setQuestion] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, queryLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!question.trim() || queryLoading) return;
    askQuestion(question.trim());
    setQuestion('');
  };

  return (
    <div className="chat">
      <div className="chat-header">
        <div className="chat-header-left">
          <BotIcon />
          <h2>Chat</h2>
        </div>
        {chatHistory.length > 0 && (
          <button onClick={() => setChatHistory([])} className="chat-clear">
            Clear
          </button>
        )}
      </div>

      <div className="chat-messages">
        {chatHistory.length === 0 ? (
          <div className="chat-empty">
            <BotIcon />
            <p>Upload a PDF and ask a question to get started</p>
          </div>
        ) : (
          chatHistory.map((msg, i) => (
            <div key={i} className={`msg msg--${msg.role}`}>
              <div className="msg-avatar">
                {msg.role === 'user' ? <UserIcon /> : <BotIcon />}
              </div>
              <div className="msg-content">
                <p>{msg.text}</p>
              </div>
            </div>
          ))
        )}
        {queryLoading && (
          <div className="msg msg--bot">
            <div className="msg-avatar"><BotIcon /></div>
            <div className="msg-content">
              <div className="typing">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="chat-input">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={'Ask a question about the PDF...'}
          disabled={queryLoading}
        />
        <button
          type="submit"
          disabled={queryLoading || !question.trim()}
          className="chat-send"
          title={'Send'}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;
