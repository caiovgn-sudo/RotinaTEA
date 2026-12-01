import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './index.css';

// Versões anteriores guardavam respostas do Supabase no cache "supabase-api" (até 24 h).
// O cache deixou de ser usado; apaga o que ficou nos aparelhos (dados de conta e checagem de conexão falsa).
if (typeof caches !== 'undefined') {
  caches.delete('supabase-api').catch(() => undefined);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
