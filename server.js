const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

if (!fs.existsSync("./produtos.json")) {
    fs.writeFileSync("./produtos.json", "[]");
}

app.get('/produtos/pagina/:numero', (req, res) => {
  const pagina = parseInt(req.params.numero);
  const itensPorPagina = 10;

  if (isNaN(pagina) || pagina < 1) {
    return res.status(400).json({ erro: 'Número de página inválido' });
  }

  try {
    const data = fs.readFileSync('./produtos.json', 'utf8');

    const produtos = JSON.parse(data);

    const inicio = (pagina - 1) * itensPorPagina;
    const fim = inicio + itensPorPagina;
    const paginaProdutos = produtos.slice(inicio, fim);

    if (paginaProdutos.length === 0) {
      return res.status(404).json({ erro: 'Página não encontrada' });
    }

    res.status(200).json(paginaProdutos);
  } catch (error) {
    console.error('erro ao listar paginas', error)
    res.status(500).json({ erro: 'Erro ao ler o arquivo de produtos' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
