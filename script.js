// ── Particles ──────────────────────────────────────────────
(function(){
  const wrap = document.getElementById('bgParticles');
  for(let i=0;i<55;i++){
    const d = document.createElement('div');
    const sz = Math.random()*4+2;
    d.style.cssText=`position:absolute;border-radius:50%;width:${sz}px;height:${sz}px;
      left:${Math.random()*100}%;top:${Math.random()*100}%;
      background:rgba(108,99,255,${Math.random()*.18+.04});
      animation:floatP ${Math.random()*18+10}s ease-in-out infinite alternate;
      animation-delay:${Math.random()*-12}s`;
    wrap.appendChild(d);
  }
  const st = document.createElement('style');
  st.textContent='@keyframes floatP{0%{transform:translateY(0) scale(1)}100%{transform:translateY(-80px) scale(1.3)}}';
  document.head.appendChild(st);
})();

// ── Navbar ──────────────────────────────────────────────────
const burger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click',()=>navLinks.classList.toggle('open'));
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').style.background=
    window.scrollY>40?'rgba(10,14,26,0.97)':'rgba(10,14,26,0.85)';
});
document.querySelectorAll('.nav-link').forEach(l=>{
  l.addEventListener('click',()=>navLinks.classList.remove('open'));
});

// ── Render Reaction Cards ───────────────────────────────────
(function(){
  const grid = document.getElementById('reactionsGrid');
  if(!grid) return;
  grid.innerHTML = REACTIONS.map(r=>{
    const exHtml = r.examples.map(e=>`
      <div class="rc-ex"><code>${e.eq}</code><small>${e.note}</small></div>`).join('');
    const subtypes = r.subtypes ? r.subtypes.map(s=>`<div class="subtype-tag">${s}</div>`).join(''):'';
    const note = r.note?`<div class="reactivity-note">${r.note}</div>`:'';
    return `<div class="reaction-card" id="rc-${r.id}" onclick="toggleReaction('${r.id}')">
      <div class="rc-header">
        <div class="rc-number">${r.num}</div>
        <div class="rc-icon">${r.icon}</div>
        <h3>${r.title}</h3>
        <div class="rc-toggle">▼</div>
      </div>
      <div class="rc-body" id="rb-${r.id}">
        <p>${r.desc}</p>
        <div class="rc-formula">${r.formula}</div>
        ${subtypes?`<div class="subtypes">${subtypes}</div>`:''}
        <div class="rc-examples">${exHtml}</div>
        ${note}
      </div>
    </div>`;
  }).join('');
})();

function toggleReaction(id){
  const card = document.getElementById('rc-'+id);
  card.classList.toggle('open');
}

// ── MCQ Quiz ────────────────────────────────────────────────
let qIdx=0, score=0, answered=false;

function loadQuestion(){
  if(qIdx>=MCQS.length){ showResult(); return; }
  const q = MCQS[qIdx];
  document.getElementById('qProgress').textContent=`Question ${qIdx+1} of ${MCQS.length}`;
  document.getElementById('qScore').textContent=`Score: ${score}`;
  document.getElementById('progressBar').style.width=`${((qIdx)/MCQS.length)*100}%`;
  document.getElementById('qCategory').textContent=q.cat;
  document.getElementById('qText').textContent=q.q;
  const letters=['A','B','C','D'];
  document.getElementById('qOptions').innerHTML=q.opts.map((o,i)=>`
    <button class="q-opt" id="opt-${i}" onclick="selectAnswer(${i})" aria-label="Option ${letters[i]}">
      <span class="opt-letter">${letters[i]}</span>${o}
    </button>`).join('');
  const fb=document.getElementById('qFeedback');
  fb.className='q-feedback'; fb.textContent='';
  document.getElementById('btnNext').style.display='none';
  answered=false;
}

function selectAnswer(i){
  if(answered) return;
  answered=true;
  const q=MCQS[qIdx];
  const fb=document.getElementById('qFeedback');
  document.querySelectorAll('.q-opt').forEach(b=>b.disabled=true);
  document.getElementById('opt-'+q.ans).classList.add('correct');
  if(i===q.ans){
    score++;
    fb.textContent='✅ Correct! '+q.exp;
    fb.className='q-feedback show correct-fb';
  } else {
    document.getElementById('opt-'+i).classList.add('wrong');
    fb.textContent='❌ Incorrect. '+q.exp;
    fb.className='q-feedback show wrong-fb';
  }
  document.getElementById('qScore').textContent=`Score: ${score}`;
  document.getElementById('btnNext').style.display='inline-block';
}

