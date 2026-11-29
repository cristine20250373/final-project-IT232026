'use strict';
/* ===================== 1. CONTENT DATA ===================== */
// Story row: [id, title, reference, category, level, emoji, description, verseRef, verseText(KJV), story, characters, lesson, reflection]
const STORY_ROWS = [
['creation','Creation','Genesis 1–2','Old Testament','Beginner','🌍','God creates the heavens, earth, and everything in them.','Genesis 1:1','In the beginning God created the heaven and the earth.','God spoke and light appeared. Over six days He made sky, seas, land, plants, sun, moon, stars, animals, and finally people in His own image. On the seventh day He rested and blessed it.','God, Adam, Eve','God made everything and calls His creation good.','What part of creation makes you thankful?'],
['adam-eve','Adam and Eve','Genesis 2–3','Old Testament','Beginner','🍎','The first people choose to disobey God in the garden.','Genesis 3:9','And the LORD God called unto Adam, and said unto him, Where art thou?','God placed Adam and Eve in Eden and told them not to eat from one tree. A serpent tempted Eve, and both ate. They hid in shame, yet God still sought them and promised that one day evil would be defeated.','Adam, Eve, the serpent, God','Disobedience breaks trust, but God keeps seeking us with grace.','Why do you think we hide when we do wrong?'],
['noah','Noah\'s Ark','Genesis 6–9','Old Testament','Beginner','🚢','Noah obeys God and builds an ark before the great flood.','Genesis 6:8','But Noah found grace in the eyes of the LORD.','The world had become full of violence, but Noah walked with God. God told him to build a huge ark. Noah, his family, and pairs of animals entered, and rain fell for forty days. When the waters dried, God set a rainbow as a promise.','Noah, his family, God','Obeying God, even when it is hard, protects us and shows faith.','What would be hardest about building the ark?'],
['abraham','Abraham and Isaac','Genesis 22','Old Testament','Intermediate','⛰️','Abraham\'s faith is tested on Mount Moriah.','Genesis 22:8','My son, God will provide himself a lamb for a burnt offering','God asked Abraham to offer his son Isaac, whom he loved. Abraham obeyed and trusted God. At the last moment an angel stopped him, and a ram was provided instead.','Abraham, Isaac, an angel','God provides, and trusting Him is worth more than anything we hold dear.','What do you find hard to trust God with?'],
['jacob-esau','Jacob and Esau','Genesis 25–33','Old Testament','Intermediate','🥣','Twin brothers quarrel over birthright and blessing, then reconcile.','Genesis 33:4','And Esau ran to meet him, and embraced him','Esau sold his birthright to Jacob for a bowl of stew, and Jacob later tricked their father into giving him the blessing. Jacob fled, but years later returned in fear. Esau ran to hug him and forgave him.','Jacob, Esau, Isaac, Rebekah','Deceit hurts families, but forgiveness restores them.','Who might you need to forgive?'],
['joseph','Joseph and His Brothers','Genesis 37–50','Old Testament','Intermediate','🧥','Sold into slavery by his brothers, Joseph rises to rule Egypt.','Genesis 50:20','But as for you, ye thought evil against me; but God meant it unto good','Jealous brothers sold Joseph to traders. In Egypt he was jailed unfairly, yet God helped him explain Pharaoh\'s dreams, and he became ruler. When famine came, he forgave his brothers and saved his family.','Joseph, Jacob, his brothers, Pharaoh','God can bring good out of the hardest situations.','How can a bad time become a blessing?'],
['moses','Moses and the Exodus','Exodus 1–14','Old Testament','Intermediate','🌊','God frees Israel from slavery in Egypt.','Exodus 14:13','Fear ye not, stand still, and see the salvation of the LORD','God called Moses from a burning bush to lead Israel out of slavery. After ten plagues Pharaoh let them go, then chased them. God parted the Red Sea so Israel crossed on dry ground.','Moses, Aaron, Pharaoh','God hears the oppressed and rescues His people.','When have you felt stuck, with no way out?'],
['commandments','The Ten Commandments','Exodus 19–20','Old Testament','Intermediate','📜','God gives Israel His law at Mount Sinai.','Exodus 20:3','Thou shalt have no other gods before me.','At Mount Sinai God gave Moses ten commandments about loving God and loving others. They include honoring parents, telling the truth, and not stealing or killing.','Moses, Israel, God','God\'s rules guide us to love Him and others well.','Which commandment is hardest to keep today?'],
['joshua','Joshua and Jericho','Joshua 6','Old Testament','Intermediate','🎺','The walls of Jericho fall after Israel\'s obedient march.','Joshua 1:9','Be strong and of a good courage; be not afraid','God told Joshua to march around Jericho once a day for six days, and seven times on the seventh. Priests blew trumpets, the people shouted, and the walls fell.','Joshua, the priests, Rahab','Obeying God\'s plan, even when it seems strange, brings victory.','When is it hard to follow instructions you don\'t understand?'],
['david','David and Goliath','1 Samuel 17','Old Testament','Beginner','🪨','A shepherd boy defeats a giant by trusting God.','1 Samuel 17:47','for the battle is the LORD\'S','Goliath mocked Israel\'s army for forty days. Young David volunteered, refusing armor. With a sling and a stone, trusting God, he struck Goliath down.','David, Goliath, King Saul','With God, we can face giants that seem too big.','What giant are you facing?'],
['daniel','Daniel in the Lion\'s Den','Daniel 6','Old Testament','Beginner','🦁','Daniel keeps praying to God and is rescued from lions.','Daniel 6:22','My God hath sent his angel, and hath shut the lions\' mouths','Jealous officials tricked King Darius into banning prayer to anyone but him. Daniel kept praying three times a day. He was thrown to the lions, but God sent an angel and he was unharmed.','Daniel, King Darius, the lions','Stay faithful to God even when it is costly.','How can you stay faithful when others disagree?'],
['jonah','Jonah and the Great Fish','Jonah 1–4','Old Testament','Beginner','🐋','Jonah runs from God\'s call and is swallowed by a great fish.','Jonah 2:9','Salvation is of the LORD.','God told Jonah to warn Nineveh, but he boarded a ship to flee. A storm came, and he was thrown overboard and swallowed by a great fish. After praying, he obeyed, and Nineveh repented.','Jonah, sailors, the people of Nineveh','You cannot run from God, and His mercy reaches everyone.','Is there something God is asking you to do?'],
['esther','Esther and the King','Esther 4–8','Old Testament','Intermediate','👑','Queen Esther risks her life to save her people.','Esther 4:14','who knoweth whether thou art come to the kingdom for such a time as this?','Haman plotted to destroy the Jews. Esther, the queen, was urged by Mordecai to speak up. She fasted, approached the king uninvited, and exposed the plot, saving her people.','Esther, Mordecai, King Xerxes, Haman','Courage and timing matter: you may be placed where you are for a purpose.','Where might you be placed for a reason?'],
['birth','The Birth of Jesus','Luke 2','New Testament','Beginner','⭐','Jesus is born in Bethlehem and angels announce Him to shepherds.','Luke 2:11','For unto you is born this day in the city of David a Saviour, which is Christ the Lord.','Mary and Joseph traveled to Bethlehem, where Jesus was born and laid in a manger. Angels told nearby shepherds, who hurried to worship Him.','Mary, Joseph, shepherds, angels','God came near to us as a humble baby.','Why do you think God chose shepherds to hear first?'],
['baptism','The Baptism of Jesus','Matthew 3','New Testament','Beginner','🕊️','John baptizes Jesus and God speaks from heaven.','Matthew 3:17','This is my beloved Son, in whom I am well pleased.','Jesus came to John at the Jordan River to be baptized. As He came up, the Spirit descended like a dove and the Father spoke His approval.','Jesus, John the Baptist','Jesus began His ministry in obedience, with the Father\'s love.','What does it mean to be loved by God?'],
['disciples','Jesus Calls His Disciples','Matthew 4; Luke 5','New Testament','Beginner','🎣','Jesus invites fishermen to follow Him.','Matthew 4:19','Follow me, and I will make you fishers of men.','Jesus found Simon, Andrew, James, and John fishing. After a miraculous catch of fish, He called them to follow Him, and they left their nets.','Jesus, Peter, Andrew, James, John','Following Jesus means answering His call with trust.','What might you have to leave behind to follow Him?'],
['storm','Jesus Calms the Storm','Mark 4:35–41','New Testament','Beginner','⛵','Jesus commands a storm to stop and shows His power.','Mark 4:39','Peace, be still.','A fierce storm struck the boat while Jesus slept. Terrified, the disciples woke Him. He spoke to the wind and sea, and there was a great calm.','Jesus, the disciples','Jesus is with us in life\'s storms and has power over them.','What storm do you need Jesus to calm?'],
['feeding','Feeding the 5,000','John 6:1–14','New Testament','Beginner','🍞','Jesus feeds a huge crowd with a boy\'s small lunch.','John 6:35','I am the bread of life','A great crowd followed Jesus and grew hungry. A boy offered five loaves and two fish. Jesus gave thanks, and everyone ate until full with twelve baskets left.','Jesus, a boy, the disciples','God can do great things with what we offer.','What small thing can you give to God?'],
['crucifixion','The Crucifixion of Jesus','Luke 23; John 19','New Testament','Intermediate','✝️','Jesus gives His life on the cross for the world.','John 3:16','For God so loved the world, that he gave his only begotten Son','Jesus was arrested, tried, and sentenced to die. He was crucified between two criminals and prayed for those who hurt Him. He died and was laid in a tomb.','Jesus, Pilate, Mary, the soldiers','Jesus gave His life out of love to bring us forgiveness.','What does His sacrifice mean to you?'],
['resurrection','The Resurrection of Jesus','Luke 24; John 20','New Testament','Intermediate','🌅','Jesus rises from the dead on the third day.','Luke 24:6','He is not here, but is risen','On Sunday morning, women found the tomb empty, and angels told them Jesus had risen. Jesus appeared to His disciples, who were filled with joy and hope.','Mary Magdalene, Peter, Thomas, Jesus','Jesus conquered death, giving us living hope.','How does the resurrection give you hope?'],
['samaritan','The Good Samaritan','Luke 10:25–37','Parables','Beginner','🤝','A stranger shows true compassion to a wounded man.','Luke 10:37','Go, and do thou likewise.','A man was robbed and left half dead. A priest and a Levite passed by, but a Samaritan stopped, bandaged him, and paid for his care. Jesus said we should show mercy like him.','The traveler, the Samaritan, a priest, a Levite','Our neighbor is anyone who needs help.','Who is a neighbor you can help today?'],
['prodigal','The Prodigal Son','Luke 15:11–32','Parables','Beginner','🏠','A son wastes his inheritance but is welcomed home by his father.','Luke 15:24','For this my son was dead, and is alive again; he was lost, and is found.','A younger son took his inheritance and wasted it. Hungry, he returned, expecting to be a servant. His father ran to embrace him and threw a feast.','The father, younger son, older son','God welcomes us home with open arms when we return.','Why was the older brother upset?'],
['lost-sheep','The Lost Sheep','Luke 15:1–7','Parables','Beginner','🐑','A shepherd leaves ninety-nine sheep to find one that is lost.','Luke 15:6','Rejoice with me; for I have found my sheep which was lost.','A shepherd had one hundred sheep, and one wandered off. He left the others to search until he found it, carried it home, and invited friends to celebrate.','The shepherd, the sheep','Every person matters to God.','How does it feel to be sought after?'],
['sower','The Parable of the Sower','Luke 8:4–15','Parables','Intermediate','🌱','Seeds fall on different soils, showing how people receive God\'s word.','Luke 8:8','He that hath ears to hear, let him hear.','A farmer scattered seed. Some fell on the path, some on rocks, some among thorns, and some on good soil, which produced a great crop. Jesus explained that the seed is God\'s word.','The sower, the seed, the soils','Receive God\'s word with an open heart and let it grow.','What kind of soil is your heart today?']
];
const HEROES = ['moses','joshua','david','daniel','esther','joseph'];
const BASE_STORIES = STORY_ROWS.map(r => ({ id:r[0], title:r[1], ref:r[2], cat:r[3], level:r[4], emoji:r[5], desc:r[6], verseRef:r[7], verse:r[8], text:r[9], chars:r[10], lesson:r[11], reflect:r[12] }));

