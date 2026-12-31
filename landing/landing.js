// The button that follows on a phone: hidden while the store badges can be seen, and straight to the store of this phone.
const button = document.querySelector('.float');
const [apple, google] = document.querySelectorAll('.hero .stores a');
if (/iPhone|iPad/.test(navigator.userAgent)) button.href = apple.href;
else if (/Android/.test(navigator.userAgent)) button.href = google.href;
const seen = new Set();
const watch = new IntersectionObserver(entries => {
  for (const e of entries) e.isIntersecting ? seen.add(e.target) : seen.delete(e.target);
  button.classList.toggle('show', !seen.size);
});
document.querySelectorAll('.hero, .end, footer').forEach(e => watch.observe(e));

// The conversation in the first screen, in the order of the app: dots while somebody speaks, the words that were heard, the translation.
const talk = document.querySelector('.talk');
const turns = [...talk.querySelectorAll('.turn')], wait = talk.querySelector('.wait');
const speakers = { them: document.querySelector('.hero .duo .them'), me: document.querySelector('.hero .duo .me') };
const sleep = s => new Promise(done => setTimeout(done, s * 1000));
let visible = true, wake = () => {};
new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }).observe(talk.closest('.card'));
const pause = async s => { await sleep(s); if (!visible) await new Promise(go => wake = go); };

async function turn(t, spoken) {
  const speaker = speakers[t.classList.contains('them') ? 'them' : 'me'];
  if (!spoken) {
    speaker.classList.add('speaks');
    wait.classList.add('on');
    await pause(1.2);
  }
  speaker.classList.remove('speaks');
  wait.classList.remove('on');
  t.classList.replace('next', 'new');
  await pause(.8);
  t.classList.remove('new');
  await pause(1);
}

async function play() {
  for (let first = true; ; first = false) {
    turns.forEach(t => t.classList.add('next'));
    talk.classList.add('ready');
    await sleep(.05);
    talk.classList.remove('over');
    for (const t of turns) await turn(t, first && t === turns[0]);  // the page opens on a translation, not on an empty screen
    await pause(2.5);
    talk.classList.add('over');
    await sleep(.45);
  }
}
play();
