import { Request, Response, NextFunction } from 'express';
import { RecadoService } from '../services/RecadoService';
import { z } from 'zod';

const recadoService = new RecadoService();

// Define validation schema usando Zod
const criarRecadoSchema = z.object({
  nome: z.string().min(2, 'O nome deve ter no mínimo 2 caracteres').max(100, 'Nome muito longo'),
  mensagem: z.string().min(5, 'A mensagem deve ter no mínimo 5 caracteres').max(500, 'Mensagem muito longa'),
  urgente: z.boolean().optional(),
  cor: z.string().regex(/^#([A-Fa-f0-9]{3}){1,2}$/, 'Cor inválida').optional(),
  emoji: z.string().max(10, 'Emoji muito longo').optional(),
});

export class RecadoController {
  
  async criar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validação do corpo da requisição
      console.log('[DEBUG] Recebendo corpo:', req.body);
      const dadosValidados = criarRecadoSchema.parse(req.body);
      
      const novoRecado = await recadoService.criarRecado(
        dadosValidados.nome, 
        dadosValidados.mensagem,
        dadosValidados.urgente,
        dadosValidados.cor,
        dadosValidados.emoji
      );
      
      console.log('[DEBUG] Recado criado:', novoRecado);

      res.status(201).json({
        mensagem: 'Recado criado com sucesso!',
        recado: novoRecado
      });
    } catch (error) {
      console.error('[DEBUG] Erro capturado no controller:', error);
      if (error instanceof z.ZodError) {
        // Erro de validação
        res.status(400).json({ erros: (error as any).errors });
        return;
      }
      next(error);
    }
  }

  async listar(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Parse query params for pagination
      const page = parseInt(req.query.pagina as string) || 1;
      const limit = parseInt(req.query.limite as string) || 10;
      
      const resultado = await recadoService.listarRecados(page, limit);
      res.status(200).json(resultado);
    } catch (error) {
      next(error);
    }
  }

  async excluir(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const id = req.params.id as string;
      const idNumerico = parseInt(id);

      if (isNaN(idNumerico)) {
        res.status(400).json({ error: 'ID inválido' });
        return;
      }

      await recadoService.deletarRecado(idNumerico);
      
      res.status(200).json({ mensagem: 'Recado excluído com sucesso!' });
    } catch (error) {
      console.error('[DEBUG] Erro ao excluir recado:', error);
      next(error);
    }
  }
}