// Quiz row: [question, [4 options], correctIndex]
const BASE_QUIZZES = {
  noah:[['What did God tell Noah to build?',['A tower','An ark','A temple','A wall'],1],['How long did it rain?',['7 days','40 days','100 days','3 days'],1],['What did God place in the sky as a promise?',['A star','A rainbow','A cloud','A dove'],1],['Who went into the ark with Noah?',['His family and pairs of animals','Only animals','His neighbors','Angels'],0],['Noah found ___ in the eyes of the LORD.',['Wealth','Grace','Fame','Power'],1]],
  david:[['What was David\'s job as a boy?',['Fisherman','Shepherd','Soldier','Carpenter'],1],['Who was the giant?',['Goliath','Samson','Haman','Pharaoh'],0],['What weapon did David use?',['Sword','Spear','Sling and stone','Bow'],2],['Who was king of Israel at the time?',['Saul','Solomon','Herod','Darius'],0],['Whose battle did David say it was?',['The king\'s','The LORD\'s','His own','Israel\'s army'],1]],
  daniel:[['Which king threw Daniel to the lions?',['Darius','Herod','Nebuchadnezzar','Saul'],0],['Why was Daniel punished?',['He stole','He prayed to God','He ran away','He lied'],1],['Who shut the lions\' mouths?',['A shepherd','An angel','A soldier','The king'],1],['How often did Daniel pray daily?',['Once','Twice','Three times','Never'],2],['What happened to Daniel?',['He was unharmed','He was hurt','He escaped','He was lost'],0]],
  jonah:[['Where did God send Jonah?',['Egypt','Nineveh','Babylon','Rome'],1],['What did Jonah do first?',['Obeyed','Ran away by ship','Hid in a cave','Prayed'],1],['What swallowed Jonah?',['A lion','A great fish','A bear','A whale shark'],1],['How did Nineveh respond?',['They repented','They ignored him','They attacked him','They left'],0],['Where did Jonah pray for help?',['In the fish','On a hill','At the temple','In Nineveh'],0]],
  samaritan:[['Who stopped to help the wounded man?',['A priest','A Levite','A Samaritan','A soldier'],2],['What happened to the man?',['He was robbed','He got lost','He was sick','He fell asleep'],0],['Who passed by without helping?',['Priest and Levite','Two soldiers','Two kings','Fishermen'],0],['What did the Samaritan pay for?',['A horse','His care at an inn','A gift','A boat'],1],['Jesus said, "Go, and do thou ___."',['likewise','quietly','alone','later'],0]]
};
const DAILY_QUESTIONS = [
  ['Who built the ark?',['Moses','Noah','Abraham','Elijah'],1],['Who was swallowed by a great fish?',['Jonah','Peter','Paul','Job'],0],['Where was Jesus born?',['Nazareth','Jerusalem','Bethlehem','Jericho'],2],['How many disciples did Jesus choose?',['7','10','12','40'],2],['Who defeated Goliath?',['Saul','David','Joshua','Samson'],1],['What did God create on the first day?',['Animals','Light','People','Stars'],1],['Who led Israel out of Egypt?',['Moses','Joseph','Aaron','Daniel'],0]
];
const DAILY_VERSES = [['Psalm 119:105','Thy word is a lamp unto my feet, and a light unto my path.'],['Proverbs 3:5','Trust in the LORD with all thine heart; and lean not unto thine own understanding.'],['Philippians 4:13','I can do all things through Christ which strengtheneth me.'],['Psalm 23:1','The LORD is my shepherd; I shall not want.'],['Joshua 1:9','Be strong and of a good courage; be not afraid'],['Matthew 11:28','Come unto me, all ye that labour and are heavy laden, and I will give you rest.']];
const MISSIONS = [
  {id:'m1',title:'Creation Journey',emoji:'🌍',stories:['creation','adam-eve','noah']},
  {id:'m2',title:'Faithful Patriarchs',emoji:'🏜️',stories:['abraham','jacob-esau','joseph']},
  {id:'m3',title:'Journey to Freedom',emoji:'🔥',stories:['moses','commandments','joshua']},
  {id:'m4',title:'Heroes of Faith',emoji:'🛡️',stories:['david','daniel','esther']},
  {id:'m5',title:'Life of Jesus',emoji:'✝️',stories:['birth','storm','feeding','samaritan','prodigal','crucifixion','resurrection']}
];
const LEVELS = [[0,'Faith Seeker'],[50,'Bible Beginner'],[150,'Story Explorer'],[300,'Faithful Learner'],[500,'Scripture Master'],[800,'Bible Champion']];
// Reading modes change colors, layout style, and quiz difficulty (number of questions)
const MODES = {
  explorer:{name:'Little Explorer',emoji:'🧸',qCount:3,desc:'Bright and playful, with shorter 3-question quizzes.'},
  youth:{name:'Youth',emoji:'🎓',qCount:4,desc:'Modern navy and gold, with 4-question quizzes.'},
  scholar:{name:'Scholar',emoji:'📜',qCount:5,desc:'Classic parchment style, with full 5-question quizzes.'}
};
const XP = {story:20, quiz:10, perfect:20, daily:15, mission:50};

