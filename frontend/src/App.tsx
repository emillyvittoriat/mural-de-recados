import { useEffect, useState } from 'react';
import { MessageForm } from './components/MessageForm';
import { MessageList } from './components/MessageList';
import { getRecados, deleteRecado } from './services/api';
import type { Recado } from './services/api';
import { Moon, Sun } from 'lucide-react';

function App() {
  const [recados, setRecados] = useState<Recado[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const fetchRecados = async () => {
    try {
      setIsLoading(true);
      const data = await getRecados();
      setRecados(data);
    } catch (error) {
      console.error("Erro ao buscar recados:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja excluir este recado?')) return;
    
    try {
      await deleteRecado(id);
      fetchRecados();
    } catch (error) {
      console.error("Erro ao excluir recado:", error);
      alert("Houve um erro ao excluir o recado.");
    }
  };

  useEffect(() => {
    fetchRecados();
  }, []);

  return (
    <main>
      <button 
        className="theme-toggle" 
        onClick={toggleTheme}
        title={isDarkMode ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
      >
        {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>

      <header>
        <h1>Mural de Recados</h1>
      </header>

      <section>
        <MessageForm onRecadoAdded={fetchRecados} />
      </section>

      <section>
        <MessageList recados={recados} isLoading={isLoading} onDelete={handleDelete} />
      </section>
    </main>
  );
}

export default App;
