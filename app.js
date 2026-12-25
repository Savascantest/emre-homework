(() => {
  const packs = window.LESSON_PACKS || [];
  const activities = ['grammar','vocabulary','listening','reading','dialogue'];
  const icons = {grammar:'⌘',vocabulary:'✦',listening:'◖',reading:'▤',dialogue:'↗'};
  let pack = packs[packs.length-1], activeActivity = location.hash.slice(1);
  let speech = null, speechSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const drafts = {};
  const el = id => document.getElementById(id);
  const tag = (t, c='') => `<span class="badge ${c}">${t}</span>`;
  const question = (item,key) => `<div class="question"><p><strong>${item.q}</strong></p><div class="choices">${item.choices.map((choice,i)=>`<label><input type="radio" name="${key}" value="${i}"> ${choice}</label>`).join('')}</div><button type="button" data-check="${key}" data-answer="${item.a}" data-correct-only="${item.correctOnly===true}" data-why="${encodeURIComponent(item.why)}">Check answer</button><p class="feedback" id="feedback-${key}" aria-live="polite"></p></div>`;
  const renderQuestions = (items,prefix) => items.map((q,i)=>`${q.q.startsWith('Challenge')?tag('Challenge','challenge'):q.q.startsWith('Optional')?tag('Optional','optional'):''}${question(q,`${prefix}-${i}`)}`).join('');
  const head = (label,title,icon) => `<div class="activity-head"><div><p class="eyebrow">${label}</p><h2>${title}</h2></div><span class="activity-icon" aria-hidden="true">${icon}</span></div>`;
  const captureDrafts = () => document.querySelectorAll('textarea[data-turn]').forEach(t => { drafts[t.dataset.turn] = t.value; });
  function renderActivity(){
    if(!activities.includes(activeActivity)) activeActivity='grammar';
    const panel=el('activity-panel'); panel.className=`activity-panel ${activeActivity}`; panel.setAttribute('aria-labelledby', `activity-tab-${activeActivity}`);
    if(activeActivity==='grammar') panel.innerHTML=`${head('GRAMMAR',pack.grammar.title||'Present simple and continuous',icons.grammar)}${pack.grammar.rules?.length?`<div class="rule-grid">${pack.grammar.rules.map(([title,body])=>`<article class="rule"><strong>${title}</strong>${body}</article>`).join('')}</div>`:''}<h3>Check your choices</h3>${renderQuestions(pack.grammar.questions,'grammar')}`;
    if(activeActivity==='vocabulary') panel.innerHTML=`${head('VOCABULARY',pack.vocabulary.title||'Introductions, projects and first impressions',icons.vocabulary)}<div class="card-grid">${pack.vocabulary.cards.map(([word,meaning])=>`<article class="card"><strong>${word}</strong><p>${meaning}</p></article>`).join('')}</div><h3>Use it in context</h3>${renderQuestions(pack.vocabulary.questions,'vocab')}`;
    if(activeActivity==='listening') panel.innerHTML=`${head('LISTENING',pack.listening.title,icons.listening)}<div class="listener"><p>${pack.listening.note}</p><div class="controls"><button type="button" id="play">Play text</button><button type="button" id="pause">Pause</button><button type="button" id="stop">Stop</button><span id="speech-status" role="status">${speechSupported?'Ready to play.':'Text playback is not available in this browser; use the transcript below.'}</span></div><blockquote class="transcript"><strong>Transcript</strong>\n${pack.listening.text}</blockquote></div><h3>Listen or read, then check</h3>${renderQuestions(pack.listening.questions,'listen')}`;
    if(activeActivity==='reading') panel.innerHTML=`${head('READING',pack.reading.title,icons.reading)}<article class="practice"><p>${pack.reading.text}</p></article><h3>Read for meaning</h3>${renderQuestions(pack.reading.questions,'read')}`;
    if(activeActivity==='dialogue') panel.innerHTML=`${head('ASYNCHRONOUS DIALOGUE',pack.dialogueTitle||'Turn-by-turn meetup practice',icons.dialogue)}<p>${pack.dialogueIntro||'Write, say, or rehearse each turn. Save anything you want to keep in your own notes before refreshing.'}</p>${pack.dialogue.map((turn,i)=>`<article class="dialogue-step"><p>${tag(turn.role,turn.role==='Alex'?'optional':'')} <strong>${turn.line}</strong></p><p class="hint">${turn.hint}</p><label for="reply-${i}">Your reply</label><textarea class="response-box" data-turn="${pack.id}-${i}" id="reply-${i}" placeholder="Write a natural response…">${drafts[`${pack.id}-${i}`]||''}</textarea></article>`).join('')}`;
    document.querySelectorAll('[data-check]').forEach(bindQuestion);
    if(activeActivity==='listening'){el('play').addEventListener('click',playSpeech);el('pause').addEventListener('click',pauseSpeech);el('stop').addEventListener('click',stopSpeech);}
  }
  function render(){
    el('lesson-title').textContent=pack.title; el('lesson-subtitle').textContent=`${pack.date} · ${pack.subtitle}`;
    el('previous-pack').disabled=packs.indexOf(pack)===0; el('next-pack').disabled=packs.indexOf(pack)===packs.length-1;
    el('archive-list').innerHTML=packs.map(p=>`<button class="${p.id===pack.id?'active':''}" data-pack="${p.id}" aria-pressed="${p.id===pack.id}"><strong>${p.date}</strong><br><small>${p.title}</small></button>`).join('');
    el('pack-intro').innerHTML=`<div><p class="eyebrow">${pack.subtitle.toUpperCase()}</p><h2>${pack.title}</h2><p>${pack.overview}</p></div><div class="badges">${tag('Core revision')}${tag('Challenge is optional','challenge')}</div>`;
    document.querySelectorAll('[role="tab"]').forEach((tab,i)=>{const selected=tab.dataset.activity===activeActivity;tab.setAttribute('aria-selected',String(selected));tab.tabIndex=selected?0:-1;tab.onclick=()=>selectActivity(tab.dataset.activity,true);tab.onkeydown=e=>tabKeys(e,i);});
    document.querySelectorAll('[data-pack]').forEach(b=>b.addEventListener('click',()=>{captureDrafts();pack=packs.find(p=>p.id===b.dataset.pack);stopSpeech();render();}));
    el('previous-pack').onclick=()=>changePack(-1);el('next-pack').onclick=()=>changePack(1);renderActivity();
  }
  function selectActivity(next,focus){captureDrafts();stopSpeech();activeActivity=next;history.replaceState(null,'',`#${next}`);render();if(focus)document.querySelector(`[data-activity="${next}"]`).focus();}
  function tabKeys(e,index){let next=index;if(e.key==='ArrowRight')next=(index+1)%activities.length;else if(e.key==='ArrowLeft')next=(index-1+activities.length)%activities.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=activities.length-1;else return;e.preventDefault();selectActivity(activities[next],true);}
  function changePack(delta){const next=packs.indexOf(pack)+delta;if(!packs[next])return;captureDrafts();pack=packs[next];stopSpeech();render();}
  function bindQuestion(button){button.addEventListener('click',()=>{const picked=document.querySelector(`input[name="${button.dataset.check}"]:checked`),out=el(`feedback-${button.dataset.check}`);if(!picked){out.className='feedback bad';out.textContent='Choose an answer first.';return;}const yes=Number(picked.value)===Number(button.dataset.answer);out.className=`feedback ${yes?'good':'bad'}`;out.textContent=yes?`Good check. ${decodeURIComponent(button.dataset.why)}`:button.dataset.correctOnly==='true'?'Not quite. Try another answer.':`Not quite. ${decodeURIComponent(button.dataset.why)}`;});}
  function playSpeech(){const status=el('speech-status');if(!speechSupported){status.textContent='Playback is not available here. The transcript is ready to read.';return;}if(speechSynthesis.paused){speechSynthesis.resume();status.textContent='Playing.';return;}stopSpeech();speech=new SpeechSynthesisUtterance(pack.listening.text);speech.lang='en-GB';speech.rate=.9;speech.onend=()=>status.textContent='Finished. You can play it again.';speech.onerror=()=>status.textContent='Playback did not start. Please use the transcript.';speechSynthesis.speak(speech);status.textContent='Playing.';}
  function pauseSpeech(){if(speechSupported&&speechSynthesis.speaking){speechSynthesis.pause();el('speech-status').textContent='Paused.';}}
  function stopSpeech(){if(speechSupported)speechSynthesis.cancel();const status=el('speech-status');if(status)status.textContent=speechSupported?'Stopped.':'Text playback is not available in this browser; use the transcript below.';}
  addEventListener('hashchange',()=>{const requested=location.hash.slice(1);if(activities.includes(requested)&&requested!==activeActivity){activeActivity=requested;render();}});
  render();
})();
