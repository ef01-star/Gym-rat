/* Gym-rat — Programma di allenamento
 *
 * Upper / Lower / Upper, 3 sedute a settimana. Obiettivo ipertrofia: volume
 * alto sui gruppi grandi, recuperi pieni sui fondamentali, superserie solo
 * sugli isolamenti piccoli dove servono a far stare la seduta nell'ora.
 *
 * Le due sedute alte sono entrambe complete, non una di spinta e una di
 * tirata: così petto, schiena e spalle lavorano due volte a settimana invece
 * di una. È la differenza che conta di più per l'ipertrofia, visto che la
 * seduta bassa resta una sola.
 *
 * Tre vincoli, tutti presi dalle note delle sedute vere:
 *
 * - Polsi. Dolore comparso a novembre, probabilmente dalla scrivania come le
 *   scapole. Tutto ciò che carica il polso in estensione passa a prese neutre:
 *   manubri invece del bilanciere in panca, corda invece della barra al
 *   pushdown, martello o EZ sui curl, plank sui gomiti. Il bilanciere resta
 *   come alternativa dove ha senso, con la nota di cosa guardare.
 * - Scapole e trapezi. Y raise e face pull aprono le due sedute alte, la
 *   tirata pesante resta con appoggio al petto, e il defaticamento tiene
 *   mobilità cervicale e toracica.
 * - Spalle. La destra operata alla cuffia non dà più fastidio; a settembre ne
 *   ha dato la sinistra sulla spinta verticale, che infatti resta guidata.
 *   Le note con il badge valgono da entrambi i lati.
 *
 * shoulder: 'safe' | 'caution' | 'rehab'
 * alts: gli altri attrezzi per lo stesso slot, ognuno con storico proprio.
 * supersetWith: l'altro slot con cui si alterna senza recupero in mezzo.
 */
