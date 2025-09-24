window.addEventListener("load", async () => {
  const div_root = document.querySelector("#root");
  const resposta = await fetch("http://localhost:3000/produtos");
  const produtos = await resposta.json();

  produtos.map((p) => {
    const div_card = document.createElement("div");
    div_card.classList.add("card");

    const imagem_card = document.createElement("img");
    imagem_card.src = p.imagem;

    const overlay = document.createElement("div");
    overlay.classList.add("overlay");

    const titulo_card = document.createElement("h5");
    titulo_card.innerText = p.titulo;

    const preco_card = document.createElement("h6");
    preco_card.innerText = p.preco;

    overlay.appendChild(titulo_card);
    overlay.appendChild(preco_card);

    div_card.appendChild(imagem_card);
    div_card.appendChild(overlay);
    div_root.appendChild(div_card);
  });
});
