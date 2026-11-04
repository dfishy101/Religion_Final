const acts = (range) => `https://www.biblegateway.com/passage/?search=${encodeURIComponent(range)}&version=NRSVUE`;

const scenes = {
  start: {
    step: 0, chapter: 'Before the journey', title: 'The road begins in Jerusalem',
    text: [
      'In Acts, Saul first appears as a young man who approves of Stephen’s death. As hostility grows, Saul searches for followers of Jesus and helps have them arrested. This story begins before he is known as Paul the apostle.',
      'You are a traveler moving through the story. At each turning point, choose which detail to follow.',
      'Lloyd D. Newell reads Paul’s encounter on the Damascus road as the start of a changed life, while emphasizing that change continues over time. The game uses that as a theological lens, alongside Acts’ own account.'
    ], passage: 'Acts 7:58–8:3', question: 'Begin with the moment that changes the direction of the story.',
    research: [{ author: 'Lloyd D. Newell', title: '“Walk in Newness of Life”', href: 'https://speeches.byu.edu/talks/lloyd-d-newell/walk-in-newness-of-life/' }],
    choices: [{ label: 'Follow Saul toward Damascus', next: 'persecution' }]
  },
  persecution: {
    step: 1, chapter: 'A changed direction', title: 'A light on the road',
    text: ['On the way to Damascus, Saul is surrounded by a light and hears Jesus address him. He falls to the ground. When he gets up, he cannot see; his companions lead him into the city. Acts describes blindness, not loss of speech.'],
    passage: 'Acts 9:1–9', question: 'Whose experience do you want to notice first?',
    choices: [
      { label: 'Saul has to depend on his companions', next: 'blindness' },
      { label: 'The companions hear the voice and stand beside him', next: 'companions' }
    ]
  },
  blindness: {
    step: 1, chapter: 'A changed direction', title: 'Three days in Damascus',
    text: ['Saul waits without sight, food, or drink. The person who had arrived to seize others now needs help himself. Acts gives the scene a pause before anything is resolved.'],
    passage: 'Acts 9:8–9', note: 'This is a short interpretive pause based on the details Acts gives.', next: 'ananias'
  },
  companions: {
    step: 1, chapter: 'A changed direction', title: 'Led by the hand',
    text: ['Saul’s companions lead him into Damascus. The change is physical and public: the traveler who came with authority enters the city unable to see for himself.'],
    passage: 'Acts 9:8', note: 'Acts does not name the companions here; this branch stays close to the scene’s detail.', next: 'ananias'
  },
  ananias: {
    step: 2, chapter: 'A changed direction', title: 'Ananias takes a risk',
    text: ['A disciple named Ananias is asked to visit Saul. He knows Saul’s reputation and hesitates, but goes. Saul regains his sight, is baptized, and begins telling people about Jesus.'],
    passage: 'Acts 9:10–22', research: [
      { author: 'Lloyd D. Newell', title: '“Walk in Newness of Life”', href: 'https://speeches.byu.edu/talks/lloyd-d-newell/walk-in-newness-of-life/' },
      { author: 'Spencer J. Condie', title: '“Yielding Our Hearts to God”', href: 'https://speeches.byu.edu/talks/spencer-j-condie/yielding-our-hearts-god/' }
    ], question: 'What should the next scene follow?',
    choices: [
      { label: 'The courage it takes to welcome an enemy', next: 'welcome' },
      { label: 'The new message traveling beyond one city', next: 'message' }
    ]
  },
  welcome: {
    step: 2, chapter: 'A changed direction', title: 'A door opens',
    text: ['Ananias’s visit gives Saul a place among the people he had come to arrest. Barnabas will later take a similar risk when others in Jerusalem distrust Saul.'],
    passage: 'Acts 9:17–28', note: 'Newell’s reflection invites readers to allow others to change. Condie’s devotional lens also highlights the choice to yield; here that choice appears in Ananias’s willingness to go. These are interpretive connections to Acts’s account.',
    research: [{ author: 'Lloyd D. Newell', title: '“Walk in Newness of Life”', href: 'https://speeches.byu.edu/talks/lloyd-d-newell/walk-in-newness-of-life/' }], next: 'antioch'
  },
  message: {
    step: 2, chapter: 'A changed direction', title: 'A voice travels',
    text: ['Saul begins preaching in Damascus. His role has changed, but the story does not become easy: people soon plot against him, and he has to leave the city.'],
    passage: 'Acts 9:19–25', note: 'Acts gives Saul’s earliest preaching after his encounter on the road.', next: 'antioch'
  },
  antioch: {
    step: 3, chapter: 'Across the sea', title: 'Antioch becomes a base',
    text: ['Barnabas brings Saul to Antioch, where they teach for a year. From there, Acts follows Paul and Barnabas as they travel to Cyprus and cities in Asia Minor, speaking in synagogues and forming communities.'],
    passage: 'Acts 11:25–26; 13:1–14:28', question: 'Which part of the first journey will you trace?',
    choices: [
      { label: 'The outward voyage to new communities', next: 'outward' },
      { label: 'The return to strengthen those communities', next: 'return' }
    ]
  },
  outward: {
    step: 3, chapter: 'Across the sea', title: 'A mission travels outward',
    text: ['The route reaches Cyprus, then crosses to the mainland. At each stop, Paul and Barnabas encounter new audiences, disagreements, and people who join the movement.'],
    passage: 'Acts 13:4–14:20', note: 'Acts does not present every encounter as the same; the choices are a reading lens, not alternate history.', next: 'council'
  },
  return: {
    step: 3, chapter: 'Across the sea', title: 'A mission turns back',
    text: ['Instead of ending with a map of places visited, Acts shows the travelers returning through earlier cities to encourage the disciples and appoint elders.'],
    passage: 'Acts 14:21–28', note: 'The return trip is part of Acts’ account of the first missionary journey.', next: 'council'
  },
  council: {
    step: 4, chapter: 'A wider community', title: 'A question for the whole movement',
    text: ['In Jerusalem, leaders debate whether Gentile followers of Jesus must be circumcised and follow the law of Moses. Peter, Paul, Barnabas, and James speak. The gathering sends a letter with its decision to Gentile believers.'],
    passage: 'Acts 15:1–35', question: 'What will you listen for in the debate?',
    choices: [
      { label: 'The experiences people bring with them', next: 'testimony' },
      { label: 'The practical effect of the decision', next: 'decision' }
    ]
  },
  testimony: {
    step: 4, chapter: 'A wider community', title: 'Experience becomes evidence',
    text: ['Peter recalls what happened among Gentiles. Paul and Barnabas report signs and wonders. Their stories help the assembly discuss what God is doing beyond the group’s familiar boundaries.'],
    passage: 'Acts 15:7–12', note: 'Acts frames the meeting through speeches and testimony.', next: 'macedonia'
  },
  decision: {
    step: 4, chapter: 'A wider community', title: 'A letter carries the decision',
    text: ['James proposes a response, and the gathering sends representatives with a letter. The story shows the movement negotiating how a diverse community can share life.'],
    passage: 'Acts 15:13–35', note: 'Scholars continue to study the council’s historical and literary role in Acts.', next: 'macedonia'
  },
  macedonia: {
    step: 5, chapter: 'Across the Aegean', title: 'New neighbors in Philippi',
    text: ['Paul and his companions reach Macedonia. In Philippi, Lydia welcomes them. Later, after Paul and Silas are jailed, an earthquake opens the doors; the jailer and his household are baptized.'],
    passage: 'Acts 16:11–40', question: 'Which act of care will you carry into the next chapter?',
    choices: [
      { label: 'Lydia’s hospitality', next: 'lydia' },
      { label: 'The jailer’s response after the earthquake', next: 'jailer' }
    ]
  },
  lydia: {
    step: 5, chapter: 'Across the Aegean', title: 'A home becomes a meeting place',
    text: ['Lydia urges the travelers to stay at her home. Her hospitality gives the new community a place to gather and support one another.'],
    passage: 'Acts 16:14–15, 40', note: 'Acts names Lydia as a seller of purple cloth and a worshiper of God.', next: 'ephesus'
  },
  jailer: {
    step: 5, chapter: 'Across the Aegean', title: 'Care in the middle of the night',
    text: ['The jailer tends the prisoners’ wounds, then receives baptism with his household. In this scene, the story moves from public crisis to a meal shared at home.'],
    passage: 'Acts 16:25–34', note: 'This episode is in Acts’ account of Paul and Silas in Philippi.', next: 'ephesus'
  },
  ephesus: {
    step: 6, chapter: 'Crowds and conflict', title: 'A city in upheaval',
    text: ['In Ephesus, Paul’s teaching draws followers and also provokes conflict around the city’s economy and worship of Artemis. The crowd gathers in the theater; a local official eventually calms it.'],
    passage: 'Acts 19:23–41', question: 'As Paul leaves, what do you want to remember?',
    choices: [
      { label: 'How belief can affect a city’s public life', next: 'city' },
      { label: 'The farewells to fellow travelers', next: 'farewell' }
    ]
  },
  city: {
    step: 6, chapter: 'Crowds and conflict', title: 'Belief in public',
    text: ['Acts links the conflict to both devotion and livelihood. It gives the scene a political texture: public loyalties and economic interests are part of the story of religious change.'],
    passage: 'Acts 19:23–41', note: 'Jeremy Punt’s study of travel, politics, and Paul encourages readers to notice how public belief intersects with civic life, identity, and local interests in this episode.',
    research: [{ author: 'Jeremy Punt', title: '“Travels, Politics and Paul in the New Testament”', href: 'https://doi.org/10.7833/124-1-2289' }], next: 'jerusalem'
  },
  farewell: {
    step: 6, chapter: 'Crowds and conflict', title: 'A journey made with companions',
    text: ['On the way toward Jerusalem, Paul meets with leaders at Miletus and says goodbye. Acts emphasizes not only the traveler but also the network of people who share the work.'],
    passage: 'Acts 20:13–38', note: 'The speech at Miletus is one of Acts’ extended farewell scenes.', next: 'jerusalem'
  },
  jerusalem: {
    step: 7, chapter: 'Arrest and appeal', title: 'The journey changes shape',
    text: ['In Jerusalem, Paul is seized after a disturbance at the temple. Roman soldiers intervene. In the chapters that follow, Paul speaks before local and Roman authorities and eventually appeals to Caesar.'],
    passage: 'Acts 21:27–28:31', question: 'How should we read this long turn toward Rome?',
    choices: [
      { label: 'As a series of public testimonies', next: 'testify' },
      { label: 'As movement through Roman systems of power', next: 'appeal' }
    ]
  },
  testify: {
    step: 7, chapter: 'Arrest and appeal', title: 'A prisoner speaks',
    text: ['Paul tells the story of his encounter with Jesus before a crowd, a council, governors Felix and Festus, and King Agrippa. His circumstances limit his movement, but the hearings give him audiences.'],
    passage: 'Acts 22:1–21; 24–26', note: 'Acts presents these speeches as part of its narrative of Paul’s mission.', next: 'voyage'
  },
  appeal: {
    step: 7, chapter: 'Arrest and appeal', title: 'The appeal sets the route',
    text: ['Paul invokes his right as a Roman citizen to appeal to Caesar. Festus agrees to send him to Rome. A legal decision becomes the next stage of the journey.'],
    passage: 'Acts 25:10–12; 27:1', note: 'The route is shaped by custody, legal status, and imperial power. Punt’s study of travel and politics offers a wider lens for following those forces through Acts.',
    research: [{ author: 'Jeremy Punt', title: '“Travels, Politics and Paul in the New Testament”', href: 'https://doi.org/10.7833/124-1-2289' }], next: 'voyage'
  },
  voyage: {
    step: 8, chapter: 'The final voyage', title: 'A storm at sea',
    text: ['Acts slows down for a detailed voyage: difficult winds, a storm, a shipwreck, and survival on Malta. The account is unusually vivid and suspenseful near the end of the book.'],
    passage: 'Acts 27:1–28:10', research: [{ author: 'Matthew J. Grey and Richard Neitzel Holzapfel', title: '“...And So We Went Toward Rome”', href: 'https://scholarsarchive.byu.edu/jur/vol2014/iss1/1336/' }], question: 'Which detail will you follow through the storm?',
    choices: [
      { label: 'The danger and uncertainty of the sea', next: 'storm' },
      { label: 'The welcome offered on Malta', next: 'malta' }
    ]
  },
  storm: {
    step: 8, chapter: 'The final voyage', title: 'A journey neither sailor nor prisoner controls',
    text: ['The ship and cargo are lost, but everyone reaches land. Troftgruben argues that the passage’s extended detail and suspense shape how readers experience Paul’s arrival in Rome.'],
    passage: 'Acts 27:13–44', note: 'Troy M. Troftgruben analyzes the voyage’s extended pacing and suspense as part of how Acts’ readers experience the journey.',
    research: [{ author: 'Troy M. Troftgruben', title: '“Slow Sailing in Acts”', href: 'https://doi.org/10.15699/jbl.1364.2017.291177' }], next: 'rome'
  },
  malta: {
    step: 8, chapter: 'The final voyage', title: 'Strangers offer shelter',
    text: ['On Malta, local people welcome the shipwreck survivors. Paul helps the sick, and when it is time to sail, the travelers are supplied for the next leg.'],
    passage: 'Acts 28:1–10', note: 'Amy A. Wright’s devotional reading describes Paul’s journey in terms of deliverance. Here the story turns from danger at sea to help and hospitality on shore.',
    research: [{ author: 'Amy A. Wright', title: '“The Divine Pattern of Deliverance”', href: 'https://speeches.byu.edu/talks/amy-a-wright/the-divine-pattern-of-deliverance/' }], next: 'rome'
  },
  rome: {
    step: 8, chapter: 'The story in Acts', title: 'At last, Rome',
    text: ['Paul reaches Rome and lives under guard in a rented house. Acts ends with him welcoming visitors and teaching about the kingdom of God. The narrative closes without telling us what happened next.'],
    passage: 'Acts 28:14–31', research: [{ author: 'Matthew J. Grey and Richard Neitzel Holzapfel', title: '“...And So We Went Toward Rome”', href: 'https://scholarsarchive.byu.edu/jur/vol2014/iss1/1336/' }], question: 'Acts ends here. Would you like to read a short letters epilogue?',
    choices: [
      { label: 'Yes — step beyond Acts to Paul’s letters', next: 'letters' },
      { label: 'Finish with Acts’ open ending', next: 'ending' }
    ]
  },
  letters: {
    step: 8, chapter: 'Beyond Acts · letters epilogue', title: 'A voice carried by letters',
    text: [
      'In Philippians and Philemon, the writer identifies himself as Paul and speaks as a prisoner. These letters address people and communities beyond the place of confinement, showing another way connection could travel.',
      'The letters do not name where they were written. Rome is a traditional possibility, but scholars have proposed other locations. Acts itself does not say Paul wrote letters during the Roman house arrest it describes.'
    ], passage: 'Philippians 1:1–14; Philemon 1:1–25',
    note: 'The epilogue steps beyond Acts. The place of writing is debated; see the source links below.',
    choices: [{ label: 'Finish the journey', next: 'ending' }]
  },
  ending: {
    step: 8, chapter: 'Journey complete', title: 'The story remains open',
    text: [
      'You followed a story that moves from persecution to welcome, from travel to custody, and from the open sea to a guarded home in Rome.',
      'In Acts, the final word is not about Paul’s fate. It is about the message continuing to be taught. You can replay the journey or explore the sources below.'
    ], passage: 'Acts 28:30–31', finish: true
  }
};

