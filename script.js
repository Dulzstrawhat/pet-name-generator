// Pet Name Generator logic
(function(){
  // --- Data sets ---
  const adjectives = {
    size: {
      tiny: ['Tiny','Bitty','Wee','Pipsqueak','Micro','Teacup','Mini'],
      small: ['Little','Petite','Pocket','Mini','Sprout','Pebble','Squeak'],
      medium: ['Mellow','Sunny','Cuddly','Bouncy','Snug','Cloud','Mochi'],
      large: ['Big','Mighty','Boss','Chunky','Goliath','Tank','Nomad']
    },
    personality: {
      playful: ['Zippy','Bubbles','Sparky','Mischief','Zigzag','Frolic','Jitter'],
      sleepy: ['Dozy','Drowsy','Naps','Dreamy','Snorey','Snooze','Dumpling'],
      regal: ['Majesty','Queen','Duke','Regal','Noble','Crown','Sovereign'],
      shy: ['Whisper','Shy','Cedar','Murmur','Quiet','Puffle','Hush'],
      spunky: ['Spunk','Fizzy','Peppy','Bounce','Pepper','Zest','Pip']
    },
    color: ['Shadow','Snow','Cocoa','Ginger','Smudge','Marble','Stripe','Patch']
  };

  const nouns = {
    cute: ['Bun','Muffin','Peanut','Toffee','Noodle','Bean','Paws','Whisker','Sprout','Cupcake','Biscuit','Pudding','Miso','Taco','Pumpkin','Kumo','Sushi','Dango'],
    funny: ['SirSnuffles','Butters','Wiggles','MrPuff','Flapjack','Squeaks','Boop','Giggles','Fuzzbucket','CaptainFloof','Bloop','Snickerdoodle','Noodlehead'],
    general: ['Buddy','Mochi','Pixel','Waffle','Maple','Mango','Button','Pebble','Cloud','Nimbus','Echo','Pippin','Sunny']
  };

  const breedHints = {
    beagle: ['Bea','Beags','Snoot'],
    pug: ['Puggles','Pugsy','Wrinkle'],
    labrador: ['Labby','Goldie','Fetch'],
    mainecoon: ['Mainey','Fluff','Whisker'],
    siamese: ['Sia','Blue','Silk'],
    corgi: ['Corgi','Rump','Dottie'],
    husky: ['Husky','Frost','Howl'],
    golden: ['Goldie','Sunny','Auric'],
    dachshund: ['Dachs','Wormy','Longfellow'],
    shiba: ['Shibe','Momo','Kitsu'],
    rabbit: ['Binky','Hops','Flop'],
    parrot: ['Polly','Squawk','Feather']
  };

  // Utilities
  function rand(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
  function clean(s){ return (s||'').trim(); }
  function slugify(s){ return (s||'').toLowerCase().replace(/[^a-z0-9]+/g,''); }

  // Guess size bucket from text
  function sizeBucket(text){
    if(!text) return 'medium';
    const t = text.toLowerCase();
    if(/tiny|teacup|micro|mini|small|little|1|2|3|lbs|kg/.test(t) && /large|big|huge|giant/.test(t)==false){
      if(/tiny|teacup|micro|mini/.test(t)) return 'tiny';
      if(/small|little/.test(t)) return 'small';
      return 'small';
    }
    if(/large|big|huge|giant|xl|l/.test(t)) return 'large';
    return 'medium';
  }

  // Personality guess
  function personalityKeywords(text){
    if(!text) return [];
    const t = text.toLowerCase();
    const list = [];
    if(/play|active|energi|zoom|zippy|hyper|bouncy|fetch/.test(t)) list.push('playful');
    if(/sleep|calm|lazy|chill|dozy|naps/.test(t)) list.push('sleepy');
    if(/regal|pride|royal|noble|stately/.test(t)) list.push('regal');
    if(/shy|quiet|timid|reserved/.test(t)) list.push('shy');
    if(/spunk|feisty|sassy|spunky|mischief/.test(t)) list.push('spunky');
    return list;
  }

  // Generate name using many heuristics
  function generateName(inputs){
    const species = clean(inputs.species) || inputs.tab || 'pet';
    const breed = clean(inputs.breed);
    const size = clean(inputs.size);
    const color = clean(inputs.color);
    const personality = clean(inputs.personality);
    const gender = inputs.gender || 'neutral';

    const sizeKey = sizeBucket(size);
    const persKeys = personalityKeywords(personality);

    // Start building components
    const parts = [];

    // Option 1: adjective (size/color/personality) + cute noun
    const sizeAdj = rand(adjectives.size[sizeKey]);
    const persAdj = persKeys.length? rand(adjectives.personality[persKeys[0]]) : null;
    const colorAdj = color? (color.split(/\s|\/|&|,|-/)[0]) : null;

    // breed hint
    let breedHint = null;
    if(breed){
      const key = slugify(breed);
      if(breedHints[key]) breedHint = rand(breedHints[key]);
    }

    // Choose strategy
    const strategies = ['adjNoun','nounOnly','breedBlend','funnyMix','titleBreed'];
    const strat = rand(strategies);

    if(strat === 'adjNoun'){
      if(colorAdj) parts.push(capitalize(colorAdj));
      else if(persAdj) parts.push(persAdj);
      else parts.push(sizeAdj);
      // sometimes use a two-word cute noun for extra charm
      if(Math.random()>0.25) parts.push(rand(nouns.cute));
      else parts.push(rand(nouns.general));
    } else if(strat === 'nounOnly'){
      parts.push(rand([...nouns.general, ...nouns.cute, ...nouns.funny]));
    } else if(strat === 'breedBlend' && breed){
      const b = breed.split(' ')[0];
      const left = rand(adjectives.color.concat(nouns.general));
      parts.push(capitalize(left));
      parts.push(capitalize(b));
    } else if(strat === 'funnyMix'){
      // bolder funny combos
      parts.push(rand(nouns.funny));
      if(Math.random()>0.35) parts.push(rand(nouns.cute));
      if(Math.random()>0.85) parts.unshift(rand(nouns.general));
    } else if(strat === 'titleBreed' && breed){
      const title = gender==='female' ? rand(['Princess','Lady','Duchess','Miss']) : (gender==='male' ? rand(['Sir','Captain','Lord','Mr']) : rand(['Captain','Scout','Pal','Buddy']));
      parts.push(title);
      parts.push(breedHint || capitalize(breed.split(' ')[0]));
    } else {
      parts.push(rand(nouns.general));
      if(breedHint) parts.push(breedHint);
    }

    // Extra spice: if personality suggests playful add suffix
    if(personality && Math.random()>0.6){
      parts.push(rand(['Spark','Pip','Fluff','Bean','Skipper']));
    }

    // Assemble and lightly normalize
    let name = parts.filter(Boolean).join(' ');
    name = finalizeName(name);
    return {name, species, inputs};
  }

  function capitalize(s){ return s.charAt(0).toUpperCase()+s.slice(1); }
  function finalizeName(s){
    // Remove duplicate words and trim
    const tokens = s.split(/\s+/);
    const seen = new Set();
    const out = [];
    for(const t of tokens){
      const key = t.toLowerCase();
      if(!seen.has(key)) { seen.add(key); out.push(capitalize(t)); }
    }
    return out.join(' ');
  }

  // --- Favorites + UI wiring ---
  const state = {
    tab: 'dogs',
    current: null,
    favorites: loadFavs()
  };

  // DOM helpers
  const $ = id => document.getElementById(id);
  function setText(id, t){ const e = $(id); if(e) e.textContent = t; }

  // load/save favorites
  function loadFavs(){
    try{ const raw = localStorage.getItem('petgen.favs'); return raw? JSON.parse(raw): []; }catch(e){return []}
  }
  function saveFavs(){ localStorage.setItem('petgen.favs', JSON.stringify(state.favorites)); }

  function renderFavorites(){
    const list = $('favList'); const empty = document.querySelector('.fav-empty');
    list.innerHTML = '';
    if(!state.favorites.length){ empty.style.display = 'block'; return; }
    empty.style.display = 'none';
    state.favorites.forEach((f,idx)=>{
      const li = document.createElement('li');
      li.innerHTML = `<span>${escapeHtml(f)}</span><div style="display:flex;gap:6px"><button class="btn small" data-idx="${idx}">Copy</button><button class="btn small" data-rem="${idx}">Remove</button></div>`;
      list.appendChild(li);
    });
  }

  function escapeHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  // UI actions
  function updateNameCard(result){
    state.current = result.name;
    setText('petName', result.name);
    const paw = document.querySelector('.paw');
    if(result.species){
      const s = result.species.toLowerCase();
      if(/cat|feline|kitten/.test(s)) paw.textContent = '🐱';
      else if(/dog|puppy|canine/.test(s)) paw.textContent = '🐶';
      else paw.textContent = '🐾';
    }
  }

  // Event handlers
  function onGenerate(){
    const inputs = {
      species: $('species').value,
      breed: $('breed').value,
      size: $('size').value,
      color: $('color').value,
      personality: $('personality').value,
      gender: $('gender').value,
      tab: state.tab
    };
    const out = generateName(inputs);
    updateNameCard(out);
  }

  function onCopy(){
    if(!state.current) return alert('Generate a name first!');
    navigator.clipboard?.writeText(state.current).then(()=>{
      const b = $('copyBtn'); b.textContent = 'Copied!'; setTimeout(()=>b.textContent='Copy',1200);
    }).catch(()=>alert('Unable to copy — your browser may block clipboard access.'));
  }

  function onFavorite(){
    if(!state.current) return alert('Generate a name first!');
    if(!state.favorites.includes(state.current)){
      state.favorites.unshift(state.current);
      if(state.favorites.length>80) state.favorites.pop();
      saveFavs(); renderFavorites();
      const b = $('favBtn'); b.textContent = '♥ Favorited'; setTimeout(()=>b.textContent='♡ Favorite',1200);
    } else {
      alert('Already in favorites');
    }
  }

  // wire up UI
  document.addEventListener('DOMContentLoaded', ()=>{
    // tabs
    document.querySelectorAll('.tab').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
        btn.classList.add('active');
        state.tab = btn.dataset.type;
      });
    });

    $('generateBtn').addEventListener('click', onGenerate);
    $('copyBtn').addEventListener('click', onCopy);
    $('favBtn').addEventListener('click', onFavorite);
    $('showFavsBtn').addEventListener('click', ()=>{
      document.getElementById('favorites').classList.toggle('hidden'); renderFavorites();
    });
    $('closeFavs').addEventListener('click', ()=> document.getElementById('favorites').classList.add('hidden'));

    // favorites list click handling (delegation)
    document.getElementById('favList').addEventListener('click', (ev)=>{
      const c = ev.target;
      if(c.dataset.idx){
        const name = state.favorites[Number(c.dataset.idx)];
        navigator.clipboard?.writeText(name);
      } else if(c.dataset.rem){
        state.favorites.splice(Number(c.dataset.rem),1); saveFavs(); renderFavorites();
      }
    });

    // seed initial
    renderFavorites();
  });

})();
