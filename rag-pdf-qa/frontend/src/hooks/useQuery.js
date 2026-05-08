import { useState, useCallback, useRef } from 'react';
import apiClient from '../api/client';

export const useQuery = () => {
  const [queryLoading, setQueryLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const abortRef = useRef(null);

  const askQuestion = useCallback(async (question) => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setQueryLoading(true);
    setChatHistory(prev => [...prev, { role: 'user', text: question }]);
    try {
      const res = await apiClient.post('/api/ask-question', { question }, {
        signal: controller.signal
      });
      const data = res.data;
      if (data.error) {
        setChatHistory(prev => [...prev, { role: 'bot', text: data.answer }]);
      } else {
        setChatHistory(prev => [...prev, { role: 'bot', text: data.answer }]);
      }
    } catch (err) {
      if (err.name === 'CanceledError') return;
      setChatHistory(prev => [...prev, { role: 'bot', text: 'Could not reach the server. Check that the backend is running.' }]);
    } finally {
      setQueryLoading(false);
      abortRef.current = null;
    }
  }, []);

  return { askQuestion, queryLoading, chatHistory, setChatHistory };
};
