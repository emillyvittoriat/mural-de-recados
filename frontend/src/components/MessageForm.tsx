import { useState } from 'react';
import { createRecado } from '../services/api';
import { Send } from 'lucide-react';

interface Props {
  onRecadoAdded: () => void;
}

export function MessageForm({ onRecadoAdded }: Props) {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [urgente, setUrgente] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const playSendSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = 'sine';
      
      // Arpeggio ascendente (C5, E5, G5) - Som "mágico" de sucesso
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

    try {
      setIsSubmitting(true);
      await createRecado({ nome, mensagem, urgente });
      
      playSendSound();
      setSent(true);
      setTimeout(() => setSent(false), 1000);

      setNome('');
      setMensagem('');
      setUrgente(false);
      onRecadoAdded();
    } catch (error) {
      console.error('Erro ao criar recado:', error);
      alert('Houve um erro ao enviar o recado. Verifique os dados e tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className={`glass-panel ${sent ? 'form-sent' : ''}`} onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="nome">Seu Nome</label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Como gostaria de ser chamado?"
          maxLength={100}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="mensagem">Mensagem</label>
        <textarea
          id="mensagem"
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Escreva seu recado aqui..."
          maxLength={500}
          required
        />
      </div>

      <div className="form-group checkbox-group">
        <label className="checkbox-label">
          <input 
            type="checkbox" 
            checked={urgente} 
            onChange={(e) => setUrgente(e.target.checked)} 
          />
          <span>Este recado é urgente? ⚠️</span>
        </label>
      </div>

      <button type="submit" disabled={isSubmitting || !nome.trim() || !mensagem.trim()}>
        {isSubmitting ? 'Enviando...' : (
          <>
            <Send size={18} />
            Deixar Recado
          </>
        )}
      </button>
    </form>
  );
}