function nextQuestion(){
  qIdx++;
  if(qIdx>=MCQS.length){ showResult(); return; }
  loadQuestion();
}

function showResult(){
  document.getElementById('progressBar').style.width='100%';
  document.getElementById('questionCard').style.display='none';
  const res=document.getElementById('quizResult');
  res.style.display='block';
  const pct=Math.round((score/MCQS.length)*100);
  let icon,title,desc;
  if(pct>=80){icon='🏆';title='Outstanding!';desc='Excellent grasp of Chemical Reactions & Equations. You\'re CBSE-ready!';}
  else if(pct>=60){icon='⭐';title='Good Job!';desc='Solid understanding. Review the explanations for the questions you missed.';}
  else if(pct>=40){icon='📚';title='Keep Practising!';desc='Review the chapter concepts and try again. You can do it!';}
  else{icon='💪';title='Don\'t Give Up!';desc='Go through the overview and concepts sections carefully, then retake the quiz.';}
  document.getElementById('resultIcon').textContent=icon;
  document.getElementById('resultTitle').textContent=title;
  document.getElementById('resultDesc').textContent=desc;
  document.getElementById('finalScore').textContent=score;
  const cats={};
  MCQS.forEach((q,i)=>{
    if(!cats[q.cat]) cats[q.cat]={correct:0,total:0};
    cats[q.cat].total++;
    if(i<qIdx && /* track per question */ true) cats[q.cat].correct=cats[q.cat].correct;
  });
  document.getElementById('resultBreakdown').innerHTML=`
    <div class="rb-item"><span class="rb-label">Score</span><span class="rb-val" style="color:var(--accent)">${score}/${MCQS.length}</span></div>
    <div class="rb-item"><span class="rb-label">Percentage</span><span class="rb-val" style="color:${pct>=60?'#43e97b':'#ff6b6b'}">${pct}%</span></div>
    <div class="rb-item"><span class="rb-label">Incorrect</span><span class="rb-val" style="color:#ff6b6b">${MCQS.length-score}</span></div>`;
}

function restartQuiz(){
  qIdx=0; score=0; answered=false;
  document.getElementById('questionCard').style.display='block';
  document.getElementById('quizResult').style.display='none';
  loadQuestion();
}

// ── Practice Questions ──────────────────────────────────────
let currentFilter='all';

function renderPractice(filter){
  const list=document.getElementById('pqList');
  const filtered=PRACTICE_QS.filter(q=>filter==='all'||q.marks===filter);
  if(!filtered.length){
    list.innerHTML='<p style="color:var(--text2);text-align:center;padding:2rem">No questions in this category.</p>';
    return;
  }
  list.innerHTML=filtered.map((q,i)=>{
    const badge=q.marks==='case'
      ?`<span class="pq-case">📋 Case Study</span>`
      :`<span class="pq-marks">${q.marks.replace('mark',' Mark')}</span>`;
    const ansBody=q.points.length
      ?`<ul class="ans-points">${q.points.map(p=>`<li>${p}</li>`).join('')}</ul>`
      :`<p class="ans-text">${q.ans}</p>`;
    const questionText = q.q.replace(/\n/g,'<br>');
    return `<div class="pq-item" id="pq-${filter}-${i}">
      <div class="pq-header" onclick="togglePQ('pq-${filter}-${i}')">
        <div class="pq-meta">
          ${badge}
          <div class="pq-q">${questionText}</div>
        </div>
        <div class="pq-toggle">▼</div>
      </div>
      <div class="pq-answer">
        <div class="pq-ans-inner">
          <span class="ans-label">✅ ANSWER</span>
          ${ansBody}
        </div>
      </div>
    </div>`;
  }).join('');
}

function togglePQ(id){
  const el=document.getElementById(id);
  el.classList.toggle('open');
}

function filterQuestions(filter, btn){
  currentFilter=filter;
  document.querySelectorAll('.filter-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderPractice(filter);
}

// ── Init ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded',()=>{
  loadQuestion();
  renderPractice('all');

  // Scroll-reveal cards
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)';}
    });
  },{threshold:0.1});
  document.querySelectorAll('.overview-card,.concept-card,.effect-card,.reaction-card').forEach(el=>{
    el.style.opacity='0';
    el.style.transform='translateY(24px)';
    el.style.transition='opacity .5s ease, transform .5s ease';
    observer.observe(el);
  });
});
