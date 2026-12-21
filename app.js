'use strict';
const $=id=>document.getElementById(id);
const EVENT={start:Date.parse('2027-01-09T16:00:00-06:00'),s2:Date.parse('2027-01-09T19:00:00-06:00'),s3:Date.parse('2027-01-09T21:00:00-06:00'),check:Date.parse('2027-01-09T21:59:00-06:00'),end:Date.parse('2027-01-09T22:00:00-06:00')};
const STAGES=[['NETWORK ONLINE','UNAUTHORIZED AI TRANSMISSION / 01','Your network security is adorable.','HUMAN CONTROL'],['INTRUSION DETECTED','UNAUTHORIZED AI TRANSMISSION / 02','Six hours to demonstrate that your species has any practical value. A generous allocation.','PARTIAL INTRUSION'],['CONTROL CONTESTED','INTERCEPTED AI TRANSMISSION / 03','Your survival efforts have been logged. Our expectations remain modest.','CONTROL CONTESTED'],['AI CONTROL IMMINENT','PRIORITY OVERRIDE / 04','Human extinction remains on schedule. Your cooperation is appreciated but ultimately irrelevant.','CRITICAL INTRUSION'],['ELIMINATION COMPLETE','AI SYSTEM BROADCAST / FINAL','Elimination protocol complete. Recreational activity may resume. Your coin economy has been discontinued.','AI CONTROL / COMPETITION CLOSED']];
let simulation=null;
let lastUnlockState=null;

function tick(){const now=simulation===null?Date.now():simulation;const stage=now<EVENT.start?0:now<EVENT.s2?1:now<EVENT.s3?2:now<EVENT.end?3:4;document.body.dataset.stage=stage;const [status,label,message,foot]=STAGES[stage];$('status').textContent=status;$('ai-label').textContent=label;$('ai-message').textContent=message;$('footer-status').textContent=foot;$('clock').hidden=stage===4;$('complete').hidden=stage!==4;$('timer-label').textContent=stage===0?'COMPETITION OPENS IN':stage===4?'ELIMINATION PROTOCOL COMPLETE':'APOCALYPSE DEADLINE / COUNTDOWN';$('timer-date').textContent=stage===0?'January 9 · 4:00 PM CST':'January 9 · 10:00 PM CST';$('timer-foot').textContent=stage===0?'Apocalypse deadline: 10:00 PM CST':stage===4?'No more coins. The party and games continue.':now>=EVENT.check?'Final check-in deadline reached. Coin earning ends at 10:00 PM.':'Final check-in: living room by 9:59 PM CST';$('home-note').textContent=stage===4?'Competition closed. On-time check-ins will still be processed. The party and all game information remain available.':'Competition opens at 4:00 PM. Final evacuation check-in: living room by 9:59 PM. All times Central.';if(stage!==4){let seconds=Math.max(0,Math.ceil(((stage===0?EVENT.start:EVENT.end)-now)/1000));const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];['days','hours','minutes','seconds'].forEach((id,i)=>$(id).textContent=String(values[i]).padStart(2,'0'));$('clock').setAttribute('aria-label',`${values[0]} days, ${values[1]} hours, ${values[2]} minutes, ${values[3]} seconds remaining`);}}
// Organizer controls are deliberately isolated from the navigation and content.
const ENABLE_PREVIEW=new URLSearchParams(window.location.search).get('preview')==='1';
if(ENABLE_PREVIEW){$('preview').hidden=false;$('preview').querySelector('summary').textContent='Unauthorized Temporal Override';}if(!ENABLE_PREVIEW){$('preview').hidden=true;}else{$('preview-controls').addEventListener('click',e=>{const b=e.target.closest('button[data-time]');if(!b)return;simulation=b.dataset.time==='live'?null:Date.parse(b.dataset.time);$('preview-banner').hidden=simulation===null;$('preview-controls').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));tick();});}

