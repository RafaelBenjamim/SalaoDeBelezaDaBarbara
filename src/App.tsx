import React, { useState, useEffect, useRef } from "react";

// ============================================================================
// DADOS CENTRALIZADOS DO SALÃO (edite aqui para atualizar todo o site)
// ============================================================================
const SITE = {
  nome: "Espaço Bárbara Coutinho",
  frase: "Cabelo, unhas, cílios e maquiagem em um só lugar, no Tibery.",
  cidade: "Tibery, Uberlândia",
  whatsapp: "5534991519249",
  instagram: "babicouti",
  endereco: "R. Nicarágua, 463, Tibery, Uberlândia - MG",
  mapaUrl:
    "https://www.google.com/maps/search/?api=1&query=Salao+Barbara+Coutinho+Tibery+Uberlandia",
  horarios: [
    ["Terça", "a partir das 7h"],
    ["Demais dias", "a confirmar via WhatsApp"],
  ],
  cores: {
    escuro: "#3A1F26",
    claro: "#FBF0EC",
    destaque: "#D98E86",
  },
  servicos: [
    {
      nome: "Escova e finalização",
      tempo: "45 min",
      preco: "Sob consulta",
      detalhe: "Modelagem com movimento, brilho e proteção térmica.",
    },
    {
      nome: "Química e coloração",
      tempo: "2h+",
      preco: "Sob avaliação",
      detalhe: "Mechas, retoque de raiz e tonalização personalizada.",
    },
    {
      nome: "Unhas e alongamento",
      tempo: "1h30",
      preco: "Sob consulta",
      detalhe: "Cutilagem cuidadosa, esmaltação em gel e fibra.",
    },
    {
      nome: "Cílios",
      tempo: "1h30",
      preco: "Sob consulta",
      detalhe: "Extensão fio a fio ou volume leve para realçar o olhar.",
    },
    {
      nome: "Maquiagem",
      tempo: "1h",
      preco: "Sob consulta",
      detalhe: "Produção social ou eventos com pele iluminada e duradoura.",
    },
  ],
  // Substitua os blocos abaixo por URLs reais quando tiver as fotos autorizadas
  fotos: [
    { id: 1, legenda: "Finalização iluminada", proporcao: "alta", tom: "#E8B7B0" },
    { id: 2, legenda: "Unhas em gel", proporcao: "larga", tom: "#D98E86" },
    { id: 3, legenda: "Make para evento", proporcao: "quadrada", tom: "#C4746B" },
    { id: 4, legenda: "Nosso cantinho no Tibery", proporcao: "quadrada", tom: "#E2A69E" },
    { id: 5, legenda: "Cílios naturais", proporcao: "alta", tom: "#B8665E" },
    { id: 6, legenda: "Cuidado nos detalhes", proporcao: "larga", tom: "#DFA098" },
  ],
};

const OPCOES_DIA = ["Hoje", "Amanhã", "Esta semana"];
const OPCOES_PERIODO = ["Manhã", "Tarde", "Noite"];

