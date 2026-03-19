import app from './app';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`Use POST /recados para criar um recado`);
  console.log(`Use GET /recados para listar os recados`);
});
