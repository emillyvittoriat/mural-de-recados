import prisma from '../config/db';
import xss from 'xss';

export class RecadoService {
  /**
   * Cria um novo recado no mural após sanitizar o conteúdo.
   */
  async criarRecado(nome: string, mensagem: string, urgente: boolean = false, cor?: string, emoji?: string) {
    // Sanitizar entradas para prevenir XSS
    const nomeSanitizado = xss(nome.trim());
    const mensagemSanitizada = xss(mensagem.trim());
    const corSanitizada = cor ? xss(cor.trim()) : undefined;
    const emojiSanitizado = emoji ? xss(emoji.trim()) : undefined;

    if (!nomeSanitizado || !mensagemSanitizada) {
      throw new Error('Nome ou mensagem não podem ser vazios.');
    }

    const recado = await prisma.recado.create({
      data: {
        nome: nomeSanitizado,
        mensagem: mensagemSanitizada,
        urgente,
        cor: corSanitizada,
        emoji: emojiSanitizado,
      },
    });

    return recado;
  }

  /**
   * Retorna os recados ordenados por data (mais recentes primeiro).
   * Suporta paginação simples através de skip e take.
   */
  async listarRecados(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [recados, total] = await Promise.all([
      prisma.recado.findMany({
        orderBy: { data: 'desc' },
        skip,
        take: limit,
      }),
      prisma.recado.count(),
    ]);

    return {
      total,
      paginaAtual: page,
      totalPaginas: Math.ceil(total / limit),
      recados,
    };
  }

  /**
   * Remove um recado do mural pelo ID.
   */
  async deletarRecado(id: number) {
    const recado = await prisma.recado.delete({
      where: { id },
    });
    return recado;
  }
}