export default function App() {
  const [servicoSelecionado, setServicoSelecionado] = useState(
    SITE.servicos[0].nome
  );
  const [diaSelecionado, setDiaSelecionado] = useState(OPCOES_DIA[0]);
  const [periodoSelecionado, setPeriodoSelecionado] = useState(
    OPCOES_PERIODO[0]
  );

  // Controla se o bloco de agendamento está visível na tela (para esconder o flutuante)
  const [agendamentoVisivel, setAgendamentoVisivel] = useState(false);

  const agendamentoRef = useRef(null);

  // Aplica as variáveis de cor do objeto SITE diretamente no :root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--cor-escuro", SITE.cores.escuro);
    root.style.setProperty("--cor-claro", SITE.cores.claro);
    root.style.setProperty("--cor-destaque", SITE.cores.destaque);
  }, []);

  // Animação de aparição suave ao rolar a página
  useEffect(() => {
    const elementos = document.querySelectorAll(".revelar");
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  // Monitora a visibilidade do bloco de agendamento para ocultar o botão flutuante
  useEffect(() => {
    const alvo = agendamentoRef.current;
    if (!alvo) return;

    const observadorAgendamento = new IntersectionObserver(
      ([entrada]) => {
        setAgendamentoVisivel(entrada.isIntersecting);
      },
      { threshold: 0.2 }
    );

    observadorAgendamento.observe(alvo);
    return () => observadorAgendamento.disconnect();
  }, []);

  // Monta a URL do WhatsApp com mensagem codificada
  const gerarLinkWhatsApp = () => {
    const periodoMinusculo = periodoSelecionado.toLowerCase();
    const mensagem = `Oi! Vim pelo site e quero agendar: ${servicoSelecionado}, ${diaSelecionado}, pela ${periodoMinusculo}.`;
    return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensagem)}`;
  };

  // Rola suavemente até o bloco de agendamento
  const rolarParaAgendamento = () => {
    if (agendamentoRef.current) {
      agendamentoRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  // Seleciona o serviço na lista e rola até o agendamento
  const handleEscolherServico = (nomeServico) => {
    setServicoSelecionado(nomeServico);
    rolarParaAgendamento();
  };

  return (
    <div className="pagina">
      {/* Elemento decorativo orgânico no fundo do topo */}
      <div className="forma-organica-topo" aria-hidden="true">
        <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M446.5 112.2C502.3 158.9 544.1 226.4 538.8 294.1C533.5 361.8 481.1 429.7 416.2 473.5C351.3 517.3 273.9 537 202.4 514.2C130.9 491.4 65.3 426.1 47.9 351.8C30.5 277.5 61.3 194.2 117.8 145.6C174.3 97 256.5 83.1 327.6 84.7C398.7 86.3 390.7 65.5 446.5 112.2Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Cabeçalho minimalista */}
      <header className="cabecalho container">
        <a href="#topo" className="marca">
          {SITE.nome}
        </a>
        <nav aria-label="Navegação principal" className="nav-links">
          <a href="#servicos">Serviços</a>
          <a href="#galeria">Espaço</a>
          <a href="#endereco">Onde fica</a>
        </nav>
      </header>

      <main id="topo">
        {/* 1. ABERTURA (HERO ENXUTO NO MOBILE + AGENDAMENTO AO LADO NO DESKTOP) */}
        <section className="abertura container">
          <div className="hero-texto">
            <span className="etiqueta-bairro">{SITE.cidade}</span>
            <h1 className="titulo-hero">
              Sua pausa de cuidado, <em>sem pressa</em> e com hora marcada.
            </h1>
            <p className="subtitulo-hero">{SITE.frase}</p>

            {/* Botão principal exibido apenas no mobile/tablet */}
            <button
              type="button"
              className="botao-ir-agendar"
              onClick={rolarParaAgendamento}
            >
              <span>Agendar em 3 toques</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </button>
          </div>

          {/* Bloco de agendamento (logo abaixo do hero no mobile; na coluna direita no desktop) */}
          <aside
            id="agendamento"
            ref={agendamentoRef}
            className="painel-agendamento"
            aria-label="Agendamento rápido pelo WhatsApp"
          >
            <div className="painel-cabecalho">
              <span className="painel-passo">Agende em 3 toques</span>
              <span className="painel-selecao-atual" aria-live="polite">
                {servicoSelecionado}
              </span>
            </div>

            {/* 1. Escolha de Serviço via Select Nativo Estilizado */}
            <div className="grupo-escolha">
              <label className="label-escolha" htmlFor="select-servico">
                1. O que vamos fazer?
              </label>
              <div className="campo-select-wrapper">
                <select
                  id="select-servico"
                  className="campo-select"
                  value={servicoSelecionado}
                  onChange={(e) => setServicoSelecionado(e.target.value)}
                >
                  {SITE.servicos.map((item) => (
                    <option key={item.nome} value={item.nome}>
                      {item.nome}
                    </option>
                  ))}
                </select>
                <svg
                  className="icone-select"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </div>
            </div>

            {/* 2. Escolha de Dia */}
            <div className="grupo-escolha">
              <span className="label-escolha" id="label-dia">
                2. Quando fica bom?
              </span>
              <div
                className="linha-chips"
                role="group"
                aria-labelledby="label-dia"
              >
                {OPCOES_DIA.map((dia) => {
                  const ativo = diaSelecionado === dia;
                  return (
                    <button
                      key={dia}
                      type="button"
                      className={`chip ${ativo ? "ativo" : ""}`}
                      aria-pressed={ativo}
                      onClick={() => setDiaSelecionado(dia)}
                    >
                      {dia}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Escolha de Período */}
            <div className="grupo-escolha">
              <span className="label-escolha" id="label-periodo">
                3. Qual período?
              </span>
              <div
                className="linha-chips"
                role="group"
                aria-labelledby="label-periodo"
              >
                {OPCOES_PERIODO.map((periodo) => {
                  const ativo = periodoSelecionado === periodo;
                  return (
                    <button
                      key={periodo}
                      type="button"
                      className={`chip ${ativo ? "ativo" : ""}`}
                      aria-pressed={ativo}
                      onClick={() => setPeriodoSelecionado(periodo)}
                    >
                      {periodo}
                    </button>
                  );
                })}
              </div>
            </div>

            <a
              href={gerarLinkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
              className="botao-agendar"
            >
              <span>Pedir horário no WhatsApp</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </aside>
        </section>

        {/* 2. SERVIÇOS E PREÇOS (LISTA INTERATIVA EDITORIAL) */}
        <section id="servicos" className="secao-servicos container revelar">
          <div className="cabecalho-secao">
            <h2 className="titulo-secao">
              O que fazemos <em>por aqui</em>
            </h2>
            <p className="apoio-secao">
              Toque em um serviço para já deixar selecionado lá em cima.
            </p>
          </div>

          <ul className="lista-servicos">
            {SITE.servicos.map((servico, index) => {
              const selecionado = servicoSelecionado === servico.nome;
              return (
                <li key={servico.nome} className="item-servico-wrapper">
                  <button
                    type="button"
                    className={`item-servico ${selecionado ? "selecionado" : ""}`}
                    onClick={() => handleEscolherServico(servico.nome)}
                    aria-pressed={selecionado}
                  >
                    <div className="servico-esquerda">
                      <span className="servico-numero">0{index + 1}</span>
                      <div>
                        <strong className="servico-nome">{servico.nome}</strong>
                        <p className="servico-detalhe">{servico.detalhe}</p>
                      </div>
                    </div>

                    <div className="servico-direita">
                      {servico.tempo && (
                        <span className="servico-tempo">{servico.tempo}</span>
                      )}
                      <span className="servico-preco">{servico.preco}</span>
                      <span className="servico-acao" aria-hidden="true">
                        {selecionado ? "Selecionado" : "Escolher"}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 3. GALERIA ASSIMÉTRICA (PLACEHOLDERS PRONTOS PARA FOTOS REAIS) */}
        <section id="galeria" className="secao-galeria container revelar">
          <div className="cabecalho-secao cabecalho-galeria">
            <h2 className="titulo-secao">
              Resultados reais e <em>clima leve</em>
            </h2>
            <p className="apoio-secao">
              Espaço reservado para os registros do dia a dia no salão.
            </p>
          </div>

          <div className="mosaico-galeria">
            {SITE.fotos.map((foto) => (
              <figure
                key={foto.id}
                className={`bloco-foto proporcao-${foto.proporcao}`}
                style={{ "--tom-placeholder": foto.tom }}
              >
                {foto.url ? (
                  <img src={foto.url} alt={foto.legenda} loading="lazy" />
                ) : (
                  <div className="placeholder-visual" aria-label={foto.legenda}>
                    <span className="placeholder-tag">Foto 0{foto.id}</span>
                  </div>
                )}
                <figcaption className="legenda-foto">{foto.legenda}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 4. ONDE ESTAMOS + HORÁRIOS + GOOGLE MAPS */}
        <section id="endereco" className="secao-local container revelar">
          <div className="grid-local">
            <div className="local-info">
              <span className="etiqueta-bairro">Tibery • Uberlândia</span>
              <h2 className="titulo-secao">
                Fácil de chegar, <em>gostoso</em> de ficar.
              </h2>
              <address className="endereco-texto">{SITE.endereco}</address>

              <a
                href={SITE.mapaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-mapa"
              >
                <span>Abrir rota no Google Maps</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </a>
            </div>

            <div className="bloco-horarios">
              <h3 className="titulo-horarios">Horários de atendimento</h3>
              <dl className="lista-horarios">
                {SITE.horarios.map(([dia, hora]) => (
                  <div key={dia} className="linha-horario">
                    <dt>{dia}</dt>
                    <dd>{hora}</dd>
                  </div>
                ))}
              </dl>
              <p className="nota-horario">
                Atendemos com horário marcado para você não ficar esperando.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 5. RODAPÉ COM INSTAGRAM */}
      <footer className="rodape container">
        <div className="rodape-conteudo">
          <div>
            <strong className="rodape-marca">{SITE.nome}</strong>
            <p className="rodape-cidade">{SITE.cidade}</p>
          </div>

          <a
            href={`https://instagram.com/${SITE.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="link-instagram"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>@{SITE.instagram}</span>
          </a>
        </div>
      </footer>

      {/* Botão flutuante de WhatsApp no celular (oculta quando o bloco de agendamento está visível) */}
      <a
        href={gerarLinkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        className={`whatsapp-flutuante ${agendamentoVisivel ? "oculto" : ""}`}
        aria-label="Agendar horário pelo WhatsApp"
        aria-hidden={agendamentoVisivel}
        tabIndex={agendamentoVisivel ? -1 : 0}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>Agendar</span>
      </a>
    </div>
  );
}