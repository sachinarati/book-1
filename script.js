const chapters = {
  1: {title:"The People Who Made Room",theme:"FAMILY · GRATITUDE",description:"A reflection on the quiet acts of care that make another person's future possible. The chapter looks back at the ordinary things children may only understand later: the lunch packed, the fee paid, the promise kept, and the time someone quietly set aside.",question:"Who helped make room for the life you are living today? What do you understand differently now?"},
  2: {title:"Love Without a Receipt",theme:"LOVE · TRUST · DISTANCE",description:"Love at its best does not keep a record of favours. This chapter considers the support that allows someone to grow, the challenge of caring across distance, and the danger of turning sacrifice into a debt that must be repaid through achievement.",question:"Is there a kindness you have been treating as a debt rather than something to carry forward?"},
  3: {title:"The Courage to Let Someone Go",theme:"COURAGE · FAMILY · DISTANCE",description:"Leaving home takes courage; allowing someone you love to leave takes courage too. This reflection explores how care changes shape when people live apart, and how honest, sustainable connection can make distance less lonely.",question:"What does staying connected look like when the people you love are far away?"},
  4: {title:"Dreams Do Not Always Follow Straight Lines",theme:"GROWTH · CHANGE · RESILIENCE",description:"Life rarely follows the neat sequence we imagined. Exams, courses, jobs and plans can change. This chapter makes room for disappointment while asking a more useful question: what is the next honest step?",question:"Which changed plan might be asking you to choose a new route rather than give up?"},
  5: {title:"Failure Is Not a Final Name",theme:"RESILIENCE · LEARNING",description:"A result can tell us something about preparation, timing or fit; it cannot tell us everything about a person's value. This chapter encourages honest learning from setbacks without turning one difficult result into a permanent identity.",question:"Which setback have you mistaken for your identity, and what can it teach you?"},
  6: {title:"The Work of Forgiving Yourself",theme:"GROWTH · RESPONSIBILITY",description:"Self-forgiveness is not pretending nothing happened. It means accepting responsibility, making amends where possible, learning from the past and refusing to turn regret into endless punishment.",question:"What would taking responsibility without being cruel to yourself look like?"},
  7: {title:"The Quiet Work of Starting Again",theme:"COURAGE · SMALL STEPS",description:"Starting again often looks ordinary: opening a book, sending one email, asking one question or trying a smaller step. This chapter is about the repeated actions that make tomorrow a little more possible.",question:"What small action could make tomorrow a little more possible?"},
  8: {title:"Courage Has an Ordinary Face",theme:"COURAGE · LIFE ABROAD",description:"Courage is often quieter than we imagine. It can mean speaking in a language we are still learning, asking for directions, admitting confusion or allowing ourselves to be beginners in an unfamiliar place.",question:"Where could you let yourself be a beginner instead of trying to appear perfect?"},
  9: {title:"The Education of Being Alone",theme:"INDEPENDENCE · CONNECTION",description:"Being alone is not the same as being abandoned. Living independently teaches practical care and emotional honesty, while also reminding us that independence does not mean needing nobody.",question:"What helps a place feel like home, and who helps you feel connected?"},
  10: {title:"Gratitude Without Guilt",theme:"GRATITUDE · FREEDOM",description:"Gratitude should make life larger, not smaller. This chapter explores how to honour support and remember kindness without living in fear of disappointing other people's expectations.",question:"How could you turn a feeling of obligation into gratitude, honesty or care?"},
  11: {title:"Success Must Leave Room for Life",theme:"AMBITION · BALANCE",description:"Ambition can give direction, but it becomes dangerous when every part of life is measured by achievement. This reflection asks us to leave room for health, friendship, rest, affection and time that does not need to prove anything.",question:"If nobody could see your next achievement, would it still matter to you?"},
  12: {title:"Do Not Borrow Another Person's Clock",theme:"PERSPECTIVE · COMPARISON",description:"Other people's milestones can make us feel late, even when we cannot see the full road they travelled. This chapter invites readers to recognise different starting points and measure progress in their actual circumstances.",question:"What would meaningful progress look like in your real circumstances this month?"},
  13: {title:"The Strength to Ask",theme:"COURAGE · LEARNING",description:"Asking for help is not handing over responsibility. It is a way to make effort more effective, learn what we do not yet know and help others grow without making them feel small.",question:"What is one question you have been avoiding because you want to appear capable?"},
  14: {title:"Kindness Leaves an Echo",theme:"KINDNESS · RESPECT",description:"Small acts of kindness can stay with someone long after the moment has passed. This chapter explores listening, explaining without humiliation, correcting respectfully and keeping boundaries without becoming hard.",question:"Whose day could you make a little easier with one small act of kindness?"},
  15: {title:"Small Duties, Large Love",theme:"FAMILY · EVERYDAY CARE",description:"Love is tested in small duties: cooking, cleaning, listening, remembering and sharing responsibility. This reflection considers the everyday work that makes a home and relationships safer and fairer.",question:"What ordinary responsibility could you take on to make life lighter for someone you love?"},
  16: {title:"What We Pass Forward",theme:"LEGACY · CARE",description:"Legacy is not only a name, business, book or award. It is also carried in habits: patience, encouragement, keeping promises and choosing what not to pass forward to the next generation.",question:"What did you receive that you want to pass on, and what would you prefer to leave behind?"},
  17: {title:"Keep Becoming",theme:"GROWTH · BEGINNING AGAIN",description:"There is no final day when a person has learned everything worth knowing. This closing reflection brings together the book's themes: receive love, learn from what goes wrong, take responsibility and continue with greater understanding.",question:"What is one way you can become a little more thoughtful with the lives you touch?"}
};