/* ===================== 2. STORAGE ===================== */
const STATE_KEY = 'fq_state_v1';
const defaultState = () => ({ name:'Faith Learner', avatar:'🙂', mode:'youth', xp:0, done:{}, quiz:{}, missions:{}, favS:[], favV:[], ms:{}, daily:{}, days:[], perfect:0, hi90:0 });
// Safe localStorage read: falls back to defaults on any error
function load(key, fallback){ try { return Object.assign(fallback(), JSON.parse(localStorage.getItem(key)) || {}); } catch(e){ return fallback(); } }
function save(){ try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch(e){ toast('⚠️ Could not save progress (storage unavailable).'); } }
let state = load(STATE_KEY, defaultState);

/* ===================== 3. HELPERS ===================== */
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today = () => new Date().toLocaleDateString('en-CA');
const stories = () => BASE_STORIES;
const storyById = id => stories().find(s => s.id === id);
const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
// Build a 4-choice question [question, options, correctIndex, explanation]; wrong answers come from other stories
function buildQuestion(text, correct, wrongPool, explanation){
  const wrong = shuffle([...new Set(wrongPool)].filter(w => w && w !== correct)).slice(0,3);
  const options = shuffle([correct, ...wrong]);
  return [text, options, options.indexOf(correct), explanation];
}
// Every story gets a quiz built from its own story data, so quiz content always matches the reading
function generateQuestions(s){
  const others = stories().filter(o => o.id !== s.id);
  const mine = s.chars.split(',').map(c => c.trim()).filter(Boolean);
  const otherChars = others.flatMap(o => o.chars.split(',').map(c => c.trim())).filter(c => !mine.includes(c));
  const hero = mine[Math.floor(Math.random()*mine.length)] || 'God';
  return [
    buildQuestion(`Where is the story of "${s.title}" found in the Bible?`, s.ref, others.map(o=>o.ref), `${s.title} is found in ${s.ref}.`),
    buildQuestion(`Which character is part of "${s.title}"?`, hero, otherChars, `${hero} is one of the key characters: ${s.chars}.`),
    buildQuestion(`What is the main lesson of "${s.title}"?`, s.lesson, others.map(o=>o.lesson), `Lesson to remember: ${s.lesson}`),
    buildQuestion(`Which verse is the key verse of "${s.title}"?`, s.verse, others.map(o=>o.verse), `The key verse is ${s.verseRef}.`),
    buildQuestion(`Which reference is the key verse of "${s.title}"?`, s.verseRef, others.map(o=>o.verseRef), `"${s.verse}" is ${s.verseRef}.`)
  ];
}
// Hand-written quizzes (5 stories) come first, then generated ones; every story has at least 5 questions
const quizFor = id => {
  const s = storyById(id); if (!s) return [];
  const handmade = (BASE_QUIZZES[id] || []).map(q => q.concat(`Lesson to remember: ${s.lesson}`));
  return handmade.concat(generateQuestions(s));
};
function toast(msg){ const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; $('#toasts').appendChild(t); setTimeout(() => t.remove(), 3500); }
function levelInfo(){
  let i = 0; LEVELS.forEach((l, n) => { if (state.xp >= l[0]) i = n; });
  const next = LEVELS[i+1], base = LEVELS[i][0];
  return { num:i+1, name:LEVELS[i][1], next, pct: next ? Math.round((state.xp-base)/(next[0]-base)*100) : 100, need: next ? next[0]-state.xp : 0 };
}
// Streak: count consecutive active days ending today (or yesterday)
function streak(){
  const set = new Set(state.days); let d = new Date(), n = 0;
  if (!set.has(d.toLocaleDateString('en-CA'))) d.setDate(d.getDate()-1);
  while (set.has(d.toLocaleDateString('en-CA'))) { n++; d.setDate(d.getDate()-1); }
  return n;
}
const doneCount = () => Object.keys(state.done).length;

