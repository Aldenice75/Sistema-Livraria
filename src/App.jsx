import { useEffect, useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [livros, setLivros] = useState([]);

  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [preco, setPreco] = useState("");

  async function carregarLivros() {
    try {
      const response = await api.get("/livros");
      setLivros(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    carregarLivros();
  }, []);

  async function cadastrarLivro(e) {
    e.preventDefault();

    try {
      await api.post("/livros", {
        titulo,
        autor,
        preco: Number(preco),
      });

      setTitulo("");
      setAutor("");
      setPreco("");

      carregarLivros();
    } catch (error) {
      console.error(error);
    }
  }

  async function excluirLivro(id) {
    try {
      await api.delete(`/livros/${id}`);
      carregarLivros();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="container">

      <h1>Sistema de Livraria</h1>

      <form onSubmit={cadastrarLivro} className="formulario">

        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Autor"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          required
        />

        <input
          type="number"
          step="0.01"
          placeholder="Preço"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          required
        />

        <button type="submit">
          Cadastrar Livro
        </button>

      </form>

      <table>

        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Autor</th>
            <th>Preço</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>

          {livros.map((livro) => (
            <tr key={livro.id}>
              <td>{livro.id}</td>
              <td>{livro.titulo}</td>
              <td>{livro.autor}</td>
              <td>R$ {livro.preco}</td>

              <td>
                <button
                  onClick={() => excluirLivro(livro.id)}
                  className="btnExcluir"
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default App;