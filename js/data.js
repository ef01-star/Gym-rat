/* Gym-rat — Programma di allenamento
 *
 * Upper / Lower / Upper, 3 sedute a settimana, obiettivo ipertrofia.
 *
 * Rispetto alle versioni precedenti metà dei movimenti è nuova. Non per
 * cambiare: perché gli stessi quindici esercizi girano da agosto, e perché
 * diversi di quelli vecchi erano scelte prese prima di sapere tre cose.
 *
 * - Polsi (da novembre). Tutto ciò che li carica in estensione esce o scende
 *   ad alternativa. Il bilanciere lascia il posto dello squat all'hack squat,
 *   dove non reggi niente con le mani; le spinte partono da manubri e
 *   macchine; il core si fa ai cavi e sui gomiti, mai in appoggio a terra.
 * - Scapole e trapezi (da settembre). Entra il seal row, che è l'unica tirata
 *   pesante in cui il busto non regge niente, e la pec deck inversa per i
 *   deltoidi posteriori. Niente scrollate, niente bilanciere sulla schiena.
 * - Spalle. La destra operata è a posto, la sinistra ha dato fastidio sulla
 *   spinta verticale: resta guidata, e non compare nulla dietro la nuca.
 *
 * Le note descrivono come si esegue il movimento e cosa devi sentire. Non
 * contengono carichi né commenti sui tuoi progressi: quelli invecchiano il
 * giorno dopo che ti alleni, le istruzioni no.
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
    'Polsi: flessione ed estensione 10 per verso, poi circonduzioni',
    'Nella seduta bassa aggiungi mobilità d\'anca: affondo in appoggio 8 per lato',
    'Due serie di avvicinamento sul primo esercizio pesante, carico ridotto'
  ];

  var COOLDOWN = [
    'Tapis roulant: 10-15 minuti di camminata a ritmo tranquillo',
    'Allungamento leggero di pettorali e dorsali, senza forzare le spalle',
    'Chin tuck 10 ripetizioni ed estensione toracica su foam roller 8'
  ];

  var WORKOUTS = [
    {
      id: 'L',
      name: 'Bassa',
      focus: 'Gambe',
      exercises: [
        {
          id: 'affondo-inverso',
          name: 'Affondo inverso con manubri',
          group: 'gambe',
          equipment: 'manubri',
          sets: 3, reps: '8-12 per gamba', restSec: 120,
          shoulder: 'safe',
          alts: [
            { id: 'leg-press', name: 'Pressa a 45°', equipment: 'macchine', note: "È l'unica cosa che ti fa male al ginocchio, quindi è un problema di montaggio, non tuo. Provala così: piede un palmo più in alto sulla pedana e più largo del solito, punte leggermente in fuori, ginocchia che seguono la direzione delle punte senza chiudersi verso l'interno. Scendi solo fino a cosce ad angolo retto, molto prima del fondo, e non bloccare le ginocchia in cima. Se così la fitta non arriva, aumenta la profondità di pochissimo a seduta finché non trovi il punto in cui ricompare, e stai sotto quel punto. Se arriva comunque, lascia perdere questa macchina: il lavoro lo copri con gli altri slot." },
            { id: 'split-squat-bulgaro', name: 'Split squat bulgaro', equipment: 'manubri', note: "Piede dietro su una panca, piede avanti abbastanza lontano da poter scendere con lo stinco quasi verticale. Più avanti metti il piede, più lavoro va su gluteo e femorale e meno sul ginocchio. Scendi finché il ginocchio dietro sfiora terra." },
            { id: 'affondi', name: 'Affondi in camminata con manubri', equipment: 'manubri', note: "Passo in avanti, scendi, ti rialzi portando avanti l'altra gamba. Camminando il ginocchio davanti assorbe anche la frenata del passo, quindi carica più dell'affondo indietro: usalo nei periodi in cui le ginocchia stanno bene." },
            { id: 'squat', name: 'Squat con bilanciere', equipment: 'bilanciere', shoulder: 'caution', note: "Bilanciere sulla mensola dei trapezi, mai alto sul collo, presa larga e gomiti sotto. Scendi finché il bacino non comincia a retrovertersi. È il movimento più completo che hai, ma ti chiede di reggere il bilanciere con le mani e la schiena: nei periodi in cui polsi o zona interscapolare danno fastidio, non è il posto giusto dove insistere." }
          ],
          note: "Manubri lungo i fianchi, fai un passo indietro e scendi finché il ginocchio di dietro sfiora terra, poi risali spingendo con il tallone della gamba davanti. Tutte le ripetizioni di una gamba, poi l'altra. Indietro e non in avanti per un motivo preciso: il piede davanti resta fermo dov'era, quindi lo stinco resta quasi verticale e il ginocchio non scivola oltre la punta. È il modo più gentile di caricare il quadricipite con un carico serio. Busto leggermente inclinato in avanti: più ti inclini, più lavora il gluteo e meno il ginocchio."
        },
        {
          id: 'stacco-rumeno',
          name: 'Stacco rumeno con manubri',
          group: 'gambe',
          equipment: 'manubri',
          sets: 4, reps: '8-12', restSec: 150,
          shoulder: 'safe',
          alts: [
            { id: 'stacco-rumeno-bilanciere', name: 'Stacco rumeno con bilanciere', equipment: 'bilanciere', note: "Bilanciere a contatto con le cosce per tutta la discesa, presa alla larghezza delle spalle, dorso neutro. Scende più in basso dei manubri perché il bilanciere passa davanti alle gambe. Se la presa molla prima dei femorali usa le fascette." },
            { id: 'stacco-una-gamba', name: 'Stacco rumeno su una gamba', equipment: 'manubri', note: "Un manubrio nella mano opposta alla gamba che lavora, l'altra gamba che si allunga indietro come un contrappeso. Il bacino resta chiuso, non si apre verso l'alto. Carichi molto più bassi: qui il limite è l'equilibrio e il gluteo medio, ed è proprio il punto." }
          ],
          note: "Manubri davanti alle cosce, ginocchia morbide e ferme, mandi indietro il bacino tenendo la schiena piatta. Scendi finché senti i femorali tirare e non oltre: non è un esercizio di profondità. Risali spingendo il bacino in avanti, non tirando con la schiena. Il manubrio resta a contatto con la gamba per tutto il movimento."
        },
        {
          id: 'leg-extension',
          name: 'Leg extension',
          group: 'gambe',
          equipment: 'macchine',
          sets: 4, reps: '12-15', restSec: 75,
          shoulder: 'safe',
          alts: [
            { id: 'sissy-squat', name: 'Sissy squat assistito', equipment: 'corpo libero', note: "In piedi tenendoti a un supporto, ti inclini indietro piegando le ginocchia e tenendo il bacino in linea con le spalle. Lavora il quadricipite in allungamento. Carico a 0, registra le ripetizioni." }
          ],
          note: "Schienale regolato in modo che il ginocchio sia allineato con il perno della macchina, cuscinetto sopra la caviglia e non sullo stinco. Estendi fino a bloccare il ginocchio e tieni mezzo secondo contratto, poi scendi lento. È un movimento che non hai mai fatto e che manca: è l'unico modo di caricare il quadricipite senza coinvolgere anca e schiena, quindi è dove puoi spingere quando il resto della seduta ti ha già stancato. Il ginocchio qui non ti ha mai dato fastidio, quindi usa tutta l'escursione: è proprio nell'ultimo tratto, a gamba tesa, che il quadricipite lavora di più."
        },
        {
          id: 'leg-curl-sdraiato',
          name: 'Leg curl sdraiato',
          group: 'gambe',
          equipment: 'macchine',
          sets: 3, reps: '10-15', restSec: 75,
          shoulder: 'safe',
          alts: [
            { id: 'leg-curl', name: 'Leg curl da seduto', equipment: 'macchine', note: "Da seduto l'anca è flessa, quindi il femorale parte già allungato e il movimento lo carica diversamente. Non confrontare i numeri con quello sdraiato: sono due storici separati apposta." },
            { id: 'nordic-curl', name: 'Nordic curl assistito', equipment: 'corpo libero', note: "In ginocchio con le caviglie bloccate, scendi in avanti più lento che puoi e risali aiutandoti con una spinta delle mani. Registra le ripetizioni e lascia il carico a 0." }
          ],
          note: "A pancia in giù, ginocchia appena oltre il bordo del cuscino, bacino che resta appoggiato: se si solleva stai usando la schiena. Porta i talloni ai glutei e scendi in tre secondi. La fase negativa lenta è la parte che conta, i femorali rispondono soprattutto a quella."
        },
        {
          id: 'iperestensione-45',
          name: 'Iperestensione a 45°',
          group: 'gambe',
          equipment: 'corpo libero',
          sets: 3, reps: '10-15', restSec: 90,
          shoulder: 'safe',
          alts: [
            { id: 'pull-through', name: 'Pull-through ai cavi', equipment: 'cavi', note: "Di spalle al cavo basso con la corda fra le gambe, mandi indietro il bacino tenendo le braccia morte e poi chiudi l'anca stando in piedi. Stesso schema dello stacco rumeno ma con la resistenza che tira indietro invece che in giù: la schiena non regge niente, lavorano solo i glutei." },
            { id: 'hip-thrust-macchina', name: 'Hip thrust a macchina', equipment: 'macchine', note: "Schiena contro lo schienale, cuscinetto sulle creste iliache, spingi con i talloni e chiudi l'anca con un secondo di pausa in alto. È l'esercizio che carica il gluteo meglio di qualsiasi altro: resta qui se un giorno cambi idea." }
          ],
          note: "Sulla panca a 45°, cuscinetto appena sotto le creste iliache in modo che l'anca possa piegarsi liberamente. Scendi mandando giù il busto con la schiena dritta, poi risali chiudendo l'anca e fermati quando busto e gambe sono in linea: non inarcarti oltre. Per sentirlo sui glutei e non sulla lombare, arrotola leggermente il bacino e tieni il mento basso. Carica tenendo un disco al petto. Prende il posto dell'hip thrust: stesso lavoro di chiusura d'anca, senza montaggio, senza bilanciere sul bacino e senza la parte che detesti."
        },
        {
          id: 'calf-in-piedi',
          name: 'Calf raise in piedi',
          group: 'gambe',
          equipment: 'macchine',
          sets: 3, reps: '10-15', restSec: 60,
          shoulder: 'safe',
          alts: [
            { id: 'calf', name: 'Calf raise da seduto a macchina', equipment: 'macchine', note: "Da seduto il ginocchio è piegato, quindi il gastrocnemio è fuori gioco e lavora il soleo. È il complemento di quello in piedi, non il suo sostituto: carichi e sensazione sono diversi." },
            { id: 'calf-manubrio', name: 'Calf raise in piedi con manubrio', equipment: 'manubri', note: "Su un rialzo, un manubrio in una mano e l'altra al muro per l'equilibrio. Un lato per volta." }
          ],
          note: "In piedi alla macchina o alla pressa, avampiede sul bordo e ginocchio teso. Scendi lasciando andare il tallone più in basso che puoi, pausa in allungamento, poi sali fino in punta e tieni un secondo. A ginocchio teso lavora il gastrocnemio, che è il ventre che si vede: finora avevi fatto solo la versione da seduto, che lavora il soleo sotto."
        },
        {
          id: 'crunch-cavo',
          name: 'Crunch ai cavi in ginocchio',
          group: 'core',
          equipment: 'cavi',
          sets: 3, reps: '12-15', restSec: 60,
          shoulder: 'safe',
          alts: [
            { id: 'plank', name: 'Plank sui gomiti', equipment: 'corpo libero', note: "Sui gomiti e non sulle mani. Corpo in linea, bacino né alto né cedente, addome contratto. Registra i secondi nel campo ripetizioni e lascia il carico a 0." },
            { id: 'dead-bug', name: 'Dead bug', equipment: 'corpo libero', note: "Supino, lombare schiacciata a terra, allunghi braccio e gamba opposti. Se la schiena si stacca hai perso il punto. Registra le ripetizioni per lato, carico a 0." }
          ],
          note: "In ginocchio davanti al cavo alto con la corda dietro la nuca, arrotoli la schiena portando i gomiti verso le cosce. Il movimento è della colonna, non dell'anca: il bacino resta fermo. Sostituisce il plank come esercizio principale perché è l'unico addominale che puoi caricare progressivamente, e per l'ipertrofia serve quello. In ginocchio i polsi non toccano terra."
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
            { id: 'extrarotazioni-elastico', name: 'Extrarotazioni con elastico', equipment: 'corpo libero', shoulder: 'rehab', note: "Elastico ancorato all'altezza del gomito, gomito al fianco, ruoti l'avambraccio verso l'esterno. L'elastico dà più tensione a fine movimento: fermati un secondo nel punto più lontano." }
          ],
          note: "In piedi di fianco al cavo basso, gomito bloccato contro il fianco con un asciugamano arrotolato sotto l'ascella, ruoti l'avambraccio verso l'esterno senza che il gomito si stacchi. Carico basso e movimento lento: qui si cerca controllo della cuffia, non forza. Apre la seduta perché prepara la spalla alle spinte che vengono dopo."
        },
        {
          id: 'pec-deck-inversa',
          name: 'Pec deck inversa',
          group: 'spalle',
          equipment: 'macchine',
          sets: 3, reps: '12-20', restSec: 60,
          shoulder: 'safe',
          alts: [
            { id: 'y-raise', name: 'Y raise prono su panca inclinata', equipment: 'manubri', shoulder: 'rehab', note: "Pancia in giù su panca a 30°, braccia distese a Y, pollici in alto. Carico bassissimo: conta sentire le scapole scendere e avvicinarsi. Lavora i trapezi bassi, che è una zona diversa dai deltoidi posteriori." },
            { id: 'scapular-pull', name: 'Scapular pull-down alla lat machine', equipment: 'cavi', note: "A braccia tese: i gomiti non si piegano, abbassi solo le scapole di pochi centimetri. Sembra che non succeda niente ed è il punto." }
          ],
          note: "Seduto al contrario rispetto alle croci, petto contro lo schienale, braccia quasi tese che si aprono all'indietro all'altezza delle spalle. Porta il movimento con i gomiti, non con le mani, e fermati quando le braccia sono in linea con il busto. Entra in apertura perché i deltoidi posteriori e i romboidi sono i muscoli che tengono indietro le spalle tutto il giorno mentre tu sei alla tastiera: allenarli è la cosa più diretta che puoi fare per la zona fra le scapole."
        },
        {
          id: 'panca-manubri',
          name: 'Panca piana con manubri',
          group: 'petto',
          equipment: 'manubri',
          sets: 4, reps: '6-10', restSec: 150,
          shoulder: 'caution',
          alts: [
            { id: 'panca-bilanciere', name: 'Panca piana con bilanciere', equipment: 'bilanciere', shoulder: 'caution', note: "Presa poco più larga delle spalle, scapole addotte e ferme, discesa controllata fino a sfiorare il petto. Il bilanciere blocca il polso in estensione sotto carico, quindi tienilo per i periodi in cui i polsi stanno bene, e con il polso impilato sull'avambraccio." },
            { id: 'chest-press-macchina', name: 'Chest press a macchina', equipment: 'macchine', note: "Sedile regolato in modo che le maniglie partano all'altezza dello sterno. Traiettoria guidata: è la spinta più gentile che hai per spalle e polsi." }
          ],
          note: "Schiena appoggiata con le scapole addotte e ferme, piedi a terra. Manubri a presa leggermente ruotata, gomiti a circa 45° dal busto e mai a 90°. Scendi fino a quando il braccio è parallelo al pavimento, senza andare sotto il piano della panca. Con i manubri l'avambraccio può ruotare liberamente, e questo toglie al polso il vincolo che gli dà il bilanciere."
        },
        {
          id: 'seal-row',
          name: 'Seal row',
          group: 'schiena',
          equipment: 'manubri',
          sets: 4, reps: '8-12', restSec: 120,
          shoulder: 'safe',
          alts: [
            { id: 'rematore-appoggio', name: 'Rematore a macchina con appoggio al petto', equipment: 'macchine', note: "Petto contro il cuscino, tiri con le scapole e chiudi tenendo un istante. Stesso principio del seal row con un montaggio più semplice, se la panca alta non c'è." },
            { id: 'rematore-tbar', name: 'Rematore a T-bar', equipment: 'bilanciere', note: "Bilanciere incastrato a un'estremità, carico solo sull'altra. A parità di sforzo il numero sul disco è molto più basso che a macchina." }
          ],
          note: "Sdraiato a pancia in giù su una panca alta, il petto appoggiato e le braccia che pendono libere con i manubri. Tiri verso i fianchi tenendo i gomiti vicini al corpo e chiudi le scapole. Se la panca non è abbastanza alta, mettici dei rialzi sotto le gambe. È la novità più importante della scheda: è l'unica tirata pesante in cui il busto non regge niente, e reggere il busto flesso sotto carico è esattamente ciò che ti affatica fra le scapole. In più non puoi usare slancio, quindi il carico che segni è quello vero."
        },
        {
          id: 'trazioni-neutre',
          name: 'Trazioni presa neutra',
          group: 'schiena',
          equipment: 'corpo libero',
          sets: 4, reps: '6-10', restSec: 120,
          shoulder: 'safe',
          alts: [
            { id: 'trazioni-assistite-neutra', name: 'Trazioni assistite presa neutra', equipment: 'macchine', note: "Il numero è il contrappeso della macchina: più è alto, più sei assistito. È l'unico esercizio in cui un carico che scende è un progresso. Serve per le serie di scarico, quando le ripetizioni a corpo libero finiscono." },
            { id: 'lat-neutra', name: 'Lat machine presa neutra', equipment: 'cavi', note: "Presa stretta neutra, tiri verso lo sterno e mai dietro la nuca. Qui puoi graduare il carico serie per serie, cosa che a corpo libero non puoi fare." }
          ],
          note: "Presa neutra sulle maniglie parallele, parti da braccia distese con le scapole già attive, sali fino a portare il mento sopra le mani e scendi controllato. Non dondolare. Le fai a corpo libero da novembre, quindi ormai è un esercizio di forza e non più assistito: quando chiudi tutte le serie in cima al range, aggiungi peso con la cintura invece di fare più ripetizioni."
        },
        {
          id: 'shoulder-press-macchina',
          name: 'Shoulder press a macchina',
          group: 'spalle',
          equipment: 'macchine',
          sets: 3, reps: '8-12', restSec: 120,
          shoulder: 'caution',
          alts: [
            { id: 'landmine-press', name: 'Landmine press', equipment: 'bilanciere', shoulder: 'caution', note: "Bilanciere incastrato a terra a un'estremità, lo spingi in diagonale verso l'alto con una mano, presa neutra. L'angolo è a metà fra orizzontale e verticale: è la spinta sopra la testa che la spalla tollera meglio quando quella vera dà fastidio." },
            { id: 'lento-manubri-neutro', name: 'Lento avanti con manubri, presa neutra', equipment: 'manubri', shoulder: 'caution', note: "Seduto con schienale, presa a martello con i palmi che si guardano. Carico del singolo manubrio. Chiede più stabilizzazione della macchina, quindi è il passo successivo quando la spalla regge." },
            { id: 'panca-inclinata-45', name: 'Panca inclinata 45° con manubri', equipment: 'manubri', shoulder: 'caution', note: "Schienale alto, presa neutra: una via di mezzo fra spinta orizzontale e verticale, che carica la spalla meno del lento avanti." }
          ],
          note: "Seduto con la schiena contro lo schienale, maniglie all'altezza delle spalle, spingi verso l'alto senza bloccare i gomiti e scendi fino a che le mani sono all'altezza del mento, non più in basso. La traiettoria guidata è il motivo per cui questo slot è a macchina: è la spinta verticale che carica meno la spalla e che non ti chiede di stabilizzare con il polso."
        },
        {
          id: 'alzate-cavo-unilaterale',
          name: 'Alzate laterali a un braccio al cavo',
          group: 'spalle',
          equipment: 'cavi',
          sets: 3, reps: '12-20', restSec: 60,
          shoulder: 'caution',
          supersetWith: 'intrarotazioni',
          alts: [
            { id: 'alzate-laterali', name: 'Alzate laterali con manubri', equipment: 'manubri', note: "In piedi, manubri lungo i fianchi, sali fino all'altezza della spalla. Con i manubri la tensione è quasi nulla in basso e massima in alto, al contrario del cavo." },
            { id: 'alzate-cavo', name: 'Alzate laterali ai cavi a due braccia', equipment: 'cavi', note: "Cavi incrociati davanti al corpo, sali con entrambe le braccia. Più rapido del lato per lato, ma controlli meno il singolo braccio." }
          ],
          note: "In piedi di fianco al cavo basso, la maniglia nella mano lontana che passa davanti al corpo, sali fino all'altezza della spalla con il gomito leggermente piegato. Un lato per volta, tenendoti con l'altra mano. Rispetto ai manubri il cavo tiene tensione anche in basso, dove il deltoide è allungato, ed è lì che il lavoro conta di più. Un lato per volta ti permette anche di non trascinare il destro dietro al sinistro."
        },
        {
          id: 'intrarotazioni',
          name: 'Intrarotazioni ai cavi',
          group: 'spalle',
          equipment: 'cavi',
          sets: 3, reps: '15 per lato', restSec: 60,
          shoulder: 'rehab',
          supersetWith: 'alzate-cavo-unilaterale',
          alts: [
            { id: 'intrarotazioni-elastico', name: 'Intrarotazioni con elastico', equipment: 'corpo libero', shoulder: 'rehab', note: "Elastico ancorato di lato all'altezza del fianco, gomito al fianco, porti l'avambraccio verso l'ombelico. Lento, senza usare il busto." }
          ],
          note: "Di fianco al cavo basso, gomito bloccato al fianco, porti l'avambraccio verso l'ombelico contro la resistenza. È il movimento opposto delle extrarotazioni e serve a tenere in equilibrio i due lati della cuffia. In superserie con le alzate: alterni le due senza recuperare in mezzo."
        },
        {
          id: 'curl-inclinato',
          name: 'Curl su panca inclinata',
          group: 'braccia',
          equipment: 'manubri',
          sets: 3, reps: '8-12', restSec: 60,
          shoulder: 'safe',
          supersetWith: 'pushdown-corda',
          alts: [
            { id: 'curl-martello', name: 'Curl a martello', equipment: 'manubri', note: "Presa neutra con i palmi che si guardano, gomiti fermi al fianco. È il curl che il polso tollera meglio, e lavora anche il brachiale sotto il bicipite." },
            { id: 'curl-ez', name: 'Curl con bilanciere EZ', equipment: 'bilanciere', note: "Presa sulle inclinazioni: è l'unico bilanciere che non forza il polso in supinazione piena. Gomiti fermi al fianco." },
            { id: 'curl-manubri', name: 'Curl con manubri in piedi', equipment: 'manubri', note: "In piedi, puoi ruotare il polso durante la salita invece di tenerlo bloccato. Versione base, meno allungamento del curl inclinato." }
          ],
          note: "Seduto su una panca inclinata a 45-60° con le braccia che pendono indietro, curl senza muovere il gomito in avanti. La posizione tiene la spalla estesa, quindi il capo lungo del bicipite parte già allungato: è il motivo per cui questa versione stimola più di quella in piedi a parità di carico. Userai meno peso del solito, ed è normale."
        },
        {
          id: 'pushdown-corda',
          name: 'Pushdown ai cavi con corda',
          group: 'braccia',
          equipment: 'cavi',
          sets: 3, reps: '8-12', restSec: 60,
          shoulder: 'safe',
          supersetWith: 'curl-inclinato',
          alts: [
            { id: 'pushdown', name: 'Pushdown ai cavi con barra', equipment: 'cavi', note: "Barra dritta: il polso resta in estensione sotto carico. Qui sta lo storico dei carichi fatti con la barra, che non si confrontano con quelli della corda." },
            { id: 'french-press', name: 'French press con manubri', equipment: 'manubri', shoulder: 'caution', note: "Gomiti stretti e fermi, la spalla non si muove. Presa neutra: carica poco il polso ma chiede più controllo alla spalla." }
          ],
          note: "Corda al cavo alto, gomiti fermi al fianco, estendi e separa le due estremità della corda alla fine del movimento. La presa neutra lascia il polso allineato all'avambraccio, cosa che la barra dritta non fa. In superserie con il curl."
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
          note: "Corda al cavo all'altezza degli occhi, tiri verso la fronte tenendo i gomiti alti e finisci ruotando le mani all'indietro, come se mostrassi i bicipiti. Apre la seduta come le extrarotazioni aprono l'altra."
        },
        {
          id: 'trazioni-supine',
          name: 'Trazioni presa supina',
          group: 'schiena',
          equipment: 'corpo libero',
          sets: 4, reps: '6-10', restSec: 120,
          shoulder: 'safe',
          alts: [
            { id: 'trazioni-assistite-supina', name: 'Trazioni assistite presa supina', equipment: 'macchine', note: "Il numero è il contrappeso: più scende, meno sei assistito. Serve per le serie di scarico quando le ripetizioni a corpo libero finiscono." },
            { id: 'lat-supina', name: 'Lat machine presa supina', equipment: 'cavi', note: "Presa supina alla larghezza delle spalle, tiri verso la parte alta dell'addome. Permette di graduare il carico, cosa che a corpo libero non puoi." }
          ],
          note: "Presa supina alla larghezza delle spalle, parti a braccia distese e sali portando il petto verso la sbarra, non il mento. La presa supina mette il bicipite in posizione forte, quindi qui farai più ripetizioni che in presa neutra: sono due esercizi separati e i numeri non si confrontano."
        },
        {
          id: 'panca-inclinata-manubri',
          name: 'Panca inclinata 30° con manubri',
          group: 'petto',
          equipment: 'manubri',
          sets: 4, reps: '8-12', restSec: 120,
          shoulder: 'caution',
          alts: [
            { id: 'chest-press-inclinata', name: 'Chest press inclinata a macchina', equipment: 'macchine', note: "Schienale inclinato, traiettoria guidata. Il numero è il carico totale della macchina, non per braccio." },
            { id: 'chest-press-inclinata-cavi', name: 'Chest press inclinata ai cavi dal basso', equipment: 'cavi', note: "Da seduto con i cavi che partono dal basso: carichi più bassi e graduabili, e tensione che resta anche in chiusura." }
          ],
          note: "Schienale a 30°, non di più: più si alza, più il lavoro passa dalla parte alta del petto alla spalla. Manubri che partono all'altezza delle clavicole, gomiti a 45°, spingi verso l'alto e leggermente indietro. Carico del singolo manubrio."
        },
        {
          id: 'pullover-cavo',
          name: 'Pullover ai cavi a braccia tese',
          group: 'schiena',
          equipment: 'cavi',
          sets: 3, reps: '12-15', restSec: 75,
          shoulder: 'safe',
          alts: [
            { id: 'pulley-neutro', name: 'Pulley basso presa neutra', equipment: 'cavi', note: "Busto fermo, tiri con le scapole prima che con le braccia. Tirata orizzontale completa, con il bicipite che partecipa." }
          ],
          note: "In piedi davanti al cavo alto con una corda o una barra, braccia quasi tese e gomiti appena piegati e bloccati, porti le braccia verso le cosce facendo un arco. Il gomito non si piega mai: se si piega è diventata una lat machine. Movimento nuovo e utile proprio perché il bicipite non partecipa, quindi il dorsale lavora da solo e non si ferma perché le braccia si sono stancate prima."
        },
        {
          id: 'rematore-cavo-unilaterale',
          name: 'Rematore a un braccio al cavo',
          group: 'schiena',
          equipment: 'cavi',
          sets: 3, reps: '10-15', restSec: 75,
          shoulder: 'safe',
          alts: [
            { id: 'rematore-manubrio', name: 'Rematore con manubrio singolo', equipment: 'manubri', note: "Appoggio su panca con una mano e un ginocchio, carico del singolo manubrio. La tensione cala in alto, al contrario del cavo." }
          ],
          note: "In ginocchio o in piedi davanti al cavo basso, una maniglia per volta, parti lasciando che la scapola si allunghi in avanti e tiri portando il gomito indietro lungo il fianco. L'allungamento iniziale è la parte che il rematore con manubrio non ti dà, perché lì in basso la tensione sparisce. Un lato per volta ti fa anche accorgere se uno tira più dell'altro."
        },
        {
          id: 'croci-cavi',
          name: 'Croci ai cavi',
          group: 'petto',
          equipment: 'cavi',
          sets: 3, reps: '12-20', restSec: 60,
          shoulder: 'caution',
          alts: [
            { id: 'pec-deck', name: 'Pec deck', equipment: 'macchine', note: "Seduto, avambracci contro i cuscinetti, chiudi davanti al petto. Traiettoria guidata e zero coinvolgimento del polso: la versione da usare quando i polsi danno fastidio." },
            { id: 'chest-press-cavi', name: 'Chest press ai cavi', equipment: 'cavi', note: "Spinta orizzontale ai cavi, carico del singolo stack e non la somma dei due. È una spinta, non un'apertura: le braccia si piegano." }
          ],
          note: "Cavi all'altezza delle spalle, un passo avanti, gomiti leggermente piegati e fissi, chiudi le braccia davanti al petto come se abbracciassi qualcuno. Le braccia non si piegano durante il movimento: se si piegano è diventata una spinta. Primo esercizio di isolamento per il petto che fai: finora avevi solo spinte, e la croce carica il pettorale in allungamento dove la spinta non arriva. Carico basso e controllo, non è un movimento da spingere."
        },
        {
          id: 'curl-martello',
          name: 'Curl a martello',
          group: 'braccia',
          equipment: 'manubri',
          sets: 3, reps: '10-12', restSec: 60,
          shoulder: 'safe',
          supersetWith: 'french-press',
          alts: [
            { id: 'curl-martello-cavi', name: 'Curl a martello ai cavi con corda', equipment: 'cavi', note: "Corda al cavo basso, presa a martello, gomiti fermi. Tensione costante su tutto l'arco, che con i manubri non hai in alto." },
            { id: 'curl-cavi', name: 'Curl ai cavi', equipment: 'cavi', note: "Cavo basso, tensione costante. Con la barra dritta il polso resta bloccato in supinazione: se dà fastidio usa la corda." }
          ],
          note: "Presa neutra con i palmi che si guardano, gomiti fermi al fianco, sali senza portare il gomito in avanti. Oltre al bicipite lavora il brachiale, che sta sotto e spinge in fuori il braccio quando cresce. Carico del singolo manubrio. In superserie con il french press."
        },
        {
          id: 'french-press',
          name: 'French press con manubri',
          group: 'braccia',
          equipment: 'manubri',
          sets: 3, reps: '10-12', restSec: 60,
          shoulder: 'caution',
          supersetWith: 'curl-martello',
          alts: [
            { id: 'estensioni-overhead-cavo', name: 'Estensioni sopra la testa ai cavi', equipment: 'cavi', note: "Di spalle al cavo basso con la corda sopra la testa, estendi in avanti tenendo i gomiti stretti e fermi. Tensione costante nel punto di massimo allungamento del tricipite." },
            { id: 'pushdown-corda', name: 'Pushdown ai cavi con corda', equipment: 'cavi', note: "Corda al cavo alto, gomiti al fianco, separi le estremità in chiusura. Carica il tricipite accorciato invece che allungato." }
          ],
          note: "Seduto o in piedi, manubri sopra la testa a presa neutra, scendi dietro la nuca piegando solo i gomiti e tenendoli stretti. La spalla non si muove: se si apre, il carico è troppo. Lavora il capo lungo del tricipite, che è quello che il pushdown non raggiunge perché lì la spalla è già estesa."
        },
        {
          id: 'pallof',
          name: 'Pallof press',
          group: 'core',
          equipment: 'cavi',
          sets: 2, reps: '12 per lato', restSec: 45,
          shoulder: 'safe',
          alts: [
            { id: 'plank-laterale', name: 'Plank laterale', equipment: 'corpo libero', note: "Su un gomito, bacino alto e corpo allineato visto di lato. Registra i secondi per lato e lascia il carico a 0." }
          ],
          note: "In piedi di fianco al cavo all'altezza del petto, mani al centro dello sterno, estendi le braccia in avanti e resisti alla rotazione. Il busto non deve girare di un grado: il lavoro è tutto nel non farlo muovere."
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
    'Doppia progressione: resta sullo stesso carico finché non chiudi tutte le serie al limite alto del range, poi aumenta dello scatto più piccolo disponibile e riparti dal limite basso.',
    'Il limite alto vale per tutte le serie, non solo per la prima. Se l\'ultima cade sempre, il carico di partenza è troppo alto.',
    'Chiudi ogni serie con 1-2 ripetizioni in canna. Per l\'ipertrofia la serie tirata a cedimento costa recupero senza aggiungere stimolo, e ti mangia le serie successive.',
    'Recuperi pieni sui fondamentali, 2-3 minuti. I recuperi corti restano solo sulle coppie in superserie, dove non recuperi fra i due esercizi ma solo a fine coppia.',
    'Sulle trazioni, quando chiudi tutte le serie in cima al range, aggiungi peso con la cintura invece di fare più ripetizioni.',
    'Alle trazioni assistite il numero è il contrappeso: lì un carico che scende è un progresso.',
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
    { id: 'hack-squat', name: 'Hack squat', group: 'gambe', equipment: 'macchine' },
    { id: 'hip-thrust', name: 'Hip thrust con bilanciere', group: 'gambe', equipment: 'bilanciere' },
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