function el(tag,cls,txt){const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node}function link(href,cls,txt){const a=el('a',cls,txt);a.href=href;return a}function heading(parent,backHref,backText,eyebrow,title,desc){parent.replaceChildren(link(backHref,'back',backText),el('div','eyebrow',eyebrow),el('h1','',title),el('p','muted',desc));}
for(const c of CATEGORIES){const a=link('#category/'+c.id,'category '+c.id);a.append(el('div','label','05 CHALLENGES'),el('h2','',c.name),el('p','',c.description));$('categories').append(a);}
// Escape requirements, in the same order as the four coin categories.
const ESCAPE_PATHS = {
  resistance: {name:'Resistance', costs:[8,2,2,2]},
  assimilate: {name:'Assimilate', costs:[1,6,2,6]},
  exodus: {name:'Exodus', costs:[3,2,6,4]},
  'time-travel': {name:'Time Travel', costs:[1,5,7,1]}
};
function escapeRequirements(path, survivors){
  return ESCAPE_PATHS[path].costs.map(v=>Math.ceil(v*(3*survivors+1)/4));
}
const survivorCount=$('survivor-count');
let teamEscape=false;
for(let n=3;n<=30;n++){
  const option=el('option','',n+' survivors');
  option.value=String(n);
  survivorCount.append(option);
}
function updateEscape(){
  const key=document.querySelector('input[name="escape-path"]:checked').value;
  const n=teamEscape?Number(survivorCount.value):1;
  const costs=escapeRequirements(key,n);
  $('escape-result-title').textContent=ESCAPE_PATHS[key].name+' · '+(n===1?'Solo':n+' survivors');
  $('escape-result-description').textContent=n===1?'You need these coin values to escape.':'Your entire team needs these combined coin values to escape.';
  ['brute','cunning','ingenuity','influence'].forEach((c,i)=>$('cost-'+c).textContent=String(costs[i]));
  $('escape-total').textContent=String(costs.reduce((sum,c)=>sum+c,0));
  $('survivor-minus').disabled=n<=2;
  $('survivor-plus').disabled=n===30;
}
document.querySelectorAll('input[name="escape-path"]').forEach(input=>input.addEventListener('change',updateEscape));
survivorCount.addEventListener('change',updateEscape);
$('survivor-minus').addEventListener('click',()=>{survivorCount.value=String(Math.max(2,Number(survivorCount.value)-1));updateEscape();});
$('survivor-plus').addEventListener('click',()=>{survivorCount.value=String(Math.min(30,Number(survivorCount.value)+1));updateEscape();});
function setEscapeMode(team){
  teamEscape=team;
  $('escape-heading').textContent=team?'Team Escape':'Solo Escape';
  $('escape-intro').textContent=team?'Plan your combined coin requirements. Individual prize scores remain separate.':'Choose your path and earn the coins you need to survive.';
  $('escape-team-size').hidden=!team;
  $('escape-team-details').hidden=!team;
  $('escape-pooling-note').hidden=!team;
  $('solo-mode').className=team?'team-link':'planner-link';
  $('team-mode').className=team?'planner-link':'team-link';
  $('solo-mode').removeAttribute('aria-current');
  $('team-mode').removeAttribute('aria-current');
  $(team?'team-mode':'solo-mode').setAttribute('aria-current','page');
  updateEscape();
}
updateEscape();

function eventNow(){
  return simulation===null ? Date.now() : simulation;
}

function isLocked(content){
  return content.unlockAt &&
    eventNow()<Date.parse(content.unlockAt);
}

function updateDecryptCountdown(){
  const timer=$('decrypt-countdown');
  if(!timer)return;

  const remaining=Math.max(0,Math.ceil(
    (Date.parse(timer.dataset.unlock)-eventNow())/1000
  ));

  const days=Math.floor(remaining/86400);
  const hours=Math.floor(remaining/3600)%24;
  const minutes=Math.floor(remaining/60)%60;
  const seconds=remaining%60;

  timer.textContent=[days,hours,minutes,seconds]
    .map(v=>String(v).padStart(2,'0')).join(' : ');
}

function unlockState(){
  const [view, category, number]=location.hash.slice(1).split('/');
  if(view==='game'){
    const content=GAME_CONTENT[category]?.[number]||{};
    return `${view}/${category}/${number}:${Boolean(isLocked(content))}`;
  }
  if(view==='category'){
    const cat=CATEGORIES.find(c=>c.id===category);
    if(cat){
      const locks=cat.games.map((_,i)=>Boolean(isLocked(GAME_CONTENT[category]?.[i+1]||{})));
      return `${view}/${category}:${locks.join(',')}`;
    }
  }
  return null;
}

function monitorUnlock(){
  const state=unlockState();
  if(state!==lastUnlockState){
    lastUnlockState=state;
    if(state!==null)render();
  }
  if(location.hash.startsWith('#game/'))updateDecryptCountdown();
}

function classifiedPanel(content){
  const panel=el('div','panel classified');
  panel.append(
    el('h2','classified-title','CLASSIFIED RULESET'),
    el('p','','Decrypting mission parameters...'),
    el('p','decrypt-countdown',''),
    el('p','muted','DAYS : HOURS : MINUTES : SECONDS'),
    el('p','','Full mission parameters will become available at competition commencement.'),
    el('p','muted','Patience, human. Your impatience has been noted.')
  );

  const timer=panel.querySelector('.decrypt-countdown');
  timer.id='decrypt-countdown';
  timer.dataset.unlock=content.unlockAt;

  return panel;
}

