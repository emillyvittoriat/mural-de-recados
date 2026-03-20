import type { Recado } from '../services/api';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Notebook, Trash2 } from 'lucide-react';

interface Props {
  recados: Recado[];
  isLoading: boolean;
  onDelete: (id: number) => void;
}

export function MessageList({ recados, isLoading, onDelete }: Props) {
  if (isLoading) {
    return (
      <div className="glass-panel loading">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mb-2" style={{ borderRightColor: 'transparent', width: 32, height: 32, borderWidth: 3, borderStyle: 'solid', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
        <p>Carregando recados maravilhosos...</p>
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (recados.length === 0) {
    return (
      <div className="glass-panel empty-state">
        <Notebook size={64} className="mx-auto mb-4 opacity-50 block" style={{margin: '0 auto 1.5rem', color: 'var(--margin-color)'}} />
        <h3>O mural está vazio! 📔</h3>
        <p>Seja o primeiro a deixar uma mensagem especial.</p>
      </div>
    );
  }

  return (
    <div className="message-grid">
      {recados.map((recado) => (
        <div
          key={recado.id}
          className="message-card"
          style={{ backgroundColor: recado.cor || '#fff9c4' }}
        >

          <div className="card-header">
            <div className="author-info">
              <div className="avatar">
                {recado.nome.charAt(0).toUpperCase()}
              </div>
              <div className="author-meta">
                <span className="author-name">{recado.nome}</span>
                <span className="card-date">
                  {formatDistanceToNow(new Date(recado.data), { addSuffix: true, locale: ptBR })}
                </span>
              </div>
            </div>

            <div className="card-actions">
              {recado.urgente && (
                <span className="urgent-mini-badge" title="Urgente!">⚠️</span>
              )}
              <button
                className="card-delete-btn"
                onClick={() => onDelete(recado.id)}
                title="Excluir recado"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          <div className="card-content">
            {recado.mensagem}
          </div>
        </div>
      ))}
    </div>
  );
}
