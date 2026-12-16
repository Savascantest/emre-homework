(() => {
  const packs = window.LESSON_PACKS || [];
  let pack = packs[0]; let speech = null; let speechSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const el = id => document.getElementById(id);
  const tag = (t, c='') => `<span class="badge ${c}">${t}</span>`;
  const question = (item, key) => `<div class="question"><p><strong>${item.q}</strong></p><div class="choices">${item.choices.map((choice,i)=>`<label><input type="radio" name="${key}" value="${i}"> ${choice}</label>`).join('')}</div><button type="button" data-check="${key}" data-answer="${item.a}" data-why="${encodeURIComponent(item.why)}">Check</button><p class="feedback" id="feedback-${key}" aria-live="polite"></p></div>`;
  const renderQuestions = (items, prefix) => items.map((q,i)=>`${q.q.startsWith('Challenge')?tag('Challenge','challenge'):q.q.startsWith('Optional')?tag('Optional','optional'):''}${question(q,`${prefix}-${i}`)}`).join('');
  const render = () => {
    el('archive-list').innerHTML = packs.map(p=>`<button class="${p.id===pack.id?'active':''}" data-pack="${p.id}">${p.date}<br><small>${p.title}</small></button>`).join('');
    el('pack-intro').innerHTML = `<p class="eyebrow">${pack.subtitle.toUpperCase()}</p><h2>${pack.title}</h2><p>${pack.overview}</p>${tag('Core revision')} ${tag('Challenge is optional','challenge')}`;
    el('grammar').innerHTML = `<p class="eyebrow">GRAMMAR</p><h2>Present simple and present continuous</h2><div class="rule-grid">${pack.grammar.rules.map(([title,body])=>`<article class="rule"><strong>${title}</strong>${body}</article>`).join('')}</div><h3>Check your choices</h3>${renderQuestions(pack.grammar.questions,'grammar')}`;
    el('vocabulary').innerHTML = `<p class="eyebrow">VOCABULARY</p><h2>Introductions, projects and first impressions</h2><div class="card-grid">${pack.vocabulary.cards.map(([word,meaning])=>`<article class="card"><strong>${word}</strong><p>${meaning}</p></article>`).join('')}</div><h3>Use it in context</h3>${renderQuestions(pack.vocabulary.questions,'vocab')}`;
    el('listening').innerHTML = `<p class="eyebrow">LISTENING</p><h2>${pack.listening.title}</h2><div class="listener"><p>${pack.listening.note}</p><div class="controls"><button type="button" id="play">Play text</button><button type="button" id="pause">Pause</button><button type="button" id="stop">Stop</button><span id="speech-status" role="status">${speechSupported?'Ready to play.':'Text playback is not available in this browser; use the transcript below.'}</span></div><blockquote class="transcript"><strong>Transcript</strong>\n${pack.listening.text}</blockquote></div><h3>Listen or read, then check</h3>${renderQuestions(pack.listening.questions,'listen')}`;
    el('reading').innerHTML = `<p class="eyebrow">READING</p><h2>${pack.reading.title}</h2><article class="practice"><p>${pack.reading.text}</p></article><h3>Read for meaning</h3>${renderQuestions(pack.reading.questions,'read')}`;
    el('dialogue').innerHTML = `<p class="eyebrow">ASYNCHRONOUS DIALOGUE</p><h2>Turn-by-turn meetup practice</h2><p>Write, say, or rehearse each turn. Save anything you want to keep in your own notes before refreshing.</p>${pack.dialogue.map((turn,i)=>`<article class="dialogue-step"><p>${tag(turn.role,turn.role==='Alex'?'optional':'')} <strong>${turn.line}</strong></p><p class="hint">${turn.hint}</p><label for="reply-${i}">Your reply</label><textarea class="response-box" id="reply-${i}" placeholder="Write a natural response…"></textarea></article>`).join('')}`;
    bind();
  };
  const bind = () => {
    document.querySelectorAll('[data-pack]').forEach(b=>b.addEventListener('click',()=>{pack=packs.find(p=>p.id===b.dataset.pack); stopSpeech();render();}));
    document.querySelectorAll('[data-check]').forEach(b=>b.addEventListener('click',()=>{const picked=document.querySelector(`input[name="${b.dataset.check}"]:checked`);const out=el(`feedback-${b.dataset.check}`);if(!picked){out.className='feedback bad';out.textContent='Choose an answer first.';return;}const yes=Number(picked.value)===Number(b.dataset.answer);out.className=`feedback ${yes?'good':'bad'}`;out.textContent=`${yes?'Good check. ':'Not quite. '}${decodeURIComponent(b.dataset.why)}`;}));
    el('play').addEventListener('click',playSpeech); el('pause').addEventListener('click',pauseSpeech); el('stop').addEventListener('click',stopSpeech);
  };
  function playSpeech(){const status=el('speech-status');if(!speechSupported){status.textContent='Playback is not available here. The transcript is ready to read.';return;}if(speechSynthesis.paused){speechSynthesis.resume();status.textContent='Playing.';return;}stopSpeech();speech=new SpeechSynthesisUtterance(pack.listening.text);speech.lang='en-GB';speech.rate=.9;speech.onend=()=>status.textContent='Finished. You can play it again.';speech.onerror=()=>status.textContent='Playback did not start. Please use the transcript.';speechSynthesis.speak(speech);status.textContent='Playing.'}
  function pauseSpeech(){if(speechSupported&&speechSynthesis.speaking){speechSynthesis.pause();el('speech-status').textContent='Paused.';}}
  function stopSpeech(){if(speechSupported){speechSynthesis.cancel();} if(el('speech-status'))el('speech-status').textContent=speechSupported?'Stopped.':'Text playback is not available in this browser; use the transcript below.';}
  render();
})();