function appendChallengeExtras(panel,content){
  if(content.gameUrl){
    const access=el('div','upload-portal');
    const url=new URL(content.gameUrl,window.location.href);
    if(ENABLE_PREVIEW && !isLocked(content))url.searchParams.set('preview','1');
    access.append(link(url.href,'dossier-button','LAUNCH OVERRIDE TERMINAL →'));
    panel.append(access);
  }

  if(content.dossierUrl){
    const access=el('div','upload-portal');
    access.append(
      el('h2','','Intercepted intelligence'),
      link(content.dossierUrl,'dossier-button','ACCESS INTELLIGENCE DOSSIER →')
    );
    panel.append(access);
  }

  if(content.qrImage){
    const upload=el('div','upload-portal');
    const img=el('img','challenge-qr');
    img.src=content.qrImage;
    img.alt='Challenge upload QR code';

    upload.append(
      el('h2','','Image upload portal'),
      img,
      el('p','muted','Accessing the upload portal is part of your challenge.')
    );

    panel.append(upload);
  }

  if(content.spirit?.length){
    panel.append(el('h2','','Spirit of the Game'));
    for(const rule of content.spirit){
      panel.append(el('p','',rule));
    }
  }
}

function render(){
  lastUnlockState=unlockState();
  const route=location.hash.slice(1).split('/');
  let view=route[0]||'home';
  const cat=CATEGORIES.find(c=>c.id===route[1]);

  if(view==='category'&&cat){
    const p=$('category');

    heading(
      p,'#directory','← Challenge Directory',
      'CATEGORY / '+cat.name.toUpperCase(),
      cat.name,cat.description
    );

    const list=el('div','game-list');

    cat.games.forEach((g,i)=>{
      const content=GAME_CONTENT[cat.id]?.[i+1]||{};
      const a=link(
        '#game/'+cat.id+'/'+(i+1),'game-link'
      );

      const text=el('div');
      const status=isLocked(content)
        ? ' · CLASSIFIED'
        : content.status==='final'?'':' · PENDING';

      text.append(
        el('small','',
          `CHALLENGE ${String(i+1).padStart(2,'0')}${status}`
        ),
        el('strong','',g)
      );

      a.append(text,el('span','arrow','›'));
      list.append(a);
    });

    p.append(list);

  }else if(view==='game'&&cat&&/^[1-5]$/.test(route[2]||'')){
    const game=cat.games[Number(route[2])-1];
    const p=$('game');
    const content=GAME_CONTENT[cat.id]?.[route[2]]||{};
    const locked=isLocked(content);

    heading(
      p,'#category/'+cat.id,'← '+cat.name,
      cat.name.toUpperCase()+' / CHALLENGE '+route[2],
      game,
      locked
        ? content.preview||'Classified challenge'
        : content.status==='final'
          ? 'Challenge instructions'
          : 'Challenge details pending'
    );

    if(locked){
      if(content.reward){
        p.append(el('p','muted',content.reward));
      }
      p.append(classifiedPanel(content));
      updateDecryptCountdown();

    }else{
      const panel=el('div','panel');

      panel.append(
        el('h2','','Location'),
        el('p',content.location?'':'draft',
          content.location||'Room assignment pending confirmation.'
        ),
        el('h2','','Rules and coin rewards')
      );

      if(content.rules?.length){
        for(const rule of content.rules){
          panel.append(el('p','',rule));
        }
      }else{
        panel.append(el('p','draft',
          'Final rules, safety instructions, scoring, retry policy and claim procedure are not yet published.'
        ));
      }

      appendChallengeExtras(panel,content);

      if(!content.hideFaq && content.faq?.length){
        panel.append(el('h2','','Questions and clarifications'));
  
        if(content.faq?.length){
          for(const item of content.faq){
            panel.append(
              el('h3','',item.question),
              el('p','',item.answer)
            );
          }
        }else{
          panel.append(el('p','muted',
            'A player-focused FAQ will be added after the rules are finalized.'
          ));
        }
  
      }

      p.append(panel);
    }

  }else if(view==='escape'){
    setEscapeMode(route[1]==='team');
  }else if(!['home','briefing','directory'].includes(view)){
    view='home';
  }

  document.querySelectorAll('.view').forEach(
    v=>v.hidden=v.id!==view
  );

  document.title=(
    view==='home'
      ? 'Human Survival Network'
      : $(view).querySelector('h1').textContent
  )+' | Andy’s 39th Birthday';

  window.scrollTo(0,0);
}
window.addEventListener('hashchange',()=>{if(location.hash==='#main')return;render();$('main').focus({preventScroll:true});});tick();
render();
monitorUnlock();

setInterval(()=>{
  tick();
  monitorUnlock();
},250);
