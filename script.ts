const containerGrid = document.getElementById('containerGrid') as HTMLDivElement| null;
const btnMenu = document.getElementById('btnMenu') as HTMLButtonElement | null;
const menuLinks = document.getElementById('menuLinks') as HTMLElement | null;
const filterInput = document.getElementById('filterInput') as HTMLInputElement | null;


interface Curso {
    id: number; 
    tipo: string; 
    titulo: string; 
    tag: string; 
    duracao: number; 
    nivel: string;
}

let cursos: Curso[] = [];

async function carregarCursos(): Promise<void> {
try{
  const response = await fetch ("./cursos.json");
  cursos = await response.json() as Curso[];
  
  renderizarCursos(cursos);

} catch(erro: unknown) {
  console.error('Erro ao buscar cursos:', erro );
} 
}

function renderizarCursos(lista:Curso[]):void{
    if(!containerGrid) return 

  containerGrid.innerHTML = "";

  if(lista.length === 0){
    containerGrid.innerHTML = `
    <p> Não foram localizados cursos para o termo pesquisado </p>`;
    return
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
    `
});
  
};

carregarCursos();



btnMenu?.addEventListener('click', (event) => {
  if (!menuLinks) return;

  const button = event.currentTarget as HTMLButtonElement;

  const aberto = menuLinks.classList.toggle('aberto');
  button.setAttribute('aria-expanded', String(aberto));
  button.classList.toggle('aberto');
});

filterInput?.addEventListener('input', function(){
  const termo = filterInput.value.toLowerCase();

  const cursosFiltrados = cursos.filter(curso=>
    curso.titulo.toLowerCase().includes(termo) ||
    curso.tipo.toLowerCase().includes(termo) ||
    curso.tag.toLowerCase().includes(termo) ||
    curso.nivel.toLowerCase().includes(termo)
  );

  renderizarCursos(cursosFiltrados);

});