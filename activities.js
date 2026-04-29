const ACTIVITIES = [
  {
    num: '1.1', icon: '🔥', color: '#f97316',
    title: 'Burning of Magnesium Ribbon',
    type: 'Combination Reaction · Exothermic',
    typeBadge: 'combination',
    equation: '2Mg(s) + O₂(g) → 2MgO(s)',
    image: 'img_activity_1.png',
    youtubeQuery: 'NCERT Class 10 Activity 1.1 Burning Magnesium Ribbon experiment',
    materials: ['Magnesium ribbon (5–6 cm)', 'Sandpaper', 'Pair of tongs', 'Burner / spirit lamp', 'Collecting vessel (watch glass)'],
    procedure: [
      'Clean a magnesium ribbon using sandpaper to remove the oxide layer.',
      'Hold the ribbon with a pair of tongs.',
      'Bring the ribbon near the flame of a burner.',
      'Observe the burning and collect the white ash on a watch glass.',
      'Note the colour of the flame and the product formed.'
    ],
    observations: [
      'The magnesium ribbon burns with a dazzling white flame.',
      'A white powdery substance (magnesium oxide, MgO) is formed.',
      'White smoke is seen during burning.',
      'The mass of the product is greater than the magnesium ribbon.'
    ],
    inference: 'Magnesium reacts with oxygen present in air to form magnesium oxide. This is a combination reaction where two substances combine to form a single product. It is also an exothermic reaction as heat and light are released.',
    note: '⚠️ Do NOT look directly at the burning magnesium — it can damage your eyes.'
  },
  {
    num: '1.2', icon: '🟤', color: '#84cc16',
    title: 'Heating of Ferrous Sulphate Crystals',
    type: 'Thermal Decomposition Reaction',
    typeBadge: 'decomposition',
    equation: '2FeSO₄(s) →(Δ) Fe₂O₃(s) + SO₂(g) + SO₃(g)',
    image: 'img_activity_2.png',
    youtubeQuery: 'NCERT Class 10 heating ferrous sulphate crystals experiment decomposition',
    materials: ['Ferrous sulphate crystals (FeSO₄)', 'Hard-glass test tube', 'Test tube holder', 'Burner', 'Delivery tube'],
    procedure: [
      'Take about 2 g of ferrous sulphate crystals in a hard-glass test tube.',
      'Note the colour and smell of the crystals.',
      'Heat the test tube gently, then strongly over a burner.',
      'Observe the change in colour of the crystals.',
      'Smell the gas produced carefully (from a distance).'
    ],
    observations: [
      'Initial colour: Light green (FeSO₄·7H₂O).',
      'On heating: Colour changes to reddish-brown (Fe₂O₃).',
      'Odour of burning sulphur (SO₂ and SO₃ gases released).',
      'A single compound breaks into three products.'
    ],
    inference: 'Ferrous sulphate decomposes on heating into ferric oxide (Fe₂O₃), sulphur dioxide (SO₂), and sulphur trioxide (SO₃). This is a thermal decomposition reaction — a single substance breaks down on heating. The change in colour is a sign of chemical reaction.',
    note: '⚠️ Perform in a fume cupboard — SO₂ gas is toxic and pungent.'
  },
  {
    num: '1.3', icon: '🟡', color: '#eab308',
    title: 'Heating of Lead Nitrate',
    type: 'Thermal Decomposition · Brown Fumes',
    typeBadge: 'decomposition',
    equation: '2Pb(NO₃)₂(s) →(Δ) 2PbO(s) + 4NO₂(g) + O₂(g)',
    image: 'img_activity_3.png',
    youtubeQuery: 'NCERT Class 10 lead nitrate heating experiment brown fumes NO2',
    materials: ['Lead nitrate powder Pb(NO₃)₂', 'Hard-glass test tube', 'Test tube holder', 'Burner'],
    procedure: [
      'Take a small amount of lead nitrate powder in a test tube.',
      'Hold the test tube with a holder and heat it strongly over the burner.',
      'Observe the colour of the fumes produced.',
      'Note the change in the substance in the test tube.',
      'Test for oxygen by bringing a glowing splint near the mouth of the tube.'
    ],
    observations: [
      'Brown/reddish-brown fumes of nitrogen dioxide (NO₂) are evolved.',
      'A yellow residue of lead monoxide (PbO) is left behind.',
      'Oxygen gas is also released — a glowing splint bursts into flame.'
    ],
    inference: 'Lead nitrate decomposes on heating to form lead monoxide, nitrogen dioxide, and oxygen. The brown fumes of NO₂ are a clear observation. This is a thermal decomposition reaction. The glowing splint test confirms oxygen production.',
    note: '⚠️ NO₂ is a toxic, corrosive gas. Perform in fume hood only.'
  },
  {
    num: '1.4', icon: '☀️', color: '#a855f7',
    title: 'Silver Chloride in Sunlight',
    type: 'Photolytic Decomposition Reaction',
    typeBadge: 'decomposition',
    equation: '2AgCl(s) →(hν) 2Ag(s) + Cl₂(g)',
    image: 'img_activity_4.png',
    youtubeQuery: 'NCERT Class 10 silver chloride sunlight photolytic decomposition experiment',
    materials: ['Silver chloride (AgCl) – white powder', 'Two petri dishes / watch glasses', 'Sunlight / torch light'],
    procedure: [
      'Take a small amount of white silver chloride in two petri dishes.',
      'Keep one dish in a dark place (covered).',
      'Place the second dish in bright sunlight or near a bright light.',
      'Observe both dishes after 15–20 minutes.',
      'Note the colour change in the dish exposed to light.'
    ],
    observations: [
      'The dish in sunlight: White AgCl turns grey/dark (due to silver metal).',
      'The dish in the dark: No colour change — remains white.',
      'Chlorine gas smell may be noticed faintly.'
    ],
    inference: 'Silver chloride decomposes in the presence of light (sunlight) to form silver metal (grey/black) and chlorine gas. This is a photolytic decomposition reaction. It is also endothermic (absorbs light energy). This principle is used in black-and-white photography.',
    note: '💡 This reaction is the basis of photography — silver halides on photographic film decompose where light falls.'
  },
  {
    num: '1.5', icon: '🔄', color: '#06b6d4',
    title: 'Iron Nail in Copper Sulphate Solution',
    type: 'Single Displacement · Redox Reaction',
    typeBadge: 'displacement',
    equation: 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s)',
    image: 'img_activity_5.png',
    youtubeQuery: 'NCERT Class 10 iron nail copper sulphate solution displacement reaction experiment',
    materials: ['Copper sulphate solution (CuSO₄) – blue', 'Iron nails (cleaned with sandpaper)', 'Beaker / test tube', 'Sandpaper'],
    procedure: [
      'Prepare a copper sulphate solution in a beaker.',
      'Clean an iron nail using sandpaper to remove any rust.',
      'Dip the iron nail into the blue copper sulphate solution.',
      'Leave it undisturbed for 20–30 minutes.',
      'Observe the colour of the nail and the solution.'
    ],
    observations: [
      'The iron nail gets a reddish-brown (copper) coating.',
      'The blue colour of the CuSO₄ solution fades (turns light green).',
      'The green colour is due to iron(II) sulphate (FeSO₄) formed.',
      'Copper metal is deposited on the iron nail.'
    ],
    inference: 'Iron (more reactive) displaces copper (less reactive) from copper sulphate solution. This is a single displacement reaction. Iron is oxidised (Fe → Fe²⁺) and Cu²⁺ is reduced (Cu²⁺ → Cu) — so it is also a redox reaction. Reactivity: Fe > Cu.',
    note: '💡 The reactivity series explains why iron can displace copper but copper cannot displace iron.'
  },
  {
    num: '1.6', icon: '⬜', color: '#ec4899',
    title: 'Barium Chloride + Sodium Sulphate',
    type: 'Double Displacement · Precipitation',
    typeBadge: 'double',
    equation: 'BaCl₂(aq) + Na₂SO₄(aq) → BaSO₄(s)↓ + 2NaCl(aq)',
    image: 'img_activity_6.png',
    youtubeQuery: 'NCERT Class 10 barium chloride sodium sulphate precipitation white precipitate experiment',
    materials: ['Barium chloride solution (BaCl₂)', 'Sodium sulphate solution (Na₂SO₄)', 'Test tube / beaker', 'Dropper'],
    procedure: [
      'Take about 3 mL of sodium sulphate solution in a test tube.',
      'Add 3 mL of barium chloride solution to it.',
      'Observe the change in the solution.',
      'Note whether a precipitate is formed.',
      'Filter the precipitate and note its colour.'
    ],
    observations: [
      'A white precipitate forms immediately on mixing.',
      'The precipitate is insoluble in water — it is barium sulphate (BaSO₄).',
      'The solution becomes turbid/cloudy.'
    ],
    inference: 'Barium chloride and sodium sulphate react to form barium sulphate (white, insoluble precipitate) and sodium chloride (NaCl). This is a double displacement reaction where ions of the two compounds exchange. Formation of precipitate is a sign of chemical reaction.',
    note: '💡 The precipitate BaSO₄ is used in medical X-ray imaging (barium meal) as a contrast agent.'
  },
  {
    num: '1.7', icon: '⚡', color: '#3b82f6',
    title: 'Electrolysis of Water',
    type: 'Electrolytic Decomposition Reaction',
    typeBadge: 'decomposition',
    equation: '2H₂O(l) →(electric current) 2H₂(g) + O₂(g)',
    image: null,
    placeholder: { icon: '⚡', gradient: 'linear-gradient(135deg, #1e40af, #06b6d4)', label: 'Electrolysis Setup' },
    youtubeQuery: 'NCERT Class 10 electrolysis water experiment hydrogen oxygen gases',
    materials: ['Water (with dilute H₂SO₄ or NaOH)', 'Battery / DC power supply (6V)', 'Carbon electrodes (two)', 'Rubber stopper', 'Glass tubes / test tubes', 'Wires and clips'],
    procedure: [
      'Fill a beaker with water and add a few drops of dilute H₂SO₄ to improve conductivity.',
      'Insert two carbon electrodes (anode and cathode) connected to a 6V battery.',
      'Invert two test tubes filled with water over each electrode.',
      'Switch on the current and observe gas bubbles collecting in each tube.',
      'Test the gases: burning splint at cathode (H₂ — pop sound) and glowing splint at anode (O₂ — relights).'
    ],
    observations: [
      'Bubbles appear at both electrodes — faster at cathode (negative).',
      'Volume of H₂ at cathode is double that of O₂ at anode (2:1 ratio).',
      'Hydrogen burns with a pop sound (burning splint test).',
      'Oxygen relights a glowing splint.'
    ],
    inference: 'Water decomposes into hydrogen and oxygen on passing electricity. This is electrolytic decomposition — an endothermic reaction that uses electrical energy. The ratio H₂:O₂ = 2:1 confirms the formula of water (H₂O). This is also a redox reaction.',
    note: '⚡ H₂ is an excellent fuel — research on hydrogen fuel cells is based on this reaction.'
  },
  {
    num: '1.8', icon: '💨', color: '#f59e0b',
    title: 'Quicklime + Water (CaO + H₂O)',
    type: 'Combination Reaction · Exothermic',
    typeBadge: 'combination',
    equation: 'CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat',
    image: null,
    placeholder: { icon: '🌡️', gradient: 'linear-gradient(135deg, #92400e, #f59e0b)', label: 'Exothermic Reaction' },
    youtubeQuery: 'NCERT Class 10 quicklime water calcium hydroxide exothermic reaction experiment CaO',
    materials: ['Quicklime / calcium oxide (CaO) – white lumps', 'Water', 'Beaker or bowl', 'Thermometer'],
    procedure: [
      'Take a small quantity of quicklime (CaO) in a beaker.',
      'Note the initial temperature using a thermometer.',
      'Slowly add water to the quicklime.',
      'Observe the reaction — steam, hissing sound.',
      'Note the temperature again after the reaction.'
    ],
    observations: [
      'The mixture gets very hot — temperature rises significantly.',
      'Steam and hissing sounds are observed.',
      'White slaked lime Ca(OH)₂ is formed.',
      'Vigorous reaction with splattering if too much water is added.'
    ],
    inference: 'Calcium oxide (quicklime) reacts vigorously with water to form calcium hydroxide (slaked lime). This is a combination reaction as two substances combine into one. It is strongly exothermic — heat is released. Slaked lime Ca(OH)₂ is used to whitewash walls.',
    note: '⚠️ Handle quicklime carefully — the heat produced can cause burns.'
  },
  {
    num: '1.9', icon: '🔴', color: '#ef4444',
    title: 'Copper Oxide + Hydrogen (CuO + H₂)',
    type: 'Redox Reaction · Displacement',
    typeBadge: 'redox',
    equation: 'CuO(s) + H₂(g) → Cu(s) + H₂O(l)',
    image: null,
    placeholder: { icon: '🔴', gradient: 'linear-gradient(135deg, #7f1d1d, #ef4444)', label: 'Redox Reaction' },
    youtubeQuery: 'NCERT Class 10 copper oxide hydrogen redox reaction experiment black to copper',
    materials: ['Copper oxide powder (CuO) – black', 'Hydrogen gas (from Kipp\'s apparatus)', 'Hard-glass test tube', 'Delivery tube', 'Bunsen burner'],
    procedure: [
      'Take black copper oxide in a hard-glass test tube.',
      'Set up hydrogen gas supply from a Kipp\'s apparatus (Zn + H₂SO₄).',
      'Pass hydrogen gas over the copper oxide.',
      'Heat the tube gently with a burner.',
      'Observe the colour change and any condensation in the tube.'
    ],
    observations: [
      'The black copper oxide slowly turns reddish-brown (copper metal).',
      'Water droplets (condensation) appear on cooler parts of the tube.',
      'Copper metal is deposited as a reddish-brown solid.'
    ],
    inference: 'Hydrogen reduces copper oxide to form copper metal and water. CuO is reduced (loses oxygen) and H₂ is oxidised (gains oxygen). This is a redox reaction. CuO is the oxidising agent; H₂ is the reducing agent. OIL RIG: Oxidation Is Loss, Reduction Is Gain.',
    note: '💡 This is a classic redox experiment demonstrating simultaneous oxidation and reduction.'
  }
];