/* ===================== 4. GAME LOGIC ===================== */
const MILESTONES = [
  {id:'starter',icon:'🌟',title:'Story Starter',desc:'Complete your first Bible story.',ok:()=>doneCount()>=1},
  {id:'explorer',icon:'🧭',title:'Story Explorer',desc:'Complete 5 stories.',ok:()=>doneCount()>=5},
  {id:'reader',icon:'📚',title:'Faithful Reader',desc:'Complete 10 stories.',ok:()=>doneCount()>=10},
  {id:'quizchamp',icon:'🧠',title:'Quiz Champion',desc:'Score at least 90% on 5 quizzes.',ok:()=>state.hi90>=5},
  {id:'adventurer',icon:'🗺️',title:'Bible Adventurer',desc:'Complete 3 story missions.',ok:()=>Object.keys(state.missions).length>=3},
  {id:'daily',icon:'🔥',title:'Daily Learner',desc:'Maintain a 3-day streak.',ok:()=>streak()>=3},
  {id:'master',icon:'🏆',title:'Scripture Master',desc:'Complete 20 Bible stories.',ok:()=>doneCount()>=20},
  {id:'perfect',icon:'💯',title:'Perfect Score',desc:'Achieve a perfect quiz score.',ok:()=>state.perfect>=1}
];
function addXP(n, why){ state.xp += n; toast(`+${n} XP · ${why}`); }
function recordActivity(){ if (!state.days.includes(today())) state.days.push(today()); }
// Unlock any achievement/mission whose requirements are now met
function checkProgress(){
  MISSIONS.forEach(m => {
    if (!state.missions[m.id] && m.stories.every(id => state.done[id])) { state.missions[m.id] = today(); addXP(XP.mission, `Mission complete: ${m.title}`); }
  });
  MILESTONES.forEach(m => {
    if (!state.ms[m.id] && m.ok()) { state.ms[m.id] = today(); toast(`🏅 Achievement unlocked: ${m.title}!`); lastUnlocked = m.id; }
  });
}
let lastUnlocked = null;
function completeStory(id){
  if (state.done[id]) return toast('You already earned XP for this story.');
  state.done[id] = today(); recordActivity(); addXP(XP.story, 'Story completed');
  checkProgress(); save(); refresh();
  $('#modalBox').insertAdjacentHTML('afterbegin', '<div class="celebrate">🎉 Story completed! 🎉</div>');
}
function toggleFav(type, key){
  const list = type === 'story' ? state.favS : state.favV, i = list.indexOf(key);
  i >= 0 ? list.splice(i,1) : list.push(key);
  save(); render(); if (current && type==='story') openStory(current);
}

