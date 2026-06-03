const COP = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
});
const INT = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
const DEC = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 1 });

const candidates = dashboardData.candidates.map(candidate => {
  const propaganda = candidate.categories["Propaganda electoral"];
  return {
    ...candidate,
    costPerVote: candidate.spend / candidate.votes,
    propagandaPerVote: propaganda / candidate.votes,
    propagandaShare: propaganda / candidate.spend * 100
  };
});

const metricConfig = {
  votes: {
    label: "Votos obtenidos",
    accessor: d => d.votes,
    formatter: value => INT.format(value),
    helper: "Resultado electoral nacional"
  },
  spend: {
    label: "Gasto total reportado",
    accessor: d => d.spend,
    formatter: value => shortCOP(value),
    helper: "Formulario financiero consolidado"
  },
  costPerVote: {
    label: "Gasto total por voto",
    accessor: d => d.costPerVote,
    formatter: value => COP.format(value),
    helper: "Gasto reportado ÷ votos"
  },
  propagandaPerVote: {
    label: "Propaganda por voto",
    accessor: d => d.propagandaPerVote,
    formatter: value => COP.format(value),
    helper: "Propaganda reportada ÷ votos"
  }
};

function shortCOP(value) {
  if (value >= 1_000_000_000) return `$${DEC.format(value / 1_000_000_000)} mil millones`;
  if (value >= 1_000_000) return `$${DEC.format(value / 1_000_000)} millones`;
  return COP.format(value);
}

function pct(value) {
  return `${DEC.format(value)} %`;
}

function sum(values) {
  return values.reduce((acc, value) => acc + value, 0);
}

function byId(id) {
  return document.getElementById(id);
}

function renderHero() {
  byId("site-title").textContent = dashboardData.metadata.title;
  byId("site-subtitle").textContent = dashboardData.metadata.subtitle;
  byId("financial-cutoff").textContent = dashboardData.metadata.financialCutoff;
  byId("vote-cutoff").textContent = dashboardData.metadata.voteCutoff;

  const totalSpend = sum(candidates.map(d => d.spend));
  const totalVotes = sum(candidates.map(d => d.votes));
  const totalPropaganda = sum(candidates.map(d => d.categories["Propaganda electoral"]));
  const mostEfficient = [...candidates].sort((a, b) => a.costPerVote - b.costPerVote)[0];

  byId("hero-metrics").innerHTML = `
    <article class="summary-card">
      <span>Gasto reportado comparado</span>
      <strong>${shortCOP(totalSpend)}</strong>
      <small>Tres candidaturas analizadas</small>
    </article>
    <article class="summary-card">
      <span>Votos comparados</span>
      <strong>${INT.format(totalVotes)}</strong>
      <small>Primera vuelta presidencial</small>
    </article>
    <article class="summary-card">
      <span>Propaganda electoral</span>
      <strong>${shortCOP(totalPropaganda)}</strong>
      <small>${pct(totalPropaganda / totalSpend * 100)} del gasto analizado</small>
    </article>
    <article class="summary-card emphasis">
      <span>Menor gasto por voto</span>
      <strong>${mostEfficient.name}</strong>
      <small>${COP.format(mostEfficient.costPerVote)} por voto</small>
    </article>`;
}

function renderCandidateCards() {
  const sorted = [...candidates].sort((a, b) => b.votes - a.votes);
  byId("candidate-cards").innerHTML = sorted.map(candidate => `
    <article class="candidate-card ${candidate.id}">
      <div class="candidate-header">
        <div>
          <p class="eyebrow">${candidate.movement}</p>
          <h3>${candidate.name}</h3>
        </div>
        <span class="vote-share">${pct(candidate.voteShare)}</span>
      </div>
      <div class="candidate-main-stat">
        <strong>${INT.format(candidate.votes)}</strong>
        <span>votos</span>
      </div>
      <dl class="candidate-grid">
        <div>
          <dt>Gasto total</dt>
          <dd>${shortCOP(candidate.spend)}</dd>
        </div>
        <div>
          <dt>Propaganda</dt>
          <dd>${shortCOP(candidate.categories["Propaganda electoral"])}</dd>
        </div>
        <div>
          <dt>Gasto por voto</dt>
          <dd>${COP.format(candidate.costPerVote)}</dd>
        </div>
        <div>
          <dt>Propaganda por voto</dt>
          <dd>${COP.format(candidate.propagandaPerVote)}</dd>
        </div>
      </dl>
      <div class="share-row">
        <span>Propaganda como proporción del gasto</span>
        <b>${pct(candidate.propagandaShare)}</b>
      </div>
      <div class="progress-track" aria-label="Propaganda como proporción del gasto">
        <span style="width:${candidate.propagandaShare}%"></span>
      </div>
    </article>
  `).join("");
}

