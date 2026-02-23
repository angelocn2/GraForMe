// main.js - Grafando
document.body.classList.add('js-active');

// Use globals from CDNs
const cytoscape = window.cytoscape;
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const confetti = window.confetti;

if (gsap && ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

// Pages Definitions
const Pages = {
  home: `
    <section class="hero">
      <div class="container">
        <h1 class="reveal">Domine o Mundo dos Grafos</h1>
        <p class="reveal">Aprenda Teoria dos Grafos estudando e praticando. Explore estruturas conectadas através de lições interativas e algoritmos fundamentais.</p>
        <div class="cta-group reveal">
          <a href="#/basico" class="btn btn-primary">Começar Jornada</a>
          <a href="#/sandbox" class="btn btn-secondary">Simulador Interativo</a>
        </div>
      </div>
    </section>

    <section class="container" style="padding-top: 0">
      <div class="sections-grid">
        <div class="level-card basico reveal" onclick="window.location.hash = '/basico'">
          <span class="level-badge">Nível 1</span>
          <h3>Básico</h3>
          <p>Vertices, arestas e os fundamentos da teoria.</p>
          <button class="btn btn-secondary" style="width: 100%">Entrar</button>
        </div>
        <div class="level-card intermediario reveal" onclick="window.location.hash = '/intermediario'">
          <span class="level-badge">Nível 2</span>
          <h3>Intermediário</h3>
          <p>Algoritmos de busca e caminhos mínimos.</p>
          <button class="btn btn-secondary" style="width: 100%">Entrar</button>
        </div>
        <div class="level-card avancado reveal" onclick="window.location.hash = '/avancado'">
          <span class="level-badge">Nível 3</span>
          <h3>Avançado</h3>
          <p>Fluxos, coloração e complexidade.</p>
          <button class="btn btn-secondary" style="width: 100%">Entrar</button>
        </div>
      </div>
    </section>
  `,
  basico: `
    <section id="basico" style="padding-top: 5rem;">
      <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <a href="#/" style="display: inline-flex; align-items: center; gap: 0.5rem; color: var(--color-gray); margin-bottom: 1rem;">
                <i data-lucide="arrow-left"></i> Voltar ao início
            </a>
            <br>
          <span class="level-badge" style="background: #fef3c7; color: #92400e;">Nível 1</span>
          <h2>Conceitos Básicos</h2>
          <p style="color: var(--color-gray);">Explore as lições interativas abaixo para entender os fundamentos.</p>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>O que é um Grafo?</h3>
            <p>Um grafo é um conjunto de objetos chamados <strong>Vértices</strong> (ou nós) conectados por <strong>Arestas</strong>.</p>
            <div class="lesson-badge-info">
              <strong>💡 Dica:</strong> Tente clicar nos nós ao lado!
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-lesson-1" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-lesson-2" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Direcionamento</h3>
            <p>Em um <strong>Grafo Direcionado</strong>, as arestas têm um sentido definido.</p>
            <div class="lesson-badge-info">
              <strong>👉 Olhe as setas:</strong> Elas indicam a direção do fluxo.
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Vizinhos e Adjacência</h3>
            <p>Dois vértices ligados por uma aresta são chamados de vizinhos.</p>
            <div class="lesson-badge-info">
              <strong>🔢 Conectividade:</strong> Define como a informação se espalha.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-lesson-3" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-lesson-4" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Grau de um Vértice</h3>
            <p>O <strong>Grau</strong> é o número de conexões de um nó. Em grafos direcionados, temos o <i>Grau de Entrada</i> e o <i>Grau de Saída</i>.</p>
            <div class="lesson-badge-info">
              <strong>📊 Influência:</strong> Nós com muitos vizinhos são "hubs" centrais na rede.
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Caminhos e Ciclos</h3>
            <p>Um <strong>Caminho</strong> é uma rota entre nós. Se você volta ao ponto inicial, criou um <strong>Ciclo</strong>.</p>
            <div class="lesson-badge-info">
              <strong>🔄 Fluxo:</strong> Ciclos podem representar redundância ou loops infinitos.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-lesson-5" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-lesson-6" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Grafos Ponderados</h3>
            <p><strong>Pesos</strong> são valores nas arestas (como distância ou custo). Essencial para rotas de GPS.</p>
            <div class="lesson-badge-info">
              <strong>⚖️ Otimização:</strong> Usado para achar o caminho mais barato ou rápido.
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Conectividade</h3>
            <p>Um grafo é <strong>Conectado</strong> se você puder chegar de qualquer nó a qualquer outro. Caso contrário, ele é desconexo.</p>
            <div class="lesson-badge-info">
              <strong>🧩 Componentes:</strong> Gráficos desconexos possuem blocos isolados de informação.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-lesson-7" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-lesson-8" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Loops e Multiarestas</h3>
            <p>Um <strong>Loop</strong> liga um nó a ele mesmo. <strong>Multiarestas</strong> são várias ligações entre dois mesmos nós.</p>
            <div class="lesson-badge-info">
              <strong>🚫 Grafo Simples:</strong> Um grafo que proíbe esses dois casos é chamado de Grafo Simples.
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
            </div>
            <h3>Árvores</h3>
            <p>Uma <strong>Árvore</strong> é um grafo conectado que não possui ciclos. É a base para pastas no seu PC e hierarquias.</p>
            <div class="lesson-badge-info">
              <strong>🌳 Estrutura:</strong> Árvores são os grafos mais eficientes para organizar dados.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-lesson-9" class="mini-cy"></div>
          </div>
        </div>
      </div>
    </section>
  `,
  intermediario: `
    <section id="intermediario" style="padding-top: 5rem;">
      <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <a href="#/" style="display: inline-flex; align-items: center; gap: 0.5rem; color: var(--color-gray); margin-bottom: 1rem;">
                <i data-lucide="arrow-left"></i> Voltar ao início
            </a>
            <br>
          <span class="level-badge" style="background: #fffbeb; color: #b45309;">Nível 2</span>
          <h2>Caminhos e Algoritmos</h2>
          <p style="color: var(--color-gray);">Dominando a forma como navegamos e processamos informações em redes.</p>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Representação Digital</h3>
            <p>Computadores não "veem" desenhos. Eles usam <strong>Matrizes de Adjacência</strong> ou <strong>Listas</strong> para processar grafos.</p>
            <div class="lesson-badge-info">
              <strong>💻 Eficiência:</strong> A forma como você guarda o grafo muda a velocidade do seu código.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-inter-1" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-inter-2" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Busca em Largura (BFS)</h3>
            <p>A <strong>BFS</strong> explora o grafo em camadas. Ela é a base para achar o menor caminho entre dois pontos em redes sociais ou mapas.</p>
            <div class="lesson-badge-info">
              <strong>🌊 Estratégia:</strong> Explore todos os vizinhos antes de ir mais fundo.
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Busca em Profundidade (DFS)</h3>
            <p>A <strong>DFS</strong> mergulha o máximo possível em um caminho antes de voltar. Útil para entender a estrutura de dependências.</p>
            <div class="lesson-badge-info">
              <strong>🧗‍♂️ Mergulho:</strong> Ótima para detectar ciclos e explorar labirintos.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-inter-3" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-inter-4" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Algoritmo de Dijkstra</h3>
            <p>O GPS da vida real. Calcula o <strong>Caminho Mínimo</strong> focando no menor custo acumulado de rotas.</p>
            <div class="lesson-badge-info">
              <strong>📍 GPS:</strong> Vital para logística, telecomunicações e IA.
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Caminhos Eulerianos</h3>
            <p>Um caminho que passa por todas as <strong>Arestas</strong> exatamente uma vez. O famoso desafio de desenhar sem tirar o lápis do papel.</p>
            <div class="lesson-badge-info">
              <strong>🌉 Pontes:</strong> Surgiu com o problema das Pontes de Königsberg.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-inter-5" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-inter-6" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Árvore Geradora Mínima</h3>
            <p>O objetivo é conectar todos os pontos com o <strong>Menor Custo Total</strong> possível, sem criar ciclos.</p>
            <div class="lesson-badge-info">
              <strong>🔌 Infraestrutura:</strong> Usado para planejar redes de energia e fibra óptica rentáveis.
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Emparelhamento Bipartido</h3>
            <p>Como dividir elementos em dois grupos e ligá-los de forma ótima (ex: trabalhadores e tarefas).</p>
            <div class="lesson-badge-info">
              <strong>🤝 Match:</strong> Base para sistemas de recomendação e atribuição de recursos.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-inter-7" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-inter-8" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
            </div>
            <h3>Ordenação Topológica</h3>
            <p>Organizar tarefas que têm dependências. Você não pode vestir o sapato antes da meia!</p>
            <div class="lesson-badge-info">
              <strong>📅 Planejamento:</strong> Essencial para compiladores e gestão de projetos (PERT/CPM).
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  avancado: `
    <section id="avancado" style="padding-top: 5rem;">
      <div class="container">
        <div style="text-align: center; margin-bottom: 4rem;">
            <a href="#/" style="display: inline-flex; align-items: center; gap: 0.5rem; color: var(--color-gray); margin-bottom: 1rem;">
                <i data-lucide="arrow-left"></i> Voltar ao início
            </a>
            <br>
          <span class="level-badge" style="background: #fee2e2; color: #991b1b;">Nível 3</span>
          <h2>Complexidade e Fluxos</h2>
          <p style="color: var(--color-gray);">Trabalhando com problemas de grande escala e limites matemáticos.</p>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Fluxo Máximo</h3>
            <p>Quanto de informação (ou água, ou carros) pode passar por uma rede com limites de capacidade?</p>
            <div class="lesson-badge-info">
              <strong>🚰 Capacidade:</strong> O Teorema Max-Flow Min-Cut define o gargalo de qualquer sistema.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-adv-1" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-adv-2" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Grafos Planares</h3>
            <p>Um grafo que pode ser desenhado sem que nenhuma aresta se cruze. Vital para o design de circuitos integrados.</p>
            <div class="lesson-badge-info">
              <strong>📐 Geometria:</strong> Grafos não planares precisam de "vias" em diferentes níveis (como pontes).
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Coloração de Grafos</h3>
            <p>Como colorir vértices para que nenhum vizinho tenha a mesma cor. Aplicado em frequências de celular e horários.</p>
            <div class="lesson-badge-info">
              <strong>🎨 Otimização:</strong> Resolver o problema com o mínimo de cores (Número Cromático).
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-adv-3" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-adv-4" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Componentes Fortemente Conexos</h3>
            <p>Em grafos direcionados, são grupos onde todos os nós conseguem chegar uns nos outros.</p>
            <div class="lesson-badge-info">
              <strong>🔍 Comunidades:</strong> Usado para detectar grupos de interesse e estruturas em sites como a Wikipédia.
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Círculos Hamiltonianos</h3>
            <p>O desafio de visitar todos os vértices exatamente uma vez e voltar ao início. É a base do Problema do Caixeiro Viajante.</p>
            <div class="lesson-badge-info">
              <strong>🚲 Logística:</strong> Um dos problemas mais difíceis (NP-Duro) da computação moderna.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-adv-5" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-adv-6" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Centralidade e PageRank</h3>
            <p>Como medir a importância de um nó? O algoritmo do Google pontua páginas baseando-se em quem aponta para elas.</p>
            <div class="lesson-badge-info">
              <strong>🔝 Autoridade:</strong> Quanto mais nós importantes apontam para você, mais importante você é.
            </div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
              <div class="step-dot"></div>
            </div>
            <h3>Isomorfismo de Grafos</h3>
            <p>Dois grafos podem parecer diferentes visualmente, mas ter a mesma estrutura exata de conexões.</p>
            <div class="lesson-badge-info">
              <strong>👯‍♂️ Gêmeos:</strong> Essencial para comparação de moléculas químicas e reconhecimento de padrões.
            </div>
          </div>
          <div class="lesson-graph">
            <div id="cy-adv-7" class="mini-cy"></div>
          </div>
        </div>

        <div class="lesson-block reveal">
          <div class="lesson-graph">
            <div id="cy-adv-8" class="mini-cy"></div>
          </div>
          <div class="lesson-content">
            <div class="step-indicator">
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot"></div>
              <div class="step-dot active"></div>
            </div>
            <h3>Grafos Aleatórios</h3>
            <p>Como redes gigantes (como a Internet ou o cérebro) se formam e se comportam estatisticamente.</p>
            <div class="lesson-badge-info">
              <strong>🎲 Probabilidade:</strong> Estuda o surgimento de propriedades globais a partir de conexões aleatórias.
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  sandbox: `
    <section class="container" style="padding-top: 5rem;">
      <div style="text-align: center; margin-bottom: 2rem;">
        <span class="level-badge" style="background: #e0f2fe; color: #075985;">Laboratório</span>
        <h2>Laboratório Integrativo</h2>
        <p style="color: var(--color-gray);">Crie seus próprios grafos e teste algoritmos em tempo real.</p>
      </div>

      <div class="sandbox-container">
        <!-- Main Workspace -->
        <div class="graph-workspace">
          <div class="workspace-header">
            <div class="control-group">
                <button class="tool-btn active" id="tool-select" title="Selecionar (V)"><i data-lucide="mouse-pointer-2"></i></button>
                <button class="tool-btn" id="tool-node" title="Adicionar Nó (N)"><i data-lucide="plus-circle"></i></button>
                <button class="tool-btn" id="tool-edge" title="Adicionar Aresta (E)"><i data-lucide="share-2"></i></button>
                <button class="tool-btn" id="tool-delete" title="Remover (DEL)"><i data-lucide="eraser"></i></button>
            </div>
            <div class="control-group">
                <button class="tool-btn" id="sb-randomize" title="Aleatório"><i data-lucide="refresh-cw"></i></button>
                <button class="tool-btn" id="sb-clear" title="Limpar Tudo"><i data-lucide="trash-2"></i></button>
            </div>
          </div>
          
          <div id="cy-sandbox"></div>

          <div class="workspace-footer">
            <span id="sb-status"><i data-lucide="info" style="width:14px; margin-right:4px;"></i> Pronto para editar</span>
            <span id="sb-stats" style="margin-left: auto;">Vértices: 0 | Arestas: 0</span>
          </div>
        </div>

        <!-- Sidebar (Editor / Examples) -->
        <div class="code-sidebar">
          <div class="sidebar-tabs">
            <button class="tab-btn active" data-tab="editor">Editor</button>
            <button class="tab-btn" data-tab="examples">Exemplos</button>
          </div>

          <div class="sidebar-content active" id="tab-editor">
            <div class="code-editor-wrapper">
              <textarea class="code-editor" id="js-editor" spellcheck="false">// Escreva seu algoritmo aqui
// O objeto 'cy' está disponível para manipular o grafo

async function rodarAlgoritmo() {
  // Exemplo: Destacar todos os nós
  cy.nodes().forEach(node => {
    node.animate({
      style: { 'background-color': '#ef4444' },
      duration: 500
    });
  });
}

rodarAlgoritmo();
</textarea>
              <div class="editor-footer">
                <span class="lang-badge">JavaScript</span>
                <button class="run-btn" id="run-code">
                  <i data-lucide="play"></i> Rodar Código
                </button>
              </div>
            </div>
          </div>

          <div class="sidebar-content" id="tab-examples">
            <div class="examples-list">
              <div class="example-item" data-example="bfs">
                <h4>Busca em Largura (BFS)</h4>
                <p>Navega pelo grafo em camadas a partir de um nó inicial.</p>
              </div>
              <div class="example-item" data-example="dfs">
                <h4>Busca em Profundidade (DFS)</h4>
                <p>Explora cada ramo até o limite antes do backtracking.</p>
              </div>
              <div class="example-item" data-example="dijkstra">
                <h4>Menor Caminho (Dijkstra)</h4>
                <p>Encontra a rota mais eficiente entre dois pontos.</p>
              </div>
              <div class="example-item" data-example="colors">
                <h4>Coloração de Vértices</h4>
                <p>Aplica cores diferentes para vizinhos adjacentes.</p>
              </div>
              <div class="example-item" data-example="python-snip">
                <h4>Snippet Python (Referência)</h4>
                <p>Veja como este algoritmo seria escrito em Python.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  aplicacoes: `
    <section class="container" style="padding-top: 5rem;">
      <div style="text-align: center; margin-bottom: 4rem;">
        <span class="level-badge" style="background: #dcfce7; color: #166534;">Impacto Real</span>
        <h1 style="font-size: 3rem; margin-bottom: 1rem;">Onde os Grafos Vivem?</h1>
        <p style="font-size: 1.25rem; color: var(--color-gray); max-width: 800px; margin: 0 auto;">Da rota do seu GPS às recomendações da Netflix, a Teoria dos Grafos é o motor invisível da tecnologia moderna.</p>
      </div>

      <div class="sections-grid">
        <div class="level-card reveal" style="padding-top: 0;">
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&h=250" style="width:100%; border-radius: 0 0 1rem 1rem; margin-bottom: 2rem; object-fit: cover;">
          <span class="level-badge" style="background: #e0f2fe; color: #0369a1;">Mídia Social</span>
          <h3>Redes e Comunidades</h3>
          <p>Facebook e LinkedIn usam grafos para detectar "comunidades" e sugerir novos amigos baseados em conexões mútuas.</p>
          <div class="lesson-badge-info" style="border-color: #3b82f6;"><strong>Conceito:</strong> Centralidade e Agrupamento.</div>
        </div>

        <div class="level-card reveal" style="padding-top: 0;">
          <img src="https://images.unsplash.com/photo-1559136656-3db4bf6c35f8?auto=format&fit=crop&w=400&h=250" style="width:100%; border-radius: 0 0 1rem 1rem; margin-bottom: 2rem; object-fit: cover;">
          <span class="level-badge" style="background: #fef3c7; color: #92400e;">Logística</span>
          <h3>Roteamento e GPS</h3>
          <p>O Google Maps resolve o problema do "Menor Caminho" bilhões de vezes ao dia, considerando trânsito em tempo real como "pesos" nas arestas.</p>
          <div class="lesson-badge-info"><strong>Algoritmo:</strong> Dijkstra e A*.</div>
        </div>

        <div class="level-card reveal" style="padding-top: 0;">
          <img src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&h=250" style="width:100%; border-radius: 0 0 1rem 1rem; margin-bottom: 2rem; object-fit: cover;">
          <span class="level-badge" style="background: #fee2e2; color: #b91c1c;">Segurança</span>
          <h3>Detecção de Fraude</h3>
          <p>Bancos analisam grafos de transações para identificar padrões cíclicos complexos que indicam lavagem de dinheiro ou fraude.</p>
          <div class="lesson-badge-info" style="border-color: #ef4444;"><strong>Conceito:</strong> Ciclos e Clique Mining.</div>
        </div>
      </div>

      <div class="sections-grid" style="margin-top: 2rem;">
        <div class="get-started reveal" style="grid-column: span 3; background: var(--color-dark); color: white; display: flex; align-items: center; justify-content: space-between; padding: 4rem; border-radius: 2rem;">
          <div style="max-width: 60%;">
            <h2 style="color: white; font-size: 2.5rem; margin-bottom: 1rem;">O Cérebro Humano</h2>
            <p style="color: #94a3b8; font-size: 1.1rem;">A neurociência moderna estuda o "Connectome" — o mapa de conexões neurais — como um grafo gigante para entender doenças e consciência.</p>
          </div>
          <a href="#/sandbox" class="btn btn-primary">Testar no Lab</a>
        </div>
      </div>
    </section>
  `
};

// Router Function
function router() {
  const path = window.location.hash.slice(2) || 'home';
  const root = document.getElementById('app-root');

  // Clear existing ScrollTriggers
  if (window.ScrollTrigger) {
    window.ScrollTrigger.getAll().forEach(st => st.kill());
  }

  // Inject content
  root.innerHTML = Pages[path] || Pages.home;

  // Re-initialize scripts
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Smooth scroll to top on page change
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Init animations
  initAnimations();

  // Route specific initializations
  if (path === 'home') {
    // any home specific init
  } else if (path === 'basico') {
    initLessonGraphs();
  } else if (path === 'intermediario') {
    initInterGraphs();
  } else if (path === 'avancado') {
    initAdvGraphs();
  } else if (path === 'sandbox') {
    initMainGraph();
  } else if (path === 'aplicacoes') {
    // No specific JS init needed yet, but keeping structure
  }
}

// Global Graph Initialization (Integrative Lab)
function initMainGraph() {
  const cyElement = document.getElementById('cy-sandbox');
  if (!cyElement || !cytoscape) return;

  const cy = cytoscape({
    container: cyElement,
    elements: [
      { data: { id: 'a' } }, { data: { id: 'b' } }, { data: { id: 'c' } },
      { data: { source: 'a', target: 'b' } }, { data: { source: 'b', target: 'c' } }
    ],
    style: [
      { selector: 'node', style: { 'background-color': '#fbbf24', 'label': 'data(id)', 'text-valign': 'center', 'color': '#111827', 'font-family': 'Outfit', 'font-weight': 'bold', 'width': 40, 'height': 40, 'border-width': 2, 'border-color': '#ef4444' } },
      { selector: 'edge', style: { 'width': 3, 'line-color': '#94a3b8', 'target-arrow-shape': 'triangle', 'curve-style': 'bezier' } },
      { selector: ':selected', style: { 'overlay-color': '#000', 'overlay-opacity': 0.1, 'border-color': '#3b82f6', 'border-width': 4 } }
    ],
    layout: { name: 'grid' }
  });

  window.cy_sandbox = cy; // Expose for debugging or external scripts

  let activeTool = 'select';
  let edgeSource = null;

  const updateStats = () => {
    document.getElementById('sb-stats').innerText = `Vértices: ${cy.nodes().length} | Arestas: ${cy.edges().length}`;
  };

  updateStats();

  // Tool Selection
  const tools = ['tool-select', 'tool-node', 'tool-edge', 'tool-delete'];
  tools.forEach(toolId => {
    const btn = document.getElementById(toolId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      tools.forEach(t => {
        const b = document.getElementById(t);
        if (b) b.classList.remove('active');
      });
      btn.classList.add('active');
      activeTool = toolId.replace('tool-', '');
      edgeSource = null;
      document.getElementById('sb-status').innerHTML = `<i data-lucide="edit-3" style="width:14px; margin-right:4px;"></i> Modo: ${activeTool.toUpperCase()}`;
      if (window.lucide) window.lucide.createIcons();
    });
  });

  // Canvas Interactions
  cy.on('tap', (evt) => {
    if (evt.target === cy) {
      if (activeTool === 'node') {
        const id = String.fromCharCode(97 + cy.nodes().length);
        cy.add({ group: 'nodes', data: { id: id }, position: evt.position });
        updateStats();
      }
    } else {
      const ele = evt.target;
      if (activeTool === 'delete') {
        cy.remove(ele);
        updateStats();
      } else if (activeTool === 'edge' && ele.isNode()) {
        if (!edgeSource) {
          edgeSource = ele;
          ele.style('border-color', '#3b82f6');
        } else {
          cy.add({ group: 'edges', data: { source: edgeSource.id(), target: ele.id() } });
          edgeSource.style('border-color', '#ef4444');
          edgeSource = null;
          updateStats();
        }
      }
    }
  });

  // Sidebar Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.sidebar-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });

  // Code Examples Data
  const examples = {
    bfs: `// Busca em Largura (BFS)
async function runBFS() {
  // Limpa estados anteriores
  cy.elements().removeClass('highlighted').stop();
  cy.elements().style({'background-color': '#fbbf24', 'line-color': '#94a3b8', 'width': 3});

  const nodes = cy.nodes();
  if (nodes.length === 0) return alert("Adicione alguns nós primeiro!");
  
  const startNode = nodes[0];
  const bfs = cy.elements().bfs({
    root: startNode,
    visit: function(v, e, u, i, depth) {
      setTimeout(() => {
        v.animate({ 
          style: { 'background-color': '#10b981', 'border-color': '#059669' }, 
          duration: 300 
        });
        if(e) e.animate({ 
          style: { 'line-color': '#10b981', 'width': 6 }, 
          duration: 300 
        });
      }, i * 400); // Cascata visual
    },
    directed: false
  });
}
runBFS();`,
    dfs: `// Busca em Profundidade (DFS)
async function runDFS() {
  cy.elements().style({'background-color': '#fbbf24', 'line-color': '#94a3b8', 'width': 3});
  
  const nodes = cy.nodes();
  if (nodes.length === 0) return alert("Adicione alguns nós primeiro!");

  const startNode = nodes[0];
  cy.elements().dfs({
    root: startNode,
    visit: function(v, e, u, i, depth) {
      setTimeout(() => {
        v.animate({ 
          style: { 'background-color': '#ef4444', 'border-color': '#b91c1c' }, 
          duration: 300 
        });
        if(e) e.animate({ 
          style: { 'line-color': '#ef4444', 'width': 6 }, 
          duration: 300 
        });
      }, i * 400);
    },
    directed: false
  });
}
runDFS();`,
    dijkstra: `// Menor Caminho (Dijkstra)
async function runDijkstra() {
  cy.elements().style({'background-color': '#fbbf24', 'line-color': '#94a3b8', 'width': 3});
  
  const nodes = cy.nodes();
  if (nodes.length < 2) return alert("Precisa de pelo menos 2 nós!");

  // Pega o primeiro e o último nó como exemplo
  const start = nodes[0];
  const end = nodes[nodes.length - 1];

  const ds = cy.elements().dijkstra(start, () => 1);
  const path = ds.pathTo(end);

  path.animate({
    style: { 'line-color': '#3b82f6', 'background-color': '#3b82f6', 'width': 8 },
    duration: 1000
  });
}
runDijkstra();`,
    colors: `// Coloração de Vértices
const colors = ['#ef4444', '#3b82f6', '#10b981', '#fbbf24', '#8b5cf6', '#ec4899'];
cy.nodes().forEach((node, i) => {
  node.animate({
    style: { 'background-color': colors[i % colors.length] },
    duration: 500
  });
});`,
    'python-snip': `/*
Exemplo conceitual em Python (NetworkX):

import networkx as nx

G = nx.Graph()
G.add_edge('A', 'B', weight=4)
G.add_edge('B', 'C', weight=2)

# Dijkstra
path = nx.shortest_path(G, 'A', 'C', weight='weight')
print(f"Melhor caminho: {path}")
*/
console.log("Snippet Python carregado para referência!");`
  };

  // Example Selection
  document.querySelectorAll('.example-item').forEach(item => {
    item.addEventListener('click', () => {
      const type = item.dataset.example;
      if (examples[type]) {
        document.getElementById('js-editor').value = examples[type];
        document.querySelector('[data-tab="editor"]').click();
        // Visual feedback
        item.style.borderColor = '#fbbf24';
        setTimeout(() => item.style.borderColor = '#475569', 500);
      }
    });
  });

  // Run Code
  const runBtn = document.getElementById('run-code');
  if (runBtn) {
    runBtn.addEventListener('click', () => {
      const code = document.getElementById('js-editor').value;
      try {
        // Wrap in an async context too for better control
        const run = new Function('cy', code);
        run(cy);
        document.getElementById('sb-status').innerHTML = `<i data-lucide="check-circle" style="width:14px; margin-right:4px; color:#10b981;"></i> Executado com sucesso`;
      } catch (err) {
        console.error(err);
        document.getElementById('sb-status').innerHTML = `<i data-lucide="alert-triangle" style="width:14px; margin-right:4px; color:#ef4444;"></i> Erro: ${err.message}`;
      }
      if (window.lucide) window.lucide.createIcons();
    });
  }

  // Toolbox buttons
  const randBtn = document.getElementById('sb-randomize');
  if (randBtn) randBtn.addEventListener('click', () => {
    cy.layout({ name: 'random', animate: true }).run();
  });

  const clearBtn = document.getElementById('sb-clear');
  if (clearBtn) clearBtn.addEventListener('click', () => {
    cy.elements().remove();
    updateStats();
  });
}

// Lesson Mini-Graphs
function initLessonGraphs() {
  const commonStyle = [
    { selector: 'node', style: { 'background-color': '#ffffff', 'border-width': 2, 'border-color': '#fbbf24', 'width': 35, 'height': 35, 'label': 'data(id)', 'font-family': 'Outfit', 'text-valign': 'center' } },
    {
      selector: 'edge',
      style: {
        'width': 2,
        'line-color': '#e2e8f0',
        'curve-style': 'bezier',
        'label': 'data(weight)',
        'font-size': '10px',
        'color': '#64748b',
        'text-margin-y': -10
      }
    }
  ];

  if (document.getElementById('cy-lesson-1')) {
    cytoscape({
      container: document.getElementById('cy-lesson-1'),
      elements: [{ data: { id: 'A' } }, { data: { id: 'B' } }, { data: { id: 'C' } }, { data: { source: 'A', target: 'B' } }, { data: { source: 'B', target: 'C' } }],
      style: commonStyle,
      layout: { name: 'grid', rows: 1 },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-lesson-2')) {
    cytoscape({
      container: document.getElementById('cy-lesson-2'),
      elements: [{ data: { id: '1' } }, { data: { id: '2' } }, { data: { source: '1', target: '2' } }],
      style: [...commonStyle, { selector: 'edge', style: { 'target-arrow-shape': 'triangle', 'target-arrow-color': '#ef4444', 'line-color': '#ef4444' } }],
      layout: { name: 'grid', rows: 1 },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-lesson-3')) {
    cytoscape({
      container: document.getElementById('cy-lesson-3'),
      elements: [{ data: { id: 'P' } }, { data: { id: 'Q' } }, { data: { id: 'R' } }, { data: { source: 'P', target: 'Q' } }, { data: { source: 'P', target: 'R' } }],
      style: [...commonStyle, { selector: 'node[id="P"]', style: { 'background-color': '#fbbf24' } }],
      layout: { name: 'concentric' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-lesson-4')) {
    cytoscape({
      container: document.getElementById('cy-lesson-4'),
      elements: [
        { data: { id: 'H' } }, { data: { id: 'a' } }, { data: { id: 'b' } }, { data: { id: 'c' } }, { data: { id: 'd' } },
        { data: { source: 'H', target: 'a' } }, { data: { source: 'H', target: 'b' } }, { data: { source: 'H', target: 'c' } }, { data: { source: 'H', target: 'd' } }
      ],
      style: [...commonStyle, { selector: 'node[id="H"]', style: { 'width': 45, 'height': 45, 'border-color': '#ef4444' } }],
      layout: { name: 'concentric' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-lesson-5')) {
    cytoscape({
      container: document.getElementById('cy-lesson-5'),
      elements: [
        { data: { id: 'x' } }, { data: { id: 'y' } }, { data: { id: 'z' } },
        { data: { source: 'x', target: 'y' } }, { data: { source: 'y', target: 'z' } }, { data: { source: 'z', target: 'x' } }
      ],
      style: [...commonStyle, { selector: 'edge', style: { 'line-color': '#fbbf24', 'width': 3 } }],
      layout: { name: 'circle' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-lesson-6')) {
    cytoscape({
      container: document.getElementById('cy-lesson-6'),
      elements: [
        { data: { id: 'S' } }, { data: { id: 'T' } },
        { data: { source: 'S', target: 'T', weight: 45 } }
      ],
      style: [...commonStyle, { selector: 'edge', style: { 'width': 4, 'line-color': '#10b981' } }],
      layout: { name: 'grid', rows: 1 },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-lesson-7')) {
    cytoscape({
      container: document.getElementById('cy-lesson-7'),
      elements: [
        { data: { id: '1' } }, { data: { id: '2' } }, { data: { source: '1', target: '2' } },
        { data: { id: 'X' } }, { data: { id: 'Y' } }, { data: { source: 'X', target: 'Y' } }
      ],
      style: commonStyle,
      layout: { name: 'grid', columns: 2 },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-lesson-8')) {
    cytoscape({
      container: document.getElementById('cy-lesson-8'),
      elements: [
        { data: { id: 'A' } }, { data: { id: 'B' } },
        { data: { id: 'e1', source: 'A', target: 'A' } },
        { data: { id: 'e2', source: 'A', target: 'B' } },
        { data: { id: 'e3', source: 'A', target: 'B' } }
      ],
      style: [...commonStyle, { selector: 'edge', style: { 'curve-style': 'bezier', 'control-point-step-size': 40 } }],
      layout: { name: 'grid', columns: 2 },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-lesson-9')) {
    cytoscape({
      container: document.getElementById('cy-lesson-9'),
      elements: [
        { data: { id: 'root' } }, { data: { id: 'c1' } }, { data: { id: 'c2' } }, { data: { id: 'g1' } },
        { data: { source: 'root', target: 'c1' } }, { data: { source: 'root', target: 'c2' } }, { data: { source: 'c1', target: 'g1' } }
      ],
      style: commonStyle,
      layout: { name: 'breadthfirst', directed: true },
      userZoomingEnabled: false
    });
  }
}

// Intermediate Graphs
function initInterGraphs() {
  const commonStyle = [
    { selector: 'node', style: { 'background-color': '#ffffff', 'border-width': 2, 'border-color': '#fbbf24', 'width': 35, 'height': 35, 'label': 'data(id)', 'font-family': 'Outfit', 'text-valign': 'center' } },
    { selector: 'edge', style: { 'width': 2, 'line-color': '#e2e8f0', 'curve-style': 'bezier', 'label': 'data(weight)', 'font-size': '10px', 'color': '#64748b' } }
  ];

  if (document.getElementById('cy-inter-1')) {
    cytoscape({
      container: document.getElementById('cy-inter-1'),
      elements: [
        { data: { id: '1' } }, { data: { id: '2' } }, { data: { id: '3' } }, { data: { id: '4' } },
        { data: { source: '1', target: '2' } }, { data: { source: '2', target: '3' } }, { data: { source: '3', target: '4' } }, { data: { source: '4', target: '1' } }
      ],
      style: commonStyle,
      layout: { name: 'grid' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-inter-2')) {
    cytoscape({
      container: document.getElementById('cy-inter-2'),
      elements: [
        { data: { id: 'R' } }, { data: { id: 'l1' } }, { data: { id: 'l2' } }, { data: { id: 'n1' } }, { data: { id: 'n2' } },
        { data: { source: 'R', target: 'l1' } }, { data: { source: 'R', target: 'l2' } },
        { data: { source: 'l1', target: 'n1' } }, { data: { source: 'l2', target: 'n2' } }
      ],
      style: [...commonStyle, { selector: 'node', style: { 'background-color': '#fef3c7' } }],
      layout: { name: 'breadthfirst' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-inter-3')) {
    cytoscape({
      container: document.getElementById('cy-inter-3'),
      elements: [
        { data: { id: 'A' } }, { data: { id: 'B' } }, { data: { id: 'C' } }, { data: { id: 'D' } },
        { data: { source: 'A', target: 'B' } }, { data: { source: 'B', target: 'C' } }, { data: { source: 'C', target: 'D' } }
      ],
      style: [...commonStyle, { selector: 'edge', style: { 'line-color': '#ef4444' } }],
      layout: { name: 'grid', columns: 1 },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-inter-4')) {
    cytoscape({
      container: document.getElementById('cy-inter-4'),
      elements: [
        { data: { id: 'Start' } }, { data: { id: 'Mid' } }, { data: { id: 'End' } },
        { data: { source: 'Start', target: 'Mid', weight: 5 } },
        { data: { source: 'Mid', target: 'End', weight: 10 } },
        { data: { source: 'Start', target: 'End', weight: 20 } }
      ],
      style: [
        ...commonStyle,
        { selector: 'edge[weight=5], edge[weight=10]', style: { 'line-color': '#10b981', 'width': 4 } }
      ],
      layout: { name: 'grid' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-inter-5')) {
    cytoscape({
      container: document.getElementById('cy-inter-5'),
      elements: [
        { data: { id: 'a' } }, { data: { id: 'b' } }, { data: { id: 'c' } }, { data: { id: 'd' } },
        { data: { source: 'a', target: 'b' } }, { data: { source: 'b', target: 'c' } }, { data: { source: 'c', target: 'd' } }, { data: { source: 'd', target: 'a' } }, { data: { source: 'a', target: 'c' } }, { data: { source: 'b', target: 'd' } }
      ],
      style: commonStyle,
      layout: { name: 'circle' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-inter-6')) {
    cytoscape({
      container: document.getElementById('cy-inter-6'),
      elements: [
        { data: { id: '1' } }, { data: { id: '2' } }, { data: { id: '3' } }, { data: { id: '4' } }, { data: { id: '5' } },
        { data: { source: '1', target: '2', weight: 2 } }, { data: { source: '2', target: '3', weight: 3 } }, { data: { source: '3', target: '4', weight: 1 } }, { data: { source: '4', target: '5', weight: 4 } }
      ],
      style: [...commonStyle, { selector: 'edge', style: { 'line-color': '#8b5cf6', 'width': 3 } }],
      layout: { name: 'breadthfirst' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-inter-7')) {
    cytoscape({
      container: document.getElementById('cy-inter-7'),
      elements: [
        { data: { id: 'u1' } }, { data: { id: 'u2' } }, { data: { id: 'v1' } }, { data: { id: 'v2' } },
        { data: { source: 'u1', target: 'v1' } }, { data: { source: 'u1', target: 'v2' } }, { data: { source: 'u2', target: 'v1' } }
      ],
      style: commonStyle,
      layout: { name: 'grid', columns: 2 },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-inter-8')) {
    cytoscape({
      container: document.getElementById('cy-inter-8'),
      elements: [
        { data: { id: 'Meia' } }, { data: { id: 'Sapato' } }, { data: { id: 'Calça' } }, { data: { id: 'Cinto' } },
        { data: { source: 'Meia', target: 'Sapato' } }, { data: { source: 'Calça', target: 'Cinto' } }, { data: { source: 'Calça', target: 'Sapato' } }
      ],
      style: [...commonStyle, { selector: 'edge', style: { 'target-arrow-shape': 'triangle', 'target-arrow-color': '#94a3b8' } }],
      layout: { name: 'breadthfirst' },
      userZoomingEnabled: false
    });
  }
}

function initAdvGraphs() {
  const commonStyle = [
    { selector: 'node', style: { 'background-color': '#ffffff', 'border-width': 2, 'border-color': '#ef4444', 'width': 35, 'height': 35, 'label': 'data(id)', 'font-family': 'Outfit', 'text-valign': 'center' } },
    { selector: 'edge', style: { 'width': 2, 'line-color': '#e2e8f0', 'curve-style': 'bezier', 'label': 'data(label)', 'font-size': '10px' } }
  ];

  if (document.getElementById('cy-adv-1')) {
    cytoscape({
      container: document.getElementById('cy-adv-1'),
      elements: [
        { data: { id: 'S' } }, { data: { id: 'A' } }, { data: { id: 'B' } }, { data: { id: 'T' } },
        { data: { source: 'S', target: 'A', label: '10/10' } }, { data: { source: 'S', target: 'B', label: '5/10' } },
        { data: { source: 'A', target: 'T', label: '10/10' } }, { data: { source: 'B', target: 'T', label: '5/10' } }
      ],
      style: [...commonStyle, { selector: 'edge', style: { 'target-arrow-shape': 'triangle' } }],
      layout: { name: 'grid' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-adv-2')) {
    cytoscape({
      container: document.getElementById('cy-adv-2'),
      elements: [
        { data: { id: '1' } }, { data: { id: '2' } }, { data: { id: '3' } }, { data: { id: '4' } }, { data: { id: '5' } },
        { data: { source: '1', target: '2' } }, { data: { source: '2', target: '3' } }, { data: { source: '3', target: '4' } }, { data: { source: '4', target: '5' } }, { data: { source: '5', target: '1' } },
        { data: { source: '1', target: '3' } }, { data: { source: '2', target: '4' } }
      ],
      style: commonStyle,
      layout: { name: 'concentric' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-adv-3')) {
    cytoscape({
      container: document.getElementById('cy-adv-3'),
      elements: [
        { data: { id: 'A' } }, { data: { id: 'B' } }, { data: { id: 'C' } }, { data: { id: 'D' } },
        { data: { source: 'A', target: 'B' } }, { data: { source: 'B', target: 'C' } }, { data: { source: 'C', target: 'D' } }, { data: { source: 'D', target: 'A' } }, { data: { source: 'A', target: 'C' } }
      ],
      style: [
        ...commonStyle,
        { selector: 'node[id="A"]', style: { 'background-color': '#ef4444' } },
        { selector: 'node[id="B"]', style: { 'background-color': '#3b82f6' } },
        { selector: 'node[id="C"]', style: { 'background-color': '#10b981' } },
        { selector: 'node[id="D"]', style: { 'background-color': '#3b82f6' } }
      ],
      layout: { name: 'circle' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-adv-4')) {
    cytoscape({
      container: document.getElementById('cy-adv-4'),
      elements: [
        { data: { id: '1' } }, { data: { id: '2' } }, { data: { id: '3' } },
        { data: { source: '1', target: '2' } }, { data: { source: '2', target: '3' } }, { data: { source: '3', target: '1' } },
        { data: { id: '4' } }, { data: { id: '5' } }, { data: { source: '4', target: '5' } }, { data: { source: '5', target: '4' } }
      ],
      style: [...commonStyle, { selector: 'edge', style: { 'target-arrow-shape': 'triangle' } }],
      layout: { name: 'grid', columns: 2 },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-adv-5')) {
    cytoscape({
      container: document.getElementById('cy-adv-5'),
      elements: [
        { data: { id: '1' } }, { data: { id: '2' } }, { data: { id: '3' } }, { data: { id: '4' } }, { data: { id: '5' } },
        { data: { source: '1', target: '2' } }, { data: { source: '2', target: '3' } }, { data: { source: '3', target: '4' } }, { data: { source: '4', target: '5' } }, { data: { source: '5', target: '1' } }
      ],
      style: [...commonStyle, { selector: 'edge', style: { 'line-color': '#ef4444', 'width': 4 } }],
      layout: { name: 'circle' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-adv-6')) {
    cytoscape({
      container: document.getElementById('cy-adv-6'),
      elements: [
        { data: { id: 'A', rank: 40 } }, { data: { id: 'B', rank: 20 } }, { data: { id: 'C', rank: 20 } }, { data: { id: 'D', rank: 10 } },
        { data: { source: 'B', target: 'A' } }, { data: { source: 'C', target: 'A' } }, { data: { source: 'D', target: 'A' } }, { data: { source: 'A', target: 'B' } }
      ],
      style: [
        ...commonStyle,
        { selector: 'node', style: { 'width': 'data(rank)', 'height': 'data(rank)', 'background-color': '#fee2e2' } },
        { selector: 'edge', style: { 'target-arrow-shape': 'triangle' } }
      ],
      layout: { name: 'concentric' },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-adv-7')) {
    cytoscape({
      container: document.getElementById('cy-adv-7'),
      elements: [
        { data: { id: 'a1' } }, { data: { id: 'a2' } }, { data: { id: 'a3' } },
        { data: { id: 'b1' } }, { data: { id: 'b2' } }, { data: { id: 'b3' } },
        { data: { source: 'a1', target: 'a2' } }, { data: { source: 'a2', target: 'a3' } },
        { data: { source: 'b1', target: 'b2' } }, { data: { source: 'b2', target: 'b3' } }
      ],
      style: commonStyle,
      layout: { name: 'grid', columns: 3 },
      userZoomingEnabled: false
    });
  }

  if (document.getElementById('cy-adv-8')) {
    const nodes = Array.from({ length: 8 }, (_, i) => ({ data: { id: `n${i}` } }));
    const edges = [];
    for (let i = 0; i < 8; i++) {
      for (let j = i + 1; j < 8; j++) {
        if (Math.random() > 0.7) edges.push({ data: { source: `n${i}`, target: `n${j}` } });
      }
    }
    cytoscape({
      container: document.getElementById('cy-adv-8'),
      elements: [...nodes, ...edges],
      style: commonStyle,
      layout: { name: 'random' },
      userZoomingEnabled: false
    });
  }
}


// Animations Wrapper
function initAnimations() {
  if (gsap && ScrollTrigger) {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach(el => {
      gsap.fromTo(el,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    // Cards hover
    document.querySelectorAll('.level-card').forEach(card => {
      card.addEventListener('mouseenter', () => gsap.to(card, { y: -10, duration: 0.3 }));
      card.addEventListener('mouseleave', () => gsap.to(card, { y: 0, duration: 0.3 }));
    });

    ScrollTrigger.refresh();
  } else {
    // Fallback if GSAP is missing
    document.querySelectorAll('.reveal').forEach(el => el.style.opacity = '1');
  }
}

// Listen for hash changes
window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);