const artworkByScene = {
  start: { src: 'assets/saul-jerusalem.png', alt: 'Saul watches the early Jesus movement in a Jerusalem street.', caption: 'Jerusalem · Acts 7–8' },
  persecution: { src: 'assets/damascus-road.png', alt: 'Companions guide a blinded Saul along a road toward Damascus.', caption: 'The road to Damascus · Acts 9' },
  blindness: { src: 'assets/damascus-road.png', alt: 'Companions guide Saul into Damascus after he loses his sight.', caption: 'Three days in Damascus · Acts 9' },
  companions: { src: 'assets/damascus-road.png', alt: 'Saul depends on his companions to guide him into Damascus.', caption: 'A changed direction · Acts 9' },
  ananias: { src: 'assets/ananias.png', alt: 'Ananias reaches out to Saul in a modest home in Damascus.', caption: 'Damascus · Acts 9' },
  welcome: { src: 'assets/ananias.png', alt: 'Ananias welcomes Saul into the community in Damascus.', caption: 'A door opens · Acts 9' },
  message: { src: 'assets/ananias.png', alt: 'The encounter between Ananias and Saul in Damascus.', caption: 'A voice travels · Acts 9' },
  antioch: { src: 'assets/antioch.png', alt: 'Paul and Barnabas prepare to travel from a Mediterranean harbor.', caption: 'Antioch · Acts 13–14' },
  outward: { src: 'assets/antioch.png', alt: 'Paul and Barnabas set out on a sea journey to new communities.', caption: 'The outward journey · Acts 13–14' },
  return: { src: 'assets/antioch.png', alt: 'Travelers gather by a ship before returning to encourage communities.', caption: 'The return journey · Acts 14' },
  council: { src: 'assets/jerusalem-council.png', alt: 'Leaders gather around a table for a discussion in Jerusalem.', caption: 'Jerusalem · Acts 15' },
  testimony: { src: 'assets/jerusalem-council.png', alt: 'Members of the Jerusalem gathering listen to one another.', caption: 'Experience becomes evidence · Acts 15' },
  decision: { src: 'assets/jerusalem-council.png', alt: 'A scroll lies on the table as leaders discuss a shared decision.', caption: 'A letter carries the decision · Acts 15' },
  macedonia: { src: 'assets/philippi.png', alt: 'Lydia welcomes travelers to a meal in Philippi, with a prison in the distance.', caption: 'Philippi · Acts 16' },
  lydia: { src: 'assets/philippi.png', alt: 'Lydia welcomes Paul and companions at her home in Philippi.', caption: 'Lydia’s hospitality · Acts 16' },
  jailer: { src: 'assets/philippi.png', alt: 'A scene of welcome near the prison at Philippi.', caption: 'The jailer’s home · Acts 16' },
  ephesus: { src: 'assets/ephesus.png', alt: 'Paul and companions watch a crowd gather in an ancient theater at Ephesus.', caption: 'Ephesus · Acts 19' },
  city: { src: 'assets/ephesus.png', alt: 'A public gathering fills the theater at Ephesus.', caption: 'Belief in public · Acts 19' },
  farewell: { src: 'assets/ephesus.png', alt: 'Paul and companions prepare to leave the region after meeting fellow travelers.', caption: 'A journey with companions · Acts 20' },
  jerusalem: { src: 'assets/trials.png', alt: 'Paul stands before Roman officials and listeners in a stone hall.', caption: 'Arrest and appeal · Acts 21–26' },
  testify: { src: 'assets/trials.png', alt: 'Paul gives a composed public defense before officials.', caption: 'A prisoner speaks · Acts 24–26' },
  appeal: { src: 'assets/trials.png', alt: 'Paul stands before officials as his appeal to Caesar changes his route.', caption: 'The appeal sets the route · Acts 25' },
  voyage: { src: 'assets/voyage.png', alt: 'Travelers endure a storm aboard a first-century Mediterranean ship.', caption: 'The final voyage · Acts 27' },
  storm: { src: 'assets/voyage.png', alt: 'A storm surrounds the ship carrying Paul toward Rome.', caption: 'Storm at sea · Acts 27' },
  malta: { src: 'assets/voyage.png', alt: 'Survivors of a shipwreck make their way toward a rocky shore.', caption: 'Malta · Acts 28' },
  rome: { src: 'assets/rome.png', alt: 'Paul welcomes visitors and teaches in a rented house in Rome, with a guard nearby.', caption: 'Rome · Acts 28' },
  letters: { src: 'assets/rome.png', alt: 'Paul speaks with visitors in a Roman house under guard.', caption: 'Beyond Acts · Letters' },
  ending: { src: 'assets/rome.png', alt: 'Visitors listen as Paul teaches in Rome under house arrest.', caption: 'The story remains open · Acts 28' }
};