const TYPE_COLORS = {
  combination: { bg: '#f97316', label: 'Combination' },
  decomposition: { bg: '#eab308', label: 'Decomposition' },
  displacement: { bg: '#06b6d4', label: 'Displacement' },
  double: { bg: '#ec4899', label: 'Double Displacement' },
  redox: { bg: '#ef4444', label: 'Redox' }
};

// Generate activity index
function buildIndex() {
  const grid = document.getElementById('actIndexGrid');
  grid.innerHTML = ACTIVITIES.map(a => `
    <a href="#activity-${a.num.replace('.', '-')}" class="index-card" style="--accent:${a.color}">
      <span class="index-icon">${a.icon}</span>
      <div class="index-info">
        <span class="index-num">Activity ${a.num}</span>
        <span class="index-name">${a.title}</span>
      </div>
      <span class="index-badge" style="background:${TYPE_COLORS[a.typeBadge]?.bg || '#6366f1'}">${TYPE_COLORS[a.typeBadge]?.label || a.typeBadge}</span>
    </a>
  `).join('');
}

// Build each activity card
function buildActivities() {
  const container = document.getElementById('activitiesContainer');
  container.innerHTML = ACTIVITIES.map((a, i) => {
    const hasImage = !!a.image;
    const imgHTML = hasImage
      ? `<img src="${a.image}" alt="${a.title} experiment" class="act-photo" loading="lazy"/>`
      : `<div class="act-placeholder" style="background:${a.placeholder.gradient}">
           <span class="ph-icon">${a.placeholder.icon}</span>
           <span class="ph-label">${a.placeholder.label}</span>
         </div>`;

    const ytURL = `https://www.youtube.com/results?search_query=${encodeURIComponent(a.youtubeQuery)}`;

    return `
    <article class="activity-card" id="activity-${a.num.replace('.', '-')}" style="--accent:${a.color}">
      <div class="act-header">
        <div class="act-num-badge">Activity ${a.num}</div>
        <div class="act-title-row">
          <span class="act-icon">${a.icon}</span>
          <h2 class="act-title">${a.title}</h2>
        </div>
        <div class="act-type-badge" style="background:${TYPE_COLORS[a.typeBadge]?.bg || '#6366f1'}">${a.type}</div>
      </div>

      <div class="act-body">
        <!-- Left: Visuals -->
        <div class="act-visuals">
          <div class="act-image-wrap">${imgHTML}</div>
          <!-- Video Player -->
          <div class="video-section">
            <div class="video-label">🎬 Video Demonstration</div>
            <div class="video-player-wrap">
              <div class="video-thumb" onclick="loadVideo(this, '${encodeURIComponent(a.youtubeQuery)}')">
                <div class="play-overlay">
                  <div class="play-btn-outer">
                    <div class="play-btn-inner">▶</div>
                  </div>
                  <p class="play-text">Click to load video</p>
                </div>
                <div class="video-bg" style="background: linear-gradient(135deg, #0f172a 0%, ${a.color}44 100%)">
                  <span class="video-icon">${a.icon}</span>
                </div>
              </div>
              <div class="video-frame-wrap" id="vframe-${i}" style="display:none">
                <iframe id="iframe-${i}" width="100%" height="220" frameborder="0" allowfullscreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"></iframe>
              </div>
              <a href="${ytURL}" target="_blank" rel="noopener" class="yt-btn">
                <span class="yt-icon">▶</span> Watch on YouTube
              </a>
            </div>
          </div>
        </div>

        <!-- Right: Details -->
        <div class="act-details">
          <div class="equation-block">
            <div class="eq-label">⚗️ Chemical Equation</div>
            <div class="equation-text">${a.equation}</div>
          </div>

          <div class="detail-block">
            <h3 class="detail-heading">🧪 Materials Required</h3>
            <ul class="detail-list">${a.materials.map(m => `<li>${m}</li>`).join('')}</ul>
          </div>

          <div class="detail-block">
            <h3 class="detail-heading">📋 Procedure</h3>
            <ol class="detail-list">${a.procedure.map(p => `<li>${p}</li>`).join('')}</ol>
          </div>

          <div class="detail-block observations-block">
            <h3 class="detail-heading">👁️ Observations</h3>
            <ul class="detail-list obs-list">${a.observations.map(o => `<li>${o}</li>`).join('')}</ul>
          </div>

          <div class="detail-block inference-block">
            <h3 class="detail-heading">💡 Inference / Conclusion</h3>
            <p class="inference-text">${a.inference}</p>
          </div>

          ${a.note ? `<div class="note-block">${a.note}</div>` : ''}
        </div>
      </div>
    </article>
    `;
  }).join('');
}

function loadVideo(thumbEl, query) {
  const card = thumbEl.closest('.video-player-wrap');
  const idx = [...document.querySelectorAll('.video-thumb')].indexOf(thumbEl);
  const frameWrap = document.getElementById('vframe-' + idx);
  const iframe = document.getElementById('iframe-' + idx);
  const ytURL = `https://www.youtube.com/results?search_query=${query}`;
  // Open YouTube search for reliability
  window.open(ytURL, '_blank');
}

// Particle background
function buildParticles() {
  const container = document.getElementById('bgParticles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*8}s;animation-duration:${6+Math.random()*6}s;width:${4+Math.random()*6}px;height:${4+Math.random()*6}px;opacity:${0.1+Math.random()*0.2}`;
    container.appendChild(p);
  }
}

// Hamburger nav
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Scroll navbar
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// Intersection observer for animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.1 });

buildParticles();
buildIndex();
buildActivities();

document.querySelectorAll('.activity-card, .index-card').forEach(el => observer.observe(el));
