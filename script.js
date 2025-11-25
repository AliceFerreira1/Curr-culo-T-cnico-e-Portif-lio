const usuarioGithub = "AliceFerreira1"; // seu usuário real do GitHub

async function carregarRepositorios() {
  const containerRepos = document.getElementById("lista-repositorios");
  if (!containerRepos) return;

  try {
    const resposta = await fetch(
      `https://api.github.com/users/${usuarioGithub}/repos?sort=updated`
    );

    if (!resposta.ok) {
      throw new Error("Não foi possível carregar os repositórios.");
    }

    const repositorios = await resposta.json();

    const repositoriosLimitados = repositorios.slice(0, 6);

    repositoriosLimitados.forEach((repo) => {
      const item = document.createElement("div");
      item.classList.add("item-repositorio");

      item.innerHTML = `
        <h4>${repo.name}</h4>
        <p>${repo.description || "Sem descrição definida."}</p>
        <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">
          Ver no GitHub
        </a>
      `;

      containerRepos.appendChild(item);
    });
  } catch (erro) {
    console.error(erro);
  }
}

carregarRepositorios();
