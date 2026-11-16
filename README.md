# Gym-rat

Dashboard per la gestione degli allenamenti in palestra: una scheda full body
A/B/C su tre sedute settimanali, il registro delle serie da compilare mentre ti
alleni e i grafici per vedere se i carichi stanno salendo.

Nessun framework, nessuna dipendenza, nessun passaggio di build: sono file
statici che si aprono e basta.

## Come si usa

Apri `index.html` nel browser. Funziona anche facendo doppio clic sul file, ma
per usarla dal telefono conviene pubblicarla:

- **GitHub Pages** — nelle impostazioni del repository, sezione *Pages*, scegli
  il branch e la cartella radice. Dopo un minuto la dashboard è raggiungibile da
  qualsiasi dispositivo.
- **In locale** — `python3 -m http.server` dentro la cartella del progetto, poi
  apri `http://localhost:8000` dal computer o dal telefono sulla stessa rete.

Dal telefono, "Aggiungi a schermata Home" la fa comportare come un'app.

## Le cinque sezioni

| Sezione | A cosa serve |
| --- | --- |
| **Oggi** | Quale sessione tocca, sessioni della settimana, volume, durata media |
| **Allenati** | La sessione dal vivo: serie, carichi, ripetizioni, cronometro |
| **Storico** | Ogni allenamento concluso, serie per serie, correggibile a posteriori |
| **Progressi** | Andamento dei carichi per esercizio, volume per settimana e per gruppo muscolare |
| **Programma** | La scheda completa con note di esecuzione e alternative |

Durante la sessione ogni esercizio arriva già precompilato con i carichi
dell'ultima volta: se ripeti gli stessi numeri devi solo spuntare la serie.
Puoi aggiungere o togliere serie al volo. Se chiudi il browser a metà
allenamento, la sessione resta aperta e la ritrovi dov'eri.

Ogni slot della scheda elenca gli attrezzi con cui puoi svolgerlo, tutti
visibili insieme con quello in corso evidenziato: si vede a colpo d'occhio se
stai facendo il goblet squat, la leg press o l'hack squat. Ogni attrezzo ha uno
storico separato — la shoulder press a macchina non finisce nei progressi del
lento con manubri, e i loro carichi non sono confrontabili — e la seduta
successiva riparte da quello che hai usato l'ultima volta.

Una serie spuntata con 0 ripetizioni vale "saltato" e non viene archiviata.

Una sessione già archiviata si corregge da **Storico → Correggi**: carichi,
ripetizioni, note, unità di misura e quale delle due varianti hai davvero
svolto. Cambiando variante le serie si spostano sul movimento giusto senza
doverle ridigitare, e finché non premi Salva lo storico resta com'era.

## Il programma

Upper / Lower / Upper, tre sedute a settimana. Obiettivo ipertrofia: volume
alto sui gruppi grandi, recuperi pieni sui fondamentali, superserie solo sugli
isolamenti piccoli dove servono a far stare la seduta nell'ora.

- **L — Bassa** (20 serie): squat, stacco rumeno, leg press, leg curl, calf,
  plank sui gomiti
- **U1 — Alta A** (31 serie): panca con manubri, rematore con appoggio,
  shoulder press, lat neutra, più spalle e braccia in superserie
- **U2 — Alta B** (30 serie): trazioni supine, panca inclinata, pulley, chest
  press ai cavi, più braccia e spalle in superserie

Le due sedute alte sono entrambe complete, non una di spinta e una di tirata:
così petto, schiena e spalle lavorano due volte a settimana invece di una. È
quello che conta di più per l'ipertrofia, visto che la seduta bassa resta una.
La bassa è prima nel giro perché è quella che si tende a saltare.

Tre vincoli, tutti presi dalle note delle sedute vere. I **polsi**: niente
carico sul polso in estensione, quindi manubri invece del bilanciere in panca,
corda invece della barra al pushdown, curl a martello o EZ, plank sui gomiti.
Le **scapole e i trapezi**: Y raise e face pull aprono le sedute alte, la
tirata pesante resta con appoggio al petto, e il defaticamento tiene mobilità
cervicale e toracica. Le **spalle**: la destra operata alla cuffia non dà più
fastidio, la sinistra ne ha dato a settembre sulla spinta verticale, che
infatti resta guidata.

Le schede precedenti restano riconoscibili nello storico: ogni seduta archivia
il nome del programma con cui è stata svolta, quindi cambiare scheda non
rietichetta il passato, e le sedute vecchie restano correggibili.

## I dati

Tutto è salvato in `localStorage`, sul dispositivo che stai usando. Non c'è un
server e non serve un account, ma vuol dire anche che:

- svuotare i dati del browser cancella lo storico;
- telefono e computer hanno archivi separati.

Dalla sezione **Dati** si esporta un backup JSON e lo si reimporta altrove: è
anche il modo per allineare telefono e computer.

Sempre da **Dati** si sceglie l'unità di misura, chili o libbre. Ogni sessione
conserva l'unità con cui è stata registrata, quindi cambiarla non riscrive il
passato: lo storico mostra i carichi come li hai inseriti, mentre volumi,
grafici e carichi precompilati vengono convertiti nell'unità in uso.

## Struttura

```
index.html          markup e navigazione
assets/styles.css   stile, temi chiaro e scuro, layout responsive
js/data.js          il programma: sedute, esercizi, note, alternative
js/store.js         localStorage, statistiche, export e import
js/charts.js        grafici SVG generati a mano, senza librerie
js/app.js           viste, routing e gestione della sessione dal vivo
```

Per cambiare la scheda basta modificare `js/data.js`: aggiungere un esercizio
significa aggiungere un oggetto all'array della sessione, con `id` univoco,
serie, ripetizioni, recupero e alternativa. Il resto dell'app si adegua da solo,
grafici compresi.