(function (global) {
  'use strict';

  var WARMUP = [
    'Cardio facile 5 minuti (bike, vogatore o tapis roulant)',
    'Mobilità toracica: cat-camel 8 + rotazioni toraciche 8 per lato',
    'Band pull-apart 2 × 15',
    'Polsi: flessione ed estensione 10 per verso, poi circonduzioni. Trenta secondi, ma falli',
    'Nella seduta bassa aggiungi mobilità d\'anca: affondo in appoggio 8 per lato',
    'Serie di avvicinamento sul primo esercizio pesante: 2 in genere, 3-4 sullo squat'
  ];

  var COOLDOWN = [
    'Tapis roulant: 10-15 minuti di camminata a ritmo tranquillo',
    'Allungamento leggero di pettorali e dorsali, senza forzare le spalle',
    'Chin tuck 10 ripetizioni ed estensione toracica su foam roller 8: servono più del resto contro le fitte fra le scapole'
  ];

  var WORKOUTS = [
    {
      id: 'L',
      name: 'Bassa',
      focus: 'Gambe e catena posteriore',
      exercises: [
        {
          id: 'squat',
          name: 'Squat con bilanciere',
          group: 'gambe',
          equipment: 'bilanciere',
          sets: 4, reps: '6-10', restSec: 180,
          shoulder: 'caution',
          alts: [
            { id: 'hack-squat', name: 'Hack squat', equipment: 'macchine', note: "Schienale inclinato, piedi a metà pedana. La macchina ti toglie l'equilibrio dal conto, quindi spingi più carico che nello squat libero: sono due storici separati proprio per questo, non confrontarli." }
          ],
          note: 'Prima in scheda perché è la seduta che salti più spesso, e questo è l\'esercizio che non puoi permetterti di perdere: in due mesi l\'hai fatto due volte. 3-4 serie di avvicinamento non vanno registrate. Per i polsi: presa larga e gomiti sotto il bilanciere, il peso sta sui trapezi e non sulle mani. Se il polso tira lo stesso, hack squat.'
        },
        {
          id: 'stacco-rumeno',
          name: 'Stacco rumeno con manubri',
          group: 'gambe',
          equipment: 'manubri',
          sets: 4, reps: '8-12', restSec: 150,
          shoulder: 'safe',
          alts: [
            { id: 'stacco-rumeno-bilanciere', name: 'Stacco rumeno con bilanciere', equipment: 'bilanciere', note: "Bilanciere a contatto con le cosce per tutta la discesa, presa alla larghezza delle spalle, dorso neutro. A questi carichi il limite diventa la presa prima dei femorali: se ti molla usa le fascette, non accorciare l'escursione." }
          ],
          note: 'Manubri vicini alle gambe, ginocchia morbide. Sei a 100 lb l\'uno e li chiudi: a questi carichi il bilanciere è più comodo da reggere, e sul polso è uguale perché la presa è neutra in entrambi i casi.'
        },
        {
          id: 'leg-press',
          name: 'Leg press',
          group: 'gambe',
          equipment: 'macchine',
          sets: 3, reps: '10-15', restSec: 120,
          shoulder: 'safe',
          alts: [
            { id: 'goblet-squat', name: 'Goblet squat con manubrio', equipment: 'manubri', note: "Manubrio appoggiato al petto, gomiti dentro, scendi finché la schiena resta neutra. È più un richiamo tecnico che un esercizio di carico: quello che reggi davanti è una frazione di quello che spingi alla leg press." }
          ],
          note: 'Sei fermo a 410 × 10 da settembre e le chiudi tutte e tre: sali a 430. Qui il range è alto apposta, è volume per i quadricipiti dopo lo squat.'
        },
        {
          id: 'leg-curl',
          name: 'Leg curl',
          group: 'gambe',
          equipment: 'macchine',
          sets: 3, reps: '10-15', restSec: 90,
          shoulder: 'safe',
          alts: [
            { id: 'nordic-curl', name: 'Nordic curl assistito', equipment: 'corpo libero', note: "In ginocchio con le caviglie bloccate, scendi in avanti il più lento possibile e risali aiutandoti con una spinta delle mani. Registra le ripetizioni e lascia il carico a 0." }
          ],
          note: 'Hai chiuso 120 × 12 su tutte e tre il 30 ottobre: sali allo scatto successivo. Fase negativa lenta, 3 secondi.'
        },
        {
          id: 'calf',
          name: 'Calf raise da seduto a macchina',
          group: 'gambe',
          equipment: 'macchine',
          sets: 4, reps: '12-15', restSec: 60,
          shoulder: 'safe',
          alts: [
            { id: 'calf-rack', name: 'Calf raise al rack con bilanciere', equipment: 'bilanciere', shoulder: 'caution', note: "In piedi al rack col bilanciere sulle spalle e ginocchio teso: così lavora il gastrocnemio invece del soleo. Per i polsi, presa larga e peso sui trapezi." },
            { id: 'calf-manubrio', name: 'Calf raise in piedi con manubrio', equipment: 'manubri', note: "In piedi su un rialzo, un manubrio in una mano e l'altra al muro per l'equilibrio. Un lato per volta, escursione piena sotto e sopra." }
          ],
          note: 'Sei passato da 50 a 90 lb fra settembre e ottobre: se è un\'altra macchina scegli la variante giusta, altrimenti il grafico mescola due cose. Pausa di 1 secondo in alto e in basso.'
        },
        {
          id: 'plank',
          name: 'Plank sui gomiti',
          group: 'core',
          equipment: 'corpo libero',
          sets: 2, reps: '45 secondi', restSec: 45,
          shoulder: 'safe',
          alts: [
            { id: 'pallof', name: 'Pallof press', equipment: 'cavi' },
            { id: 'dead-bug', name: 'Dead bug', equipment: 'corpo libero', note: "Supino, zona lombare schiacciata a terra per tutto il movimento: allunghi braccio e gamba opposti e torni. Se la schiena si stacca hai perso il punto. Registra le ripetizioni per lato e lascia il carico a 0." }
          ],
          note: 'Sui gomiti, non sulle mani: con i polsi irritati l\'appoggio a terra in estensione è una delle cose peggiori. Registra i secondi nel campo ripetizioni e lascia il carico a 0.'
        }
      ]
    },
    {
      id: 'U1',
      name: 'Alta A',
      focus: 'Parte alta, carichi medi',
      exercises: [
        {
          id: 'extrarotazioni',
          name: 'Extrarotazioni ai cavi',
          group: 'spalle',
          equipment: 'cavi',
          sets: 2, reps: '15 per lato', restSec: 45,
          shoulder: 'rehab',
          alts: [
            { id: 'extrarotazioni-elastico', name: 'Extrarotazioni con elastico', equipment: 'corpo libero', shoulder: 'rehab', note: "Elastico ancorato all'altezza del gomito, gomito bloccato al fianco, ruoti l'avambraccio verso l'esterno. L'elastico dà più tensione a fine movimento del cavo: fermati un secondo nel punto più lontano." }
          ],
          note: 'Attiva la cuffia prima di caricare. Gomito bloccato al fianco, movimento lento, carico basso.'
        },
        {
          id: 'y-raise',
          name: 'Y raise prono su panca inclinata',
          group: 'schiena',
          equipment: 'manubri',
          sets: 3, reps: '12-15', restSec: 45,
          shoulder: 'rehab',
          alts: [
            { id: 'scapular-pull', name: 'Scapular pull-down alla lat machine', equipment: 'cavi', note: "Alla lat machine a braccia tese: i gomiti non si piegano, abbassi solo le scapole di pochi centimetri. Sembra che non succeda niente ed è esattamente il punto, perché isola i trapezi bassi." },
            { id: 'wall-slide', name: 'Wall slide al muro', equipment: 'corpo libero', note: "Avambracci al muro, fai scorrere le braccia verso l'alto tenendo polsi e gomiti sempre in contatto. Quando il contatto si perde sei al limite: fermati lì, non barare inarcando la schiena." }
          ],
          note: 'Salita a 3 serie perché le fitte fra le scapole ci sono ancora. Pancia in giù su panca a 30°, braccia a Y, pollici in alto. Carico basso: conta sentire le scapole scendere, non alzare peso. Sei a 17,5 lb e le chiudi, quindi puoi salire piano.'
        },
        {
          id: 'panca-manubri',
          name: 'Panca piana con manubri',
          group: 'petto',
          equipment: 'manubri',
          sets: 4, reps: '6-10', restSec: 150,
          shoulder: 'caution',
          alts: [
            { id: 'panca-bilanciere', name: 'Panca piana con bilanciere', equipment: 'bilanciere', shoulder: 'caution', note: 'Il bilanciere tiene il polso in estensione sotto carico. Con i polsi irritati usalo solo se non danno fastidio, polso impilato sull\'avambraccio e presa salda.' },
            { id: 'chest-press-macchina', name: 'Chest press a macchina', equipment: 'macchine', note: "Regola il sedile in modo che le maniglie partano all'altezza dello sterno. Traiettoria guidata: è la spinta più gentile che hai per spalle e polsi, ed è lo slot da usare nei periodi in cui danno fastidio." }
          ],
          note: 'I manubri diventano la scelta principale: con i polsi irritati la presa libera ti lascia ruotare l\'avambraccio invece di bloccarlo. Sei a 70 lb da cinque settimane senza chiuderle (70×10, 10, 6): resta lì finché non fai 4 serie piene, poi 75.'
        },
        {
          id: 'rematore-appoggio',
          name: 'Rematore a macchina con appoggio al petto',
          group: 'schiena',
          equipment: 'macchine',
          sets: 4, reps: '8-12', restSec: 120,
          shoulder: 'safe',
          alts: [
            { id: 'rematore-tbar', name: 'Rematore a T-bar', equipment: 'bilanciere', note: "Bilanciere incastrato a un'estremità, carico solo sull'altra. A parità di sforzo il numero sul disco è molto più basso che a macchina: è normale, e per questo ha uno storico suo." },
            { id: 'rematore-bilanciere', name: 'Rematore con bilanciere', equipment: 'bilanciere', note: "Busto intorno ai 45°, schiena neutra, tiri verso l'ombelico e non verso il petto. Reggere il busto flesso sotto carico è proprio ciò che ti affatica fra le scapole: tienilo per i periodi in cui quella zona sta bene." }
          ],
          note: 'Con appoggio al petto: reggere il busto flesso sotto carico è proprio ciò che affatica la zona fra le scapole. Sei a 230 e non le chiudi (10, 10, 8): tieni il carico e pulisci l\'esecuzione, petto sempre in appoggio e niente slancio.'
        },
        {
          id: 'shoulder-press-macchina',
          name: 'Shoulder press a macchina',
          group: 'spalle',
          equipment: 'macchine',
          sets: 3, reps: '8-12', restSec: 120,
          shoulder: 'caution',
          alts: [
            { id: 'lento-manubri-neutro', name: 'Lento avanti con manubri, presa neutra', equipment: 'manubri', shoulder: 'caution', note: 'Seduto con schienale, presa a martello. Carico del singolo manubrio: non si confronta con quello della macchina.' },
            { id: 'panca-inclinata-45', name: 'Panca inclinata 45° con manubri', equipment: 'manubri', shoulder: 'caution', note: "Schienale alto, presa neutra: una via di mezzo fra spinta orizzontale e verticale, che carica la spalla meno del lento avanti. Carico del singolo manubrio." }
          ],
          note: 'Guidata e con schienale: la spinta verticale più gentile per le spalle e per i polsi. Hai chiuso 110 × 12 su tutte e tre due volte di fila, quindi sali a 120. Il 3 novembre l\'hai saltata: se è stata la spalla sinistra, passa alla panca inclinata a 45° invece di togliere lo slot.'
        },
        {
          id: 'lat-neutra',
          name: 'Lat machine presa neutra',
          group: 'schiena',
          equipment: 'cavi',
          sets: 3, reps: '8-12', restSec: 90,
          shoulder: 'safe',
          alts: [
            { id: 'trazioni-assistite-neutra', name: 'Trazioni assistite presa neutra', equipment: 'macchine', note: "Presa stretta neutra. Attenzione al numero: qui è il contrappeso della macchina, quindi più è alto più sei assistito. È l'unico esercizio della scheda in cui un carico che scende è un progresso." }
          ],
          note: 'Presa stretta neutra, tira verso lo sterno, mai dietro la nuca. La presa neutra è anche la più gentile sul polso.'
        },
        {
          id: 'alzate-laterali',
          name: 'Alzate laterali con manubri',
          group: 'spalle',
          equipment: 'manubri',
          sets: 3, reps: '12-15', restSec: 60,
          shoulder: 'caution',
          supersetWith: 'intrarotazioni',
          alts: [
            { id: 'alzate-cavo', name: 'Alzate laterali ai cavi' }
          ],
          note: 'Fermati all\'altezza della spalla. Hai fatto bene a scendere a 27,5 per arrivare a 15 ripetizioni: ora chiudile tutte e tre a 15 e poi torna a 30.'
        },
        {
          id: 'intrarotazioni',
          name: 'Intrarotazioni ai cavi',
          group: 'spalle',
          equipment: 'cavi',
          sets: 3, reps: '15 per lato', restSec: 60,
          shoulder: 'rehab',
          supersetWith: 'alzate-laterali',
          alts: [
            { id: 'intrarotazioni-elastico', name: 'Intrarotazioni con elastico', equipment: 'corpo libero', shoulder: 'rehab', note: "Elastico ancorato di lato all'altezza del fianco, gomito bloccato al fianco, porti l'avambraccio verso l'ombelico. Lento, senza usare il busto." }
          ],
          note: 'Gomito al fianco, avambraccio verso l\'ombelico. In superserie con le alzate.'
        },
        {
          id: 'curl-martello',
          name: 'Curl a martello',
          group: 'braccia',
          equipment: 'manubri',
          sets: 3, reps: '8-12', restSec: 60,
          shoulder: 'safe',
          supersetWith: 'pushdown-corda',
          alts: [
            { id: 'curl-martello-cavi', name: 'Curl a martello ai cavi con corda', equipment: 'cavi', note: "Corda al cavo basso, presa a martello, gomiti fermi al fianco. Tensione costante su tutto l'arco, cosa che con i manubri non hai nella parte alta." }
          ],
          note: 'La presa a martello è neutra, quindi è il curl che il polso tollera meglio. Carico del singolo manubrio. In superserie con il pushdown.'
        },
        {
          id: 'pushdown-corda',
          name: 'Pushdown ai cavi con corda',
          group: 'braccia',
          equipment: 'cavi',
          sets: 3, reps: '8-12', restSec: 60,
          shoulder: 'safe',
          supersetWith: 'curl-martello',
          alts: [
            { id: 'pushdown', name: 'Pushdown ai cavi con barra', equipment: 'cavi', note: "Barra dritta: il polso resta in estensione sotto carico, ed è una delle cose che te li infiamma. Qui sta lo storico fino a 154 lb, che è tutto roba fatta con la barra." },
            { id: 'french-press', name: 'French press con manubri', equipment: 'manubri', shoulder: 'caution', note: "Gomiti stretti e fermi, la spalla non si muove. Presa neutra sui manubri: fra le tre varianti è quella che carica meno il polso, ma chiede più controllo alla spalla." }
          ],
          note: 'Corda invece della barra per via dei polsi: la presa neutra lascia il polso allineato all\'avambraccio. È un attrezzo diverso dalla barra e parte da uno storico suo, quindi non aspettarti i numeri che facevi lì: comincia leggero e trova il carico.'
        }
      ]
    },
    {
      id: 'U2',
      name: 'Alta B',
      focus: 'Parte alta, ripetizioni alte',
      exercises: [
        {
          id: 'face-pull',
          name: 'Face pull ai cavi',
          group: 'spalle',
          equipment: 'cavi',
          sets: 2, reps: '15-20', restSec: 45,
          shoulder: 'rehab',
          alts: [
            { id: 'face-pull-elastico', name: 'Face pull con elastico', equipment: 'corpo libero', shoulder: 'rehab', note: "Elastico ancorato all'altezza degli occhi, gomiti alti, chiudi portando i pollici all'indietro. Più leggero del cavo: alza le ripetizioni invece del carico." }
          ],
          note: 'Apre la seduta come le Y raise aprono l\'altra. Cavo all\'altezza degli occhi, gomiti alti, chiudi in extrarotazione. Sei a 77 e le chiudi: puoi salire.'
        },
        {
          id: 'lat-supina',
          name: 'Trazioni presa supina',
          group: 'schiena',
          equipment: 'corpo libero',
          sets: 4, reps: '6-10', restSec: 120,
          shoulder: 'safe',
          alts: [
            { id: 'trazioni-assistite-supina', name: 'Trazioni assistite presa supina', equipment: 'macchine', note: "Presa supina alla larghezza delle spalle. Il numero è il contrappeso: più scende, meno sei assistito. Da quando fai le trazioni libere questa serve per le serie di scarico, quando le ripetizioni a corpo libero finiscono." },
            { id: 'lat-neutra', name: 'Lat machine presa neutra' }
          ],
          note: 'L\'8 novembre hai fatto 8 ripetizioni a corpo libero per tre serie, senza assistenza: è il progresso più grosso di questi tre mesi, e adesso è un esercizio di forza vero, non più assistito. Quando chiudi 4 serie da 10, aggiungi peso con la cintura.'
        },
        {
          id: 'panca-inclinata-manubri',
          name: 'Panca inclinata 30° con manubri',
          group: 'petto',
          equipment: 'manubri',
          sets: 4, reps: '8-12', restSec: 120,
          shoulder: 'caution',
          alts: [
            { id: 'chest-press-inclinata', name: 'Chest press inclinata a macchina', equipment: 'macchine', note: "A macchina, schienale inclinato. Il numero è il carico totale della macchina, non per braccio: non si confronta con i manubri." },
            { id: 'chest-press-inclinata-cavi', name: 'Chest press inclinata ai cavi dal basso', equipment: 'cavi', note: "Da seduto con i cavi che partono dal basso. Carichi più bassi e più graduabili della macchina, e tensione che resta anche in chiusura." }
          ],
          note: 'Inclinazione bassa, 30° bastano. Sulla macchina sei a 140 × 12, 12, 8 da tre sedute: chiudi la terza serie prima di salire. Carico per singolo manubrio quando usi quelli.'
        },
        {
          id: 'pulley-neutro',
          name: 'Pulley basso presa neutra',
          group: 'schiena',
          equipment: 'cavi',
          sets: 3, reps: '10-15', restSec: 90,
          shoulder: 'safe',
          alts: [
            { id: 'rematore-appoggio', name: 'Rematore a macchina con appoggio al petto' }
          ],
          note: 'Busto fermo, tira con le scapole prima che con le braccia. Da 132 a 154 in un mese chiudendo sempre: continua così, qui la progressione sta funzionando meglio che altrove.'
        },
        {
          id: 'chest-press-cavi',
          name: 'Chest press ai cavi',
          group: 'petto',
          equipment: 'cavi',
          sets: 3, reps: '12-15', restSec: 75,
          shoulder: 'caution',
          alts: [
            { id: 'chest-press-macchina', name: 'Chest press a macchina', equipment: 'macchine', note: "Regola il sedile in modo che le maniglie partano all'altezza dello sterno. Traiettoria guidata: è la spinta più gentile che hai per spalle e polsi, ed è lo slot da usare nei periodi in cui danno fastidio." },
            { id: 'panca-manubri', name: 'Panca piana con manubri', equipment: 'manubri' }
          ],
          note: 'Carico del singolo stack, non la somma dei due. L\'8 novembre è crollata (44×6, poi 36 e 32) dopo essere stata 44×12×3: era la quinta spinta della seduta. Ora arriva prima e con ripetizioni alte, quindi parti da 36 e risali.'
        },
        {
          id: 'rematore-manubrio',
          name: 'Rematore con manubrio singolo',
          group: 'schiena',
          equipment: 'manubri',
          sets: 3, reps: '10-12', restSec: 60,
          shoulder: 'safe',
          supersetWith: 'curl-manubri',
          alts: [
            { id: 'rematore-tbar', name: 'Rematore a T-bar', equipment: 'bilanciere', note: "Bilanciere incastrato a un'estremità, carico solo sull'altra. A parità di sforzo il numero sul disco è molto più basso che a macchina: è normale, e per questo ha uno storico suo." }
          ],
          note: 'Appoggio su panca, carico del singolo manubrio. In superserie con il curl.'
        },
        {
          id: 'curl-manubri',
          name: 'Curl con manubri',
          group: 'braccia',
          equipment: 'manubri',
          sets: 3, reps: '10-12', restSec: 60,
          shoulder: 'safe',
          supersetWith: 'rematore-manubrio',
          alts: [
            { id: 'curl-ez', name: 'Curl con bilanciere EZ', equipment: 'bilanciere', note: "Bilanciere EZ, presa sulle inclinazioni: è l'unico bilanciere che non forza il polso in supinazione piena, quindi è quello da usare se i polsi tirano. Gomiti fermi al fianco." },
            { id: 'curl-cavi', name: 'Curl ai cavi', equipment: 'cavi', note: "Cavo basso, tensione costante su tutto l'arco. Con la barra dritta il polso resta bloccato in supinazione: se dà fastidio passa alla corda o ai manubri." }
          ],
          note: 'Con i manubri puoi ruotare il polso durante la salita invece di tenerlo bloccato in supinazione: è la versione che il polso tollera meglio dopo il martello. Se usi un bilanciere, che sia l\'EZ e mai quello dritto.'
        },
        {
          id: 'french-press',
          name: 'French press con manubri',
          group: 'braccia',
          equipment: 'manubri',
          sets: 3, reps: '10-12', restSec: 60,
          shoulder: 'caution',
          supersetWith: 'alzate-cavo',
          alts: [
            { id: 'pushdown-corda', name: 'Pushdown ai cavi con corda', equipment: 'cavi' },
            { id: 'pushdown', name: 'Pushdown ai cavi con barra', equipment: 'cavi' }
          ],
          note: 'Gomiti stretti e fermi, la spalla resta ferma. Con i manubri a presa neutra il polso sta meglio che con la barra. In superserie con le alzate ai cavi.'
        },
        {
          id: 'alzate-cavo',
          name: 'Alzate laterali ai cavi',
          group: 'spalle',
          equipment: 'cavi',
          sets: 3, reps: '15-20', restSec: 60,
          shoulder: 'caution',
          supersetWith: 'french-press',
          alts: [
            { id: 'alzate-laterali', name: 'Alzate laterali con manubri' }
          ],
          note: 'Tensione costante e carichi bassi. Le hai fatte solo 2 volte su 5 perché stavano in fondo: ora sono in superserie, quindi non costano tempo in più.'
        },
        {
          id: 'pallof',
          name: 'Pallof press',
          group: 'core',
          equipment: 'cavi',
          sets: 2, reps: '12 per lato', restSec: 45,
          shoulder: 'safe',
          alts: [
            { id: 'plank-laterale', name: 'Plank laterale', equipment: 'corpo libero', note: "Su un gomito, bacino alto e corpo allineato visto di lato. Registra i secondi per lato nel campo ripetizioni e lascia il carico a 0." }
          ],
          note: 'Antirotazione: il busto non deve girare. Prende il posto dell\'hollow hold, che non hai mai fatto nemmeno una volta su cinque.'
        }
      ]
    }
  ];

  /* Schede non più attive. Servono solo a dare un nome alle sedute già
   * archiviate: i log portano comunque il proprio workoutName, questo copre
   * quelli registrati prima che il campo esistesse. */
  var ARCHIVE = {
    A: { id: 'A', name: 'Sessione A', focus: 'Spinta orizzontale & quadricipiti', exercises: [] },
    B: { id: 'B', name: 'Sessione B', focus: 'Catena posteriore & tirata', exercises: [] },
    C: { id: 'C', name: 'Sessione C', focus: 'Gambe bilaterale & spinta verticale', exercises: [] }
  };

  var GROUPS = ['gambe', 'petto', 'schiena', 'spalle', 'braccia', 'core'];

  var PROGRESSION = [
    'Doppia progressione: resta sullo stesso carico finché non chiudi tutte le serie al limite alto del range.',
    'Il limite alto vale per tutte le serie, non solo per la prima. Panca a 70 e rematore a 230 sono fermi da settimane proprio perché l\'ultima serie cade sempre: non salire finché non le chiudi tutte.',
    'Quando ci riesci, aumenta del 2,5-5% e riparti dal limite basso.',
    'Chiudi ogni serie con 1-2 ripetizioni ancora in canna. Per l\'ipertrofia la serie tirata a cedimento costa recupero senza aggiungere stimolo, e ti mangia le serie successive.',
    'Recuperi pieni sui fondamentali, 2-3 minuti: tagliarli fa calare il carico, e per l\'ipertrofia il carico mosso per serie conta più della fretta. I recuperi corti restano solo sulle coppie in superserie.',
    'Nelle superserie non recuperi fra i due esercizi, solo alla fine della coppia.',
    'Attrezzi diversi hanno storici diversi: scegli quello giusto dal selettore invece di registrare tutto sotto lo stesso nome.',
    'Se un movimento dà fastidio a spalla o polso, cambia variante prima di cambiare carico: ogni slot ne ha almeno una.'
  ];

  /* Indice di tutti i movimenti registrabili: esercizi della scheda più le
   * alternative che non compaiono già come principali altrove. */
  var INDEX = {};

  WORKOUTS.forEach(function (w) {
    w.exercises.forEach(function (ex) { INDEX[ex.id] = ex; });
  });

  WORKOUTS.forEach(function (w) {
    w.exercises.forEach(function (ex) {
      ex.alts.forEach(function (alt) {
        if (INDEX[alt.id]) return;
        INDEX[alt.id] = {
          id: alt.id,
          name: alt.name,
          group: ex.group,
          equipment: alt.equipment || ex.equipment,
          sets: ex.sets,
          reps: ex.reps,
          restSec: ex.restSec,
          shoulder: alt.shoulder || 'safe',
          note: alt.note || ex.note,
          alts: [],
          isAlt: true,
          parentId: ex.id
        };
      });
    });
  });

  /* Movimenti usciti dalla scheda ma presenti nello storico: vanno comunque
   * risolti, altrimenti i progressi mostrerebbero un id al posto del nome. */
  var RETIRED = [
    { id: 'affondi', name: 'Affondi in camminata con manubri', group: 'gambe', equipment: 'manubri' },
    { id: 'split-squat-bulgaro', name: 'Split squat bulgaro', group: 'gambe', equipment: 'manubri' },
    { id: 'hip-thrust', name: 'Hip thrust', group: 'gambe', equipment: 'bilanciere' },
    { id: 'glute-bridge', name: 'Glute bridge con manubrio', group: 'gambe', equipment: 'manubri' },
    { id: 'hollow', name: 'Hollow hold', group: 'core', equipment: 'corpo libero' },
    { id: 'lento-manubri-neutro', name: 'Lento avanti con manubri, presa neutra', group: 'spalle', equipment: 'manubri' }
  ];

  RETIRED.forEach(function (ex) {
    if (INDEX[ex.id]) return;
    INDEX[ex.id] = {
      id: ex.id, name: ex.name, group: ex.group, equipment: ex.equipment,
      sets: 3, reps: '10', restSec: 90, shoulder: 'safe',
      note: 'Non fa più parte della scheda attuale.', alts: [], isRetired: true
    };
  });

  global.GymData = {
    warmup: WARMUP,
    cooldown: COOLDOWN,
    workouts: WORKOUTS,
    groups: GROUPS,
    progression: PROGRESSION,
    getWorkout: function (id) {
      for (var i = 0; i < WORKOUTS.length; i++) {
        if (WORKOUTS[i].id === id) return WORKOUTS[i];
      }
      return ARCHIVE[id] || null;
    },
    getExercise: function (id) {
      return INDEX[id] || null;
    },
    variantsOf: function (primaryId) {
      var ex = INDEX[primaryId];
      if (!ex) return [primaryId];
      return [primaryId].concat((ex.alts || []).map(function (a) { return a.id; }));
    },
    otherVariant: function (primaryId, currentId) {
      var v = this.variantsOf(primaryId);
      var i = v.indexOf(currentId);
      return v[(i + 1) % v.length];
    },
    allExercises: function () {
      return Object.keys(INDEX).map(function (id) { return INDEX[id]; });
    }
  };
})(window);
