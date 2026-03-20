import axios from 'axios';

// No ambiente local, o proxy do Vite resolve para localhost:3000
// Na Vercel, usaremos a variável de ambiente VITE_API_URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/',
});

export interface Recado {
  id: number;
  nome: string;
  mensagem: string;
  data: string;
  urgente: boolean;
  cor?: string;
  emoji?: string;
}

export const getRecados = async (): Promise<Recado[]> => {
  const response = await api.get('/recados');
  return response.data.recados || [];
};

export const createRecado = async (dados: { nome: string; mensagem: string; urgente?: boolean; cor?: string; emoji?: string }): Promise<Recado> => {
  const response = await api.post('/recados', dados);
  return response.data.recado;
};

export const deleteRecado = async (id: number): Promise<void> => {
  await api.delete(`/recados/${id}`);
};

export default api;