const filters = [...document.querySelectorAll('.filter-button')];
const cards = [...document.querySelectorAll('.chapter-card')];
const searchInput = document.getElementById('chapter-search');
const noResults = document.getElementById('no-results');
let currentFilter = 'all';
function filterChapters(){
  const query = (searchInput.value || '').trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const chapter = chapters[card.dataset.chapter];
    const text = `${chapter.title} ${chapter.theme} ${card.innerText}`.toLowerCase();
    const tags = card.dataset.tags.split(' ');
    const matchesFilter = currentFilter === 'all' || tags.includes(currentFilter);
    const matchesQuery = !query || text.includes(query) || String(card.dataset.chapter).includes(query);
    const show = matchesFilter && matchesQuery;
    card.hidden = !show;
    if(show) visible++;
  });
  noResults.hidden = visible !== 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter;
  filters.forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
  filterChapters();
}));
searchInput.addEventListener('input', filterChapters);

const dialog = document.getElementById('chapter-dialog');
const closeDialog = () => dialog.close();
cards.forEach(card => card.addEventListener('click', () => {
  const chapter = chapters[card.dataset.chapter];
  document.getElementById('dialog-kicker').textContent = `CHAPTER ${String(card.dataset.chapter).padStart(2,'0')}`;
  document.getElementById('dialog-title').textContent = chapter.title;
  document.getElementById('dialog-theme').textContent = chapter.theme;
  document.getElementById('dialog-description').textContent = chapter.description;
  document.getElementById('dialog-question').textContent = chapter.question;
  if(typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open','');
}));
document.querySelector('.dialog-close').addEventListener('click', closeDialog);
dialog.addEventListener('click', event => { if(event.target === dialog) closeDialog(); });

const quotes = [
  {text:'“A failed attempt is information, not a permanent name.”',source:'CHAPTER 05 · FAILURE IS NOT A FINAL NAME'},
  {text:'“The next beginning does not have to be impressive. It only has to be real.”',source:'CHAPTER 07 · THE QUIET WORK OF STARTING AGAIN'},
  {text:'“A clock is useful for keeping appointments. It is a poor tool for measuring human worth.”',source:'CHAPTER 12 · DO NOT BORROW ANOTHER PERSON’S CLOCK'},
  {text:'“Be grateful, but do not be afraid to live. Be ambitious, but do not forget to be present.”',source:'CHAPTER 17 · KEEP BECOMING'},
  {text:'“Independence is not the absence of help. It is the ability to use help wisely and continue growing.”',source:'CHAPTER 13 · THE STRENGTH TO ASK'},
  {text:'“Love does not require one person to disappear so another can be comfortable.”',source:'CHAPTER 15 · SMALL DUTIES, LARGE LOVE'}
];
let quoteIndex = 0;
document.getElementById('next-quote').addEventListener('click', () => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  const quoteText = document.getElementById('quote-text');
  quoteText.style.opacity = '0';
  window.setTimeout(() => {
    quoteText.textContent = quotes[quoteIndex].text;
    document.getElementById('quote-source').textContent = quotes[quoteIndex].source;
    quoteText.style.opacity = '1';
  }, 170);
});

const kindleMarkets = new Set(['us','uk','de','fr','es','it','nl','jp','br','ca','mx','au','in']);
const paperbackMarkets = new Set(['us','uk','de','fr','es','it','nl','pl','se','be','ie','jp','ca','au']);
const marketNames = {us:'Amazon United States',uk:'Amazon United Kingdom',de:'Amazon Germany',fr:'Amazon France',es:'Amazon Spain',it:'Amazon Italy',nl:'Amazon Netherlands',br:'Amazon Brazil',ca:'Amazon Canada',mx:'Amazon Mexico',au:'Amazon Australia',in:'Amazon India',jp:'Amazon Japan',pl:'Amazon Poland',se:'Amazon Sweden',be:'Amazon Belgium',ie:'Amazon Ireland'};
const kindleAsin = 'B0HVXRNRT2';
const paperbackAsin = 'B0HVXYV6QZ';
const marketSelect = document.getElementById('marketplace');
function setEditionLink(id, asin, isAvailable, label, statusId){
  const link = document.getElementById(id);
  const status = document.getElementById(statusId);
  if(isAvailable){
    link.href = `https://kdp.amazon.com/amazon-dp-action/${marketSelect.value}/dualbookshelf.marketplacelink/${asin}`;
    link.removeAttribute('aria-disabled');
    link.tabIndex = 0;
    status.textContent = `Available through ${marketNames[marketSelect.value]}`;
    link.innerHTML = `${label} <span aria-hidden="true">↗</span>`;
  }else{
    link.href = '#buy';
    link.setAttribute('aria-disabled','true');
    link.tabIndex = -1;
    status.textContent = 'Not currently listed for this marketplace';
    link.textContent = 'Not available here';
  }
}
function updateMarketplace(){
  const market = marketSelect.value;
  setEditionLink('kindle-link',kindleAsin,kindleMarkets.has(market),'Buy Kindle','kindle-status');
  setEditionLink('paper-link',paperbackAsin,paperbackMarkets.has(market),'Buy paperback','paper-status');
  const note = document.getElementById('marketplace-note');
  note.textContent = `You'll continue to ${marketNames[market]} to view current price, availability and delivery details.`;
}
marketSelect.addEventListener('change',updateMarketplace);
updateMarketplace();

document.getElementById('current-year').textContent = new Date().getFullYear();
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.getElementById('main-nav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false');
}));