/* ===================== 5. VIEWS ===================== */
const VIEWS = { dashboard:'🏠 Dashboard', library:'📖 Bible Stories', missions:'🧭 Story Missions', daily:'📅 Daily Challenge', milestones:'🏅 Milestones', favorites:'❤️ My Favorites', profile:'👤 User Profile' };
let view = 'dashboard', filter = 'All', query = '', current = null;

function storyCard(s){
  const fav = state.favS.includes(s.id);
  return `<div class="card"><div class="art">${esc(s.emoji||'📖')}</div>
    <div class="row"><span class="tag">${esc(s.cat)}</span><span class="tag">${esc(s.level)}</span>${state.done[s.id]?'<span class="tag">✅ Done</span>':''}</div>
    <h3 style="margin:8px 0 2px">${esc(s.title)}</h3><small>${esc(s.ref)}</small>
    <p style="margin:8px 0">${esc(s.desc)}</p>
    <div class="row"><button class="btn" data-act="read" data-id="${esc(s.id)}">Read Story</button><button class="btn ghost" data-act="fav" data-id="${esc(s.id)}">${fav?'❤️':'🤍'}</button></div></div>`;
}
const bar = pct => `<div class="bar"><i style="width:${pct}%"></i></div>`;

function vDashboard(){
  const L = levelInfo(), v = DAILY_VERSES[new Date().getDate() % DAILY_VERSES.length];
  const next = stories().find(s => !state.done[s.id]) || stories()[0];
  const m = MILESTONES.find(x => !state.ms[x.id]);
  return `<div class="hero"><h1>Welcome back, ${esc(state.name)}!</h1><p>Today's verse</p>
    <div class="verse">“${esc(v[1])}” — ${esc(v[0])} (KJV)</div>
    <button class="btn" data-act="fav-verse" data-ref="${esc(v[0])}" data-text="${esc(v[1])}">❤️ Save verse</button></div>
  <div class="stats">
    <div class="card stat">⭐ XP<b>${state.xp}</b></div><div class="card stat">Level ${L.num}<b style="font-size:1.1rem">${L.name}</b></div>
    <div class="card stat">🔥 Streak<b>${streak()} days</b></div><div class="card stat">📖 Completed<b>${doneCount()}/${stories().length}</b></div></div>
  <div class="card">${bar(L.pct)}<small>${L.next ? `${L.need} XP to ${L.next[1]}` : 'Max level reached!'}</small></div>
  <div class="sec"><h2>Continue Learning</h2></div>${next ? `<div class="grid">${storyCard(next)}</div>` : ''}
  <div class="sec"><h2>Milestone Preview</h2></div>
  ${m ? `<div class="card"><span style="font-size:2rem">${m.icon}</span> <b>${m.title}</b><br>${m.desc}</div>` : '<div class="empty">All milestones unlocked! 🎉</div>'}
  <div class="sec"><h2>Daily Challenge</h2></div>
  <div class="card">${state.daily[today()] ? '✅ Completed today. Come back tomorrow!' : 'A new Bible question is waiting.'} <button class="btn" data-act="nav" data-v="daily">Open</button></div>`;
}
function vLibrary(){
  const filters = ['All','Old Testament','New Testament','Parables','Bible Heroes'];
  const q = query.toLowerCase();
  const list = stories().filter(s => (filter==='All' || s.cat===filter || (filter==='Bible Heroes' && HEROES.includes(s.id)))
    && (!q || [s.title,s.desc,s.ref,s.text,s.chars].join(' ').toLowerCase().includes(q)));
  return `<h2>Bible Story Library</h2><input id="search" placeholder="Search by title or keyword…" value="${esc(query)}" style="margin:14px 0">
    <div class="row" style="margin-bottom:16px">${filters.map(f=>`<button class="pill ${f===filter?'on':''}" data-act="filter" data-f="${f}">${f==='All'?'All Stories':f}</button>`).join('')}</div>
    ${list.length ? `<div class="grid">${list.map(storyCard).join('')}</div>` : '<div class="empty">🔍 No stories match your search.</div>'}`;
}
function vMissions(){
  return `<h2>Story Missions</h2><p style="margin:8px 0 16px">Finish every story in a journey to earn +${XP.mission} XP.</p><div class="grid">${MISSIONS.map(m => {
    const total = m.stories.filter(storyById).length, d = m.stories.filter(id => state.done[id]).length, pct = total ? Math.round(d/total*100) : 0;
    return `<div class="card"><div class="art">${m.emoji}</div><h3>${m.title}</h3>${bar(pct)}<small>${d}/${total} stories ${state.missions[m.id]?'· ✅ Mission complete':''}</small>
      <ul style="margin:10px 0 0 18px">${m.stories.map(id=>{const s=storyById(id);return s?`<li><a href="#" data-act="read" data-id="${id}">${esc(s.title)}</a> ${state.done[id]?'✅':''}</li>`:''}).join('')}</ul></div>`;}).join('')}</div>`;
}
function vDaily(){
  const q = DAILY_QUESTIONS[Math.floor(Date.now()/864e5) % DAILY_QUESTIONS.length], done = state.daily[today()];
  const midnight = new Date(); midnight.setHours(24,0,0,0); const hrs = Math.ceil((midnight-Date.now())/36e5);
  return `<h2>Daily Bible Challenge</h2><div class="card" style="margin-top:14px;max-width:600px"><p><b>${today()}</b> · next challenge in ~${hrs}h</p><h3>${esc(q[0])}</h3>
    ${q[1].map((o,i)=>`<button class="opt" data-act="daily" data-i="${i}" ${done?'disabled':''}>${esc(o)}</button>`).join('')}
    <p id="dailyMsg">${done?'✅ Already completed today. Come back tomorrow!':''}</p></div>`;
}
function vMilestones(){
  return `<h2>Milestones & Achievements</h2><div class="grid" style="margin-top:14px">${MILESTONES.map(m => {
    const got = state.ms[m.id];
    return `<div class="card badge ${got?'':'locked'} ${m.id===lastUnlocked?'new':''}"><div class="ic">${m.icon}</div><h3>${m.title}</h3><p>${m.desc}</p>
      <small>${got ? '🔓 Unlocked ' + got : '🔒 Locked · ' + m.desc}</small></div>`;}).join('')}</div>`;
}
function vFavorites(){
  const fs = state.favS.map(storyById).filter(Boolean);
  return `<h2>My Favorites</h2><div class="sec"><h3>Stories</h3></div>${fs.length?`<div class="grid">${fs.map(storyCard).join('')}</div>`:'<div class="empty">No favorite stories yet. Tap 🤍 on a story.</div>'}
    <div class="sec"><h3>Verses</h3></div>${state.favV.length?state.favV.map((v,i)=>`<div class="card" style="margin-bottom:10px"><div class="verse">“${esc(v.text)}” — ${esc(v.ref)} (KJV)</div><button class="btn red" data-act="rm-verse" data-i="${i}">Remove</button></div>`).join(''):'<div class="empty">No saved verses yet. Save one from the dashboard or a story.</div>'}`;
}
function vProfile(){
  const L = levelInfo(), qs = Object.values(state.quiz), avg = qs.length ? Math.round(qs.reduce((a,q)=>a+q.best,0)/qs.length) : 0;
  const pct = Math.round((Object.keys(state.ms).length/MILESTONES.length)*100);
  return `<h2>User Profile</h2><div class="card" style="margin-top:14px;max-width:560px"><div class="art" style="width:90px;height:90px;margin:auto">${esc(state.avatar)}</div>
    <div class="row" style="margin:12px 0"><input id="pname" value="${esc(state.name)}" maxlength="20"><select id="pavatar">${['🙂','😇','🦁','🕊️','🐑','📖','⭐'].map(a=>`<option ${a===state.avatar?'selected':''}>${a}</option>`).join('')}</select><button class="btn" data-act="save-profile">Save</button></div>
    <p class="err" id="nameErr" style="color:#d2514a;font-weight:600"></p>
    <h3 style="margin:10px 0 6px">Reading Mode</h3><div class="row">${Object.entries(MODES).map(([k,m])=>`<button class="pill ${k===state.mode?'on':''}" data-act="mode" data-m="${k}" title="${esc(m.desc)}">${m.emoji} ${m.name}</button>`).join('')}</div><small>${esc(MODES[state.mode].desc)}</small>
    <p style="margin-top:10px">Level ${L.num}: <b>${L.name}</b> · ${state.xp} XP</p>${bar(L.pct)}
    <p>📖 Stories completed: ${doneCount()} · 🔥 Streak: ${streak()} days</p>
    <p>🧠 Quizzes taken: ${qs.length} · Average best score: ${avg}% · Perfect scores: ${state.perfect}</p>
    <p>🏅 Milestones: ${Object.keys(state.ms).length}/${MILESTONES.length}</p>${bar(pct)}
    <button class="btn red" data-act="reset">Reset all progress</button></div>`;
}
const RENDERERS = { dashboard:vDashboard, library:vLibrary, missions:vMissions, daily:vDaily, milestones:vMilestones, favorites:vFavorites, profile:vProfile };

