import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import recadoRoutes from './routes/recadoRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

/**
 * Configurações globais de segurança e middlewares
 */
app.use(helmet());            // Adiciona cabeçalhos de segurança básicos
app.use(cors());              // Habilita Cors
app.use(express.json());      // Para processar o payload JSON

/**
 * Rotas Principais
 */
app.use('/recados', recadoRoutes);

/**
 * Health Check (Opcional, util para devops)
 */
app.get('/', (req, res) => {
  res.send('API do Mural de Recados está online!');
});

/**
 * Tratamento global de erros
 */
app.use(errorHandler);

export default app;
