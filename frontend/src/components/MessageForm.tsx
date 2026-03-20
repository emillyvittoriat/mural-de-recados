import React, { useState } from 'react';
import { Send, AlertCircle, Loader2 } from 'lucide-react';
import { createRecado } from '../services/api';

interface Props {
  onRecadoAdded: () => void;
}

const COLORS = [
  { name: 'Amarelo', value: '#fff9c4' },
  { name: 'Azul', value: '#e3f2fd' },
  { name: 'Verde', value: '#f1f8e9' },
  { name: 'Rosa', value: '#fce4ec' },
  { name: 'Roxo', value: '#f3e5f5' },
  { name: 'Laranja', value: '#fff3e0' },
];

export function MessageForm({ onRecadoAdded }: Props) {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [urgente, setUrgente] = useState(false);
  const [cor, setCor] = useState('#fff9c4');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const playSendSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = 'sine';
      const startTime = audioCtx.currentTime;
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
      
      notes.forEach((freq, i) => {
        oscillator.frequency.setValueAtTime(freq, startTime + i * 0.08);
      });
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start(startTime);
      oscillator.stop(startTime + 0.4);
    } catch (e) {
      console.error('AudioContext not supported', e);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !mensagem.trim()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await createRecado({
        nome: nome.trim(),
        mensagem: mensagem.trim(),
        urgente,
        cor,
      });

      playSendSound();
      setNome('');
      setMensagem('');
      setUrgente(false);
      setCor('#fff9c4');
      onRecadoAdded();

      const form = e.target as HTMLFormElement;
      form.classList.add('form-sent');
      setTimeout(() => form.classList.remove('form-sent'), 400);
    } catch (err) {
      console.error('Erro ao enviar recado:', err);
      setError('Houve um erro ao enviar o recado. Verifique os dados e tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="glass-panel">
      <form onSubmit={handleSubmit} className="message-form">
        <div className="form-group">
          <label htmlFor="nome">Seu Nome</label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome..."
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            placeholder="Escreva seu recado aqui..."
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group color-selector">
          <label>Cor do Post-it</label>
          <div className="color-grid">
            {COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                className={`color-btn ${cor === c.value ? 'active' : ''}`}
                style={{ backgroundColor: c.value }}
                onClick={() => setCor(c.value)}
                title={c.name}
                disabled={isSubmitting}
              />
            ))}
          </div>
        </div>

        <div className="form-footer-v4">
          <div className="checkbox-group-centered">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={urgente}
                onChange={(e) => setUrgente(e.target.checked)}
                disabled={isSubmitting}
              />
              Urgente? ⚠️
            </label>
          </div>

          <button type="submit" className="submit-btn-full" disabled={isSubmitting || !nome.trim() || !mensagem.trim()}>
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Enviando...
              </>
            ) : (
              <>
                <Send size={20} />
                Deixar Recado
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="error-message" style={{ color: '#ef4444', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
            <AlertCircle size={20} />
            {error}
          </div>
        )}
      </form>
    </div>
  );
}
