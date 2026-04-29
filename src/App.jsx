import React, { useState, useEffect } from "react";
import "./App.css";

function App() {


  const [lista, setLista] = useState(() => {
    try {
      const dados = localStorage.getItem("filmes");
      return dados ? JSON.parse(dados) : [];
    } catch {
      return [];
    }
  });

  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("Filme");
  const [status, setStatus] = useState("Pretendo Assistir");


  useEffect(() => {
    localStorage.setItem("filmes", JSON.stringify(lista));
  }, [lista]);

  const adicionarFilme = (e) => {
    e.preventDefault();
    if (!nome.trim()) return;

    const novoFilme = {
      id: Date.now(),
      nome,
      categoria,
      status,
      nota: 0,
      editando: false
    };

    setLista((prev) => [...prev, novoFilme]);
    setNome("");
  };

  const excluirFilme = (id) => {
    setLista((prev) => prev.filter((f) => f.id !== id));
  };

  const alterarStatus = (id, novoStatus) => {
    setLista((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, status: novoStatus } : f
      )
    );
  };

  const alterarNota = (id, n) => {
    setLista((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, nota: n } : f
      )
    );
  };

  const habilitarEdicao = (id) => {
    setLista((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, editando: true } : f
      )
    );
  };

  const atualizarNome = (id, novoNome) => {
    setLista((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, nome: novoNome } : f
      )
    );
  };

  const salvarEdicao = (id) => {
    setLista((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, editando: false } : f
      )
    );
  };

  return (
    <div className="app-wrapper">
      <aside className="sidebar">
        <h2 className="brand">LISTA DE FILMES</h2>

        <form onSubmit={adicionarFilme} className="form-clean">
          <div className="input-group">
            <label>Título</label>
            <input
              type="text"
              placeholder="Ex: Senhor dos Anéis"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Tipo</label>
            <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              <option value="Filme">Filme</option>
              <option value="Série">Série</option>
            </select>
          </div>

          <div className="input-group">
            <label>Status Inicial</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Pretendo Assistir">Pretendo Assistir</option>
              <option value="Assistindo">Assistindo</option>
              <option value="Assistido">Assistido</option>
            </select>
          </div>

          <button type="submit" className="btn-add">Adicionar à Lista</button>
        </form>
      </aside>

      <main className="main-content">
        <header className="main-header">
          <h1>MEUS TÍTULOS</h1>
          <span className="count">{lista.length} itens salvos</span>
        </header>

        <div className="grid-clean">
          {lista.map((filme) => (
            <div
              key={filme.id}
              className={`card-clean ${filme.status === "Assistido" ? "done" : ""}`}
            >
              <div className="card-top">
                <span className="tag">{filme.categoria}</span>
                <button
                  className="btn-delete"
                  onClick={() => excluirFilme(filme.id)}
                >
                  ✕
                </button>
              </div>

              <div className="card-body">
                {filme.editando ? (
                  <input
                    className="input-edit"
                    autoFocus
                    value={filme.nome}
                    onBlur={() => salvarEdicao(filme.id)}
                    onChange={(e) =>
                      atualizarNome(filme.id, e.target.value)
                    }
                    onKeyDown={(e) =>
                      e.key === "Enter" && salvarEdicao(filme.id)
                    }
                  />
                ) : (
                  <h3
                    onClick={() => habilitarEdicao(filme.id)}
                    className="title-clickable"
                  >
                    {filme.nome}
                  </h3>
                )}
              </div>

              <div className="card-footer">
                <select
                  className="select-status"
                  value={filme.status}
                  onChange={(e) =>
                    alterarStatus(filme.id, e.target.value)
                  }
                >
                  <option value="Pretendo Assistir">Pretendo Assistir</option>
                  <option value="Assistindo">Assistindo</option>
                  <option value="Assistido">Assistido</option>
                </select>

                <div className="stars-clean">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={filme.nota >= n ? "active" : ""}
                      onClick={() => alterarNota(filme.id, n)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;