/* ===================== 6. MODALS: STORY & QUIZ ===================== */
function openModal(html){ $('#modalBox').innerHTML = html; $('#modal').hidden = false; }
function closeModal(){ $('#modal').hidden = true; current = null; }
function openStory(id){
  const s = storyById(id); if (!s) return;
  current = id;
  const isFav = state.favS.includes(id), vFav = state.favV.some(v => v.ref === s.verseRef);
  openModal(`<div class="row" style="justify-content:space-between"><h2>${esc(s.title)}</h2><button class="btn ghost" data-act="close">✕</button></div>
    <small>${esc(s.ref)} · ${esc(s.cat)} · ${esc(s.level)}</small><div class="art" style="margin-top:12px">${esc(s.emoji||'📖')}</div>
    <p><b>Introduction:</b> ${esc(s.desc)}</p><p style="margin:10px 0">${esc(s.text)}</p>
    <p><b>Key characters:</b> ${esc(s.chars||'—')}</p>
    <div class="verse">“${esc(s.verse)}” — ${esc(s.verseRef)} (KJV)</div>
    <button class="btn ghost" data-act="fav-verse" data-ref="${esc(s.verseRef)}" data-text="${esc(s.verse)}">${vFav?'💔 Remove verse':'❤️ Save verse'}</button>
    <p style="margin-top:12px"><b>Lesson learned:</b> ${esc(s.lesson)}</p>${s.reflect?`<p><b>Reflect:</b> ${esc(s.reflect)}</p>`:''}
    <div class="row" style="margin-top:14px"><button class="btn" data-act="complete" data-id="${esc(id)}">${state.done[id]?'✅ Completed':'Mark as Completed'}</button>
    <button class="btn alt" data-act="quiz" data-id="${esc(id)}">Start Quiz</button><button class="btn ghost" data-act="fav" data-id="${esc(id)}">${isFav?'❤️ Favorited':'🤍 Add to Favorites'}</button></div>`);
}
let qz = null; // active quiz state
function startQuiz(id){
  const qs = quizFor(id).slice(0, (MODES[state.mode]||MODES.youth).qCount);
  if (!qs.length) { toast('No quiz available for this story yet.'); return; }
  qz = { id, qs, i:0, score:0, answers:[], locked:false }; renderQuiz();
}
function renderQuiz(){
  const q = qz.qs[qz.i], pct = Math.round(qz.i/qz.qs.length*100);
  openModal(`<h3>${esc(storyById(qz.id).title)} Quiz</h3>${bar(pct)}<small>Question ${qz.i+1} of ${qz.qs.length} · Score ${qz.score}</small>
    <h3 style="margin:12px 0">${esc(q[0])}</h3>${q[1].map((o,i)=>`<button class="opt" data-act="answer" data-i="${i}">${esc(o)}</button>`).join('')}
    <p id="fb"></p><div class="row"><button class="btn" id="nextQ" data-act="next" hidden>${qz.i+1===qz.qs.length?'See Results':'Next Question'}</button><button class="btn ghost" data-act="close">Quit</button></div>`);
}
function answerQuiz(i){
  if (qz.locked) return; qz.locked = true;
  const q = qz.qs[qz.i], ok = i === q[2]; if (ok) qz.score++; qz.answers.push(ok);
  document.querySelectorAll('.opt').forEach((b,n)=>{ b.disabled = true; if (n===q[2]) b.classList.add('right'); else if (n===i) b.classList.add('wrong'); });
  $('#fb').textContent = (ok ? '✅ Correct! ' : `❌ Not quite. The answer is: ${q[1][q[2]]}. `) + (q[3] || '');
  $('#nextQ').hidden = false;
}
function nextQuiz(){ qz.locked = false; qz.i++; qz.i < qz.qs.length ? renderQuiz() : finishQuiz(); }
function finishQuiz(){
  const pct = Math.round(qz.score/qz.qs.length*100), prev = state.quiz[qz.id], first = !prev;
  state.quiz[qz.id] = { best: Math.max(pct, prev?prev.best:0), last:pct, attempts:(prev?prev.attempts:0)+1 };
  recordActivity();
  if (first) { addXP(XP.quiz, 'Quiz completed'); }   // quiz XP once per story to stop farming
  if (pct === 100) { if (!state.perfectQ) state.perfectQ = {}; if (!state.perfectQ[qz.id]) { state.perfectQ[qz.id] = 1; state.perfect++; addXP(XP.perfect, 'Perfect score bonus!'); } }
  if (pct >= 90 && !(prev && prev.best >= 90)) state.hi90++;
  checkProgress(); save(); refresh();
  openModal(`<div class="score">${pct >= 80 ? '🎉' : '📖'} ${qz.score}/${qz.qs.length}</div><h2 style="text-align:center">${pct}%</h2>
    <p style="text-align:center">${qz.score} correct · ${qz.qs.length-qz.score} incorrect</p>
    <p style="text-align:center">${qz.answers.map(a=>a?'✅':'❌').join(' ')}</p>
    <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" data-act="quiz" data-id="${esc(qz.id)}">Restart Quiz</button><button class="btn ghost" data-act="close">Close</button></div>`);
}