function renderRanking(metricName = "costPerVote") {
  const metric = metricConfig[metricName];
  const sorted = [...candidates].sort((a, b) => metric.accessor(b) - metric.accessor(a));
  const max = Math.max(...sorted.map(metric.accessor));
  byId("ranking-title").textContent = metric.label;
  byId("ranking-helper").textContent = metric.helper;
  byId("ranking-bars").innerHTML = sorted.map(candidate => {
    const value = metric.accessor(candidate);
    return `
      <div class="bar-row">
        <div class="bar-label">
          <strong>${candidate.name}</strong>
          <span>${metric.formatter(value)}</span>
        </div>
        <div class="bar-track">
          <span class="bar-fill ${candidate.id}" style="width:${Math.max(2, value / max * 100)}%"></span>
        </div>
      </div>`;
  }).join("");
}

function renderBreakdown() {
  const priority = [
    "Propaganda electoral",
    "Administración",
    "Actos públicos",
    "Transporte y correo",
    "Capacitación e investigación",
    "Otros conceptos"
  ];
  const max = Math.max(...candidates.flatMap(candidate => Object.values(candidate.categories)));
  byId("breakdown").innerHTML = candidates.map(candidate => `
    <article class="breakdown-card">
      <div class="breakdown-heading">
        <h3>${candidate.name}</h3>
        <span>${shortCOP(candidate.spend)}</span>
      </div>
      ${priority.map(category => {
        const value = candidate.categories[category] || 0;
        return `
          <div class="mini-row">
            <div class="mini-label">
              <span>${category}</span>
              <b>${shortCOP(value)}</b>
            </div>
            <div class="mini-track">
              <span class="${candidate.id}" style="width:${Math.max(1, value / max * 100)}%"></span>
            </div>
          </div>`;
      }).join("")}
    </article>
  `).join("");
}

function renderNarrative() {
  const abelardo = candidates.find(d => d.id === "abelardo");
  const ivan = candidates.find(d => d.id === "ivan");
  const paloma = candidates.find(d => d.id === "paloma");
  const savingVsAbelardo = 100 * (1 - ivan.costPerVote / abelardo.costPerVote);
  const savingVsPaloma = 100 * (1 - ivan.costPerVote / paloma.costPerVote);
  const voteGap = abelardo.votes - ivan.votes;

  byId("findings").innerHTML = `
    <article class="finding">
      <span class="finding-index">01</span>
      <p><strong>Abelardo de la Espriella obtuvo la mayor votación.</strong> La diferencia frente a Iván Cepeda fue de ${INT.format(voteGap)} votos.</p>
    </article>
    <article class="finding">
      <span class="finding-index">02</span>
      <p><strong>Iván Cepeda registró el menor gasto total por voto.</strong> Su indicador fue ${pct(savingVsAbelardo)} inferior al de Abelardo de la Espriella y ${pct(savingVsPaloma)} inferior al de Paloma Valencia.</p>
    </article>
    <article class="finding">
      <span class="finding-index">03</span>
      <p><strong>La propaganda electoral concentra buena parte del gasto.</strong> En las tres candidaturas representa entre ${pct(Math.min(...candidates.map(d => d.propagandaShare)))} y ${pct(Math.max(...candidates.map(d => d.propagandaShare)))} del gasto reportado.</p>
    </article>
    <article class="finding caution">
      <span class="finding-index">04</span>
      <p><strong>La eficiencia electoral no equivale a causalidad.</strong> El tablero compara recursos reportados y votos, pero no permite afirmar que una inversión determinada produzca automáticamente un resultado electoral.</p>
    </article>`;
}

function renderTable() {
  const sorted = [...candidates].sort((a, b) => b.votes - a.votes);
  byId("comparison-body").innerHTML = sorted.map(candidate => `
    <tr>
      <th scope="row">${candidate.name}</th>
      <td>${INT.format(candidate.votes)}</td>
      <td>${pct(candidate.voteShare)}</td>
      <td>${COP.format(candidate.spend)}</td>
      <td>${COP.format(candidate.categories["Propaganda electoral"])}</td>
      <td>${COP.format(candidate.costPerVote)}</td>
      <td>${COP.format(candidate.propagandaPerVote)}</td>
    </tr>
  `).join("");
}

function renderSources() {
  byId("method-note").textContent = dashboardData.metadata.note;
  byId("sources-list").innerHTML = dashboardData.sources.map(source => `
    <li>
      ${source.href ? `<a href="${source.href}" target="_blank" rel="noopener">${source.label}</a>` : `<strong>${source.label}</strong>`}
      <span>${source.detail}</span>
    </li>
  `).join("");
}

function bindControls() {
  document.querySelectorAll("[data-metric]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-metric]").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      renderRanking(button.dataset.metric);
    });
  });
}

function init() {
  renderHero();
  renderCandidateCards();
  renderRanking();
  renderBreakdown();
  renderNarrative();
  renderTable();
  renderSources();
  bindControls();
  byId("year").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", init);