const card = document.querySelector('#story-card');
const sceneArt = document.querySelector('#scene-art');
const progressFill = document.querySelector('#progress-fill');
const progress = document.querySelector('.progress-track');
const chapterLabel = document.querySelector('#chapter-label');
const stepLabel = document.querySelector('#step-label');
const backButton = document.querySelector('#back-button');
const restartButton = document.querySelector('#restart-button');
const historyStack = [];
let currentId = 'start';

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

function render(id, pushHistory = false) {
  if (pushHistory) historyStack.push(currentId);
  currentId = id;
  const scene = scenes[id];
  const step = scene.step || 0;
  const art = artworkByScene[id] || artworkByScene.rome;
  chapterLabel.textContent = scene.chapter;
  stepLabel.textContent = id === 'start' ? 'Ready when you are' : (scene.finish ? 'Journey complete' : `Chapter ${step} of 8`);
  progressFill.style.width = `${(step / 8) * 100}%`;
  progress.setAttribute('aria-valuenow', String(step));
  backButton.hidden = historyStack.length === 0;

  sceneArt.innerHTML = `<img src="${art.src}" alt="${escapeHTML(art.alt)}" decoding="async"><span class="art-caption">${escapeHTML(art.caption)}</span>`;

  const paragraphs = (scene.text || []).map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('');
  const passage = scene.passage ? `<a class="passage" href="${acts(scene.passage)}" target="_blank" rel="noreferrer">Read ${escapeHTML(scene.passage)} ↗</a>` : '';
  const research = scene.research?.length
    ? `<p class="research-citation"><strong>Research lens:</strong> ${scene.research.map((source) => `<a href="${source.href}" target="_blank" rel="noreferrer">${escapeHTML(source.author)}, ${escapeHTML(source.title)}</a>`).join('; ')}</p>`
    : '';
  let actions = '';

  if (scene.choices) {
    actions = `<p class="question">${escapeHTML(scene.question)}</p><div class="choices">${scene.choices.map((choice, index) => `<button class="choice-button" type="button" data-choice="${index}">${escapeHTML(choice.label)}</button>`).join('')}</div>`;
  } else if (scene.next) {
    actions = `<div class="branch-callout">${escapeHTML(scene.note)}</div><button class="continue-button" type="button" data-next="${escapeHTML(scene.next)}">Continue the story</button>`;
  } else if (scene.finish) {
    actions = `<div class="branch-callout">${escapeHTML(scene.note || 'The story in Acts reaches its close.')}</div><button class="continue-button" type="button" data-restart>Play again</button>`;
  }

  card.innerHTML = `<h2>${escapeHTML(scene.title)}</h2><div class="story-copy">${paragraphs}</div>${research}${passage}${actions}`;
  card.querySelectorAll('[data-choice]').forEach((button) => {
      button.addEventListener('click', () => {
      const choice = scene.choices[Number(button.dataset.choice)];
        if (choice.next === 'letters') {
          window.location.href = 'letters.html';
          return;
        }
      render(choice.next, true);
    });
  });
  card.querySelector('[data-next]')?.addEventListener('click', (event) => render(event.currentTarget.dataset.next, true));
  card.querySelector('[data-restart]')?.addEventListener('click', resetGame);
}

function resetGame() {
  historyStack.length = 0;
  render('start');
}

backButton.addEventListener('click', () => {
  const previous = historyStack.pop();
  if (previous) render(previous);
});
restartButton.addEventListener('click', resetGame);
render('start');