/* ===================== 7. RENDER & EVENTS ===================== */
function render(){
  document.body.dataset.theme = state.mode || 'youth';
  $('#nav').innerHTML = Object.entries(VIEWS).map(([k,l])=>`<button class="${k===view?'on':''}" data-act="nav" data-v="${k}">${l}</button>`).join('');
  $('#topXp').textContent = `⭐ ${state.xp} XP · Lv ${levelInfo().num}`;
  $('#main').innerHTML = RENDERERS[view]();
}
function refresh(){ render(); }
function go(v){ view = v; $('#sidebar').classList.remove('open'); $('#overlay').classList.remove('open'); render(); window.scrollTo(0,0); }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  if (el.tagName === 'A') e.preventDefault();
  const d = el.dataset;
  switch (d.act) {
    case 'nav': go(d.v); break;
    case 'filter': filter = d.f; render(); break;
    case 'read': openStory(d.id); break;
    case 'fav': toggleFav('story', d.id); break;
    case 'fav-verse': {
      const i = state.favV.findIndex(v => v.ref === d.ref);
      i >= 0 ? state.favV.splice(i,1) : state.favV.push({ref:d.ref, text:d.text});
      toast(i>=0 ? 'Verse removed' : 'Verse saved ❤️'); save(); render(); if (current) openStory(current); break; }
    case 'rm-verse': state.favV.splice(+d.i,1); save(); render(); break;
    case 'complete': completeStory(d.id); break;
    case 'quiz': startQuiz(d.id); break;
    case 'answer': answerQuiz(+d.i); break;
    case 'next': nextQuiz(); break;
    case 'close': closeModal(); break;
    case 'daily': {
      const q = DAILY_QUESTIONS[Math.floor(Date.now()/864e5) % DAILY_QUESTIONS.length];
      if (state.daily[today()]) return;
      if (+d.i === q[2]) { state.daily[today()] = true; recordActivity(); addXP(XP.daily,'Daily challenge'); checkProgress(); save(); render(); toast('✅ Correct!'); }
      else { $('#dailyMsg').textContent = '❌ Not quite. Try another answer!'; el.disabled = true; }
      break; }
    case 'mode': state.mode = d.m; save(); render(); toast(`${MODES[d.m].name} mode on`); break;
    case 'save-profile': {
      // Client-side validation for the username
      const v = $('#pname').value.trim(), err = $('#nameErr');
      if (!v) { err.textContent = 'Name cannot be empty.'; break; }
      if (v.length < 2) { err.textContent = 'Name must be at least 2 characters.'; break; }
      if (!/^[A-Za-z0-9 ]+$/.test(v)) { err.textContent = 'Use only letters, numbers, and spaces.'; break; }
      state.name = v; state.avatar = $('#pavatar').value; save(); render(); toast('Profile saved'); break; }
    case 'reset': if (confirm('Reset all progress? This cannot be undone.')) { state = defaultState(); save(); render(); } break;
  }
});
document.addEventListener('input', e => { if (e.target.id === 'search') { query = e.target.value; const pos = e.target.selectionStart; render(); const s = $('#search'); s.focus(); s.setSelectionRange(pos,pos); } });
$('#menuBtn').onclick = () => { $('#sidebar').classList.toggle('open'); $('#overlay').classList.toggle('open'); };
$('#overlay').onclick = () => { $('#sidebar').classList.remove('open'); $('#overlay').classList.remove('open'); };
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
render();