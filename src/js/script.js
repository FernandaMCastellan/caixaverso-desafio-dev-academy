const containerGrid = document.getElementById('containerGrid');
const btnMenu = document.getElementById('btnMenu');
const menuLinks = document.getElementById('menuLinks');
const filterInput = document.getElementById('filterInput');
let cursos = [];
async function carregarCursos() {
    try {
        const response = await fetch("./cursos.json");
        cursos = await response.json();
        renderizarCursos(cursos);
    }
    catch (erro) {
        console.error('Erro ao buscar cursos:', erro);
    }
}
function renderizarCursos(lista) {
    if (!containerGrid)
        return;
    containerGrid.innerHTML = "";
    if (lista.length === 0) {
        containerGrid.innerHTML = `
    <p> Não foram localizados cursos para o termo pesquisado </p>`;
        return;
    }
    lista.forEach(curso => {
        containerGrid.innerHTML += `
    <article class="card">
      <span class="nivel ${curso.nivel.toLowerCase()}"> 
      ${curso.nivel.toUpperCase()}
      </span>
      <h3 class="card-titulo"> ${curso.titulo}</h3>
      <p class="card-descricao"> 
      <strong>${curso.tipo}:</strong>${curso.tag}
      </p>
      <button class="card-button">Saber mais</button>
    </article>
    `;
    });
}
;
carregarCursos();
btnMenu?.addEventListener('click', (event) => {
    if (!menuLinks)
        return;
    const button = event.currentTarget;
    const aberto = menuLinks.classList.toggle('aberto');
    button.setAttribute('aria-expanded', String(aberto));
    button.classList.toggle('aberto');
});
filterInput?.addEventListener('input', function () {
    const termo = filterInput.value.toLowerCase();
    const cursosFiltrados = cursos.filter(curso => curso.titulo.toLowerCase().includes(termo) ||
        curso.tipo.toLowerCase().includes(termo) ||
        curso.tag.toLowerCase().includes(termo) ||
        curso.nivel.toLowerCase().includes(termo));
    renderizarCursos(cursosFiltrados);
});
export {};
