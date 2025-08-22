import express from 'express';
import princesas from './src/data/princesas.js'

const app = express ();
const serverPort = 3000

app.get("/", (req, res) => 
{ 
    res.send(`Bem-vindos(as) ao reino mágico das Princesas Disney! ✨👑`) 
});

app.get("/princesas", (req, res) => {
    res.json(princesas);
});

app.get("/princesas/:id", (req, res) => {

    let id = req.params.id;

    id = parseInt(id);

    const princesa = princesas.find(b => b.id === id);

    if(princesa) {
        res.status(200).json(princesa);
    } else {
        res.status(404).json({
            message: "princesa não encontrada"
        })
    }
})

app.get("/princesas/nome/:nome", (req, res) => {
    let nome = req.params.nome.toLocaleLowerCase();

    const princesasEncontradas = princesas.filter(b => b.nome.toLowerCase().includes(nome));

    if(princesasEncontradas.length > 0) {
        res.status(200).json(princesasEncontradas);
    } else {
        res.status(404).json({
            message: "Princesa não encontrada"
        });
    }
});

app.get("/princesas/reino/:reino", (req, res) => {
    let reino = req.params.reino
    const princesasDoReino = princesas.filter(b => b.reino.toLowerCase() === reino.toLowerCase());
    if (princesasDoReino.length > 0) {
        res.status(200).json(princesasDoReino);
    } else {
        res.status(404).json({
            mensagem: "nenhum bruxo encontrado nesse reino!"
        })
    }
});

app.get("/princesas/ativas/sim", (req, res) => {
    const resultado = princesas.filter(b => b.ativa)

    if (resultado) {
        res.status(200).json(resultado)
    } else {
        res.status(404).json({erro: "nenhuma princesa ativa encontrada"})
    }
})

app.listen(serverPort, () => {
    console.log(`Servidor rodando na porta http://localhost:${serverPort}`);
});