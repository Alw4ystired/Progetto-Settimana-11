# 🎵 Progetto settimana 11 - Spotify in Redux

![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.4.3-646CFF?logo=vite&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.16.0-764ABC?logo=redux&logoColor=white)
![React Redux](https://img.shields.io/badge/React%20Redux-9.3.1-764ABC?logo=redux&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-8.5.5-CA4245?logo=reactrouter&logoColor=white)
![React Bootstrap](https://img.shields.io/badge/React%20Bootstrap-2.10.10-41E0FD?logo=reactbootstrap&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?logo=bootstrap&logoColor=white)
![React Icons](https://img.shields.io/badge/React%20Icons-5.7.0-E91E63?logo=react&logoColor=white)
![Deezer](https://img.shields.io/badge/Deezer-API-A238FF?logo=deezer&logoColor=white)

**Clone di Spotify in React e Redux**: cerca i brani con l'API di Deezer, ascoltali con un vero player (anteprime di 30 secondi), salvali nei preferiti e raccoglili in playlist personali. Ha una Home a caroselli, la pagina degli artisti e degli album, "Ascoltati di recente", riproduzione casuale e ripetizione, tema chiaro e scuro. Tutto lo stato dell'app vive in **Redux Toolkit**, con **RTK Query** per artisti e album.

Progetto settimanale del modulo React (Settimana 11) del corso AI Full-Stack Developer FS0326 di Epicode.

---

## 📸 Screenshots

### 🏠 Homepage

Quattro sezioni (Ascoltati di recente, Rock Classics, Pop Culture, Hip Hop) che scorrono in caroselli, con la sidebar a sinistra, la navbar in alto e il player in basso.

<p align="center">
  <img src="src/assets/img/homepage.png" alt="Homepage con la sidebar, la navbar in alto, i caroselli dei brani e il player" width="100%">
</p>

### ▶️ Player

Brano in riproduzione con barra di avanzamento cliccabile, shuffle, ripeti e volume. Il brano corrente ha il titolo in verde sulla sua card.

<p align="center">
  <img src="src/assets/img/player.png" alt="Player con i controlli, la barra di avanzamento e il volume" width="100%">
</p>

### 🔍 Ricerca e ordinamento

La ricerca parte con almeno 3 caratteri. I risultati si ordinano per rilevanza, titolo o durata.

<p align="center">
  <img src="src/assets/img/ricerca%20e%20ordinamento.png" alt="Risultati di ricerca con i pulsanti di ordinamento" width="100%">
</p>

### ❤️ Preferiti

Numero di brani, durata totale, "Riproduci tutti" e "Svuota". Il badge accanto alla voce nella sidebar segue il conteggio.

<p align="center">
  <img src="src/assets/img/preferiti.png" alt="Pagina dei preferiti con il riepilogo e i pulsanti" width="100%">
</p>

### 💿 Pagina album

L'album come lista di brani: numero o play, titolo, artista, cuore, pulsante delle playlist e durata.

<p align="center">
  <img src="src/assets/img/pagina%20album.png" alt="Pagina di un album con la lista dei brani" width="100%">
</p>

### 📚 Playlist personali

Un menu con le playlist si apre dal pulsante "+" accanto al cuore: un clic aggiunge o toglie il brano.

**Playlist vuota**: ancora nessuna playlist, con il pulsante per crearne una.

<p align="center">
  <img src="src/assets/img/playlist%20vuota.png" alt="Pagina Playlist ancora vuota con il pulsante per creare una playlist" width="100%">
</p>

**Aggiungi alla playlist**: il menu "+" accanto al cuore di un brano.

<p align="center">
  <img src="src/assets/img/playlist%20aggiungi%20alla.png" alt="Menu del pulsante + per aggiungere un brano a una playlist" width="100%">
</p>

**Playlist piena**: l'elenco delle playlist create, con il numero di brani.

<p align="center">
  <img src="src/assets/img/playlist%20piena.png" alt="Pagina Playlist con le playlist create" width="100%">
</p>

**Pagina di una playlist**: i brani, con play, cuore, durata e pulsante per toglierli.

<p align="center">
  <img src="src/assets/img/playlist%20pagina.png" alt="Pagina di una playlist con la lista dei brani" width="100%">
</p>

### 🌗 Tema chiaro

Il tema si cambia dal pulsante in alto a destra e si ricorda tra una visita e l'altra.

<p align="center">
  <img src="src/assets/img/tema%20chiaro.png" alt="Homepage con il tema chiaro" width="100%">
</p>

### 📱 Versione mobile

Sotto i 992px la sidebar lascia il posto a una barra in alto con le voci, la ricerca e il pulsante del tema.

<p align="center">
  <img src="src/assets/img/versione%20mobile.png" alt="Versione mobile con la barra in alto" width="50%">
</p>

---

## 📑 Indice

- [Tecnologie](#-tecnologie)
- [Avvio del progetto](#-avvio-del-progetto)
- [Rotte](#️-rotte)
- [Funzionalità](#-funzionalità)
- [Redux Toolkit e RTK Query](#-redux-toolkit-e-rtk-query)
- [Il player audio](#-il-player-audio)
- [Gestione degli errori](#️-gestione-degli-errori)
- [Struttura del progetto](#-struttura-del-progetto)
- [Note tecniche](#-note-tecniche)
- [Autore](#-autore)

---

## 🧰 Tecnologie

| Strumento | Uso |
|---|---|
| **React 19** | Interfaccia a componenti funzione con gli hook (`useState`, `useEffect`, `useRef`) |
| **Vite 8** | Server di sviluppo e build |
| **Redux Toolkit** | `configureStore`, `createSlice`, `createAsyncThunk` ed `extraReducers` per tutto lo stato dell'app |
| **RTK Query** | `createApi` e `fetchBaseQuery` per le pagine di artisti e album, con cache e hook generati |
| **React Redux** | `Provider`, `useSelector` e `useDispatch` |
| **React Router 8** | Rotte, rotte dinamiche (`/artista/:nome`, `/album/:id`, `/playlist/:id`), layout condiviso con `<Outlet />`, `Link`, `NavLink`, `useParams`, `useSearchParams`, `useNavigate` |
| **React Bootstrap / Bootstrap 5.3** | Griglia, Form, Button, Alert, Badge, Carousel, Popover e Navbar (tema con `data-bs-theme`) |
| **Context API** | Tema chiaro/scuro (`ThemeProvider` e `useTheme`) |
| **react-icons** | Icone dell'interfaccia (Font Awesome, Ionicons, Material Design) |
| **API di Deezer** | Ricerca dei brani (`/search`) e album (`/album/:id`), tramite il proxy `striveschool-api.herokuapp.com` |
| **oxlint** | Linter |

---

## 🚀 Avvio del progetto

1. **Installa le dipendenze**
   ```bash
   npm install
   ```

2. **Avvia il server di sviluppo**
   ```bash
   npm run dev
   ```
   L'app è disponibile su `http://localhost:5173`. Non serve nessuna chiave API.

Altri comandi:

| Comando | Cosa fa |
|---|---|
| `npm run build` | Crea la versione ottimizzata nella cartella `dist` |
| `npm run preview` | Serve in locale la build, per controllarla prima di pubblicarla |
| `npm run lint` | Controlla il codice con oxlint |

---

## 🗺️ Rotte

| Indirizzo | Pagina |
|---|---|
| `/` | Home con "Ascoltati di recente" e le sezioni a caroselli |
| `/search?q=...` | Risultati della ricerca, con ordinamento |
| `/preferiti` | Brani preferiti |
| `/artista/:nome` | Brani di un artista (es. `/artista/Queen`) |
| `/album/:id` | Album con la lista dei brani |
| `/playlist` | Elenco delle playlist, con il modulo per crearne una |
| `/playlist/:id` | Una playlist |
| `*` | Pagina 404 |

Sidebar e player sono condivisi da tutte le pagine: la rotta genitore mostra il `Layout` e la pagina corrente compare al posto di `<Outlet />`. Il player resta quindi sempre montato, e la musica non si interrompe cambiando pagina.

---

## ✅ Funzionalità

### 🧭 Navigazione

- **Sidebar** con logo, le voci Home, Preferiti (con il numero dei brani) e Playlist, e la ricerca. La voce della pagina corrente si evidenzia da sola con `NavLink`.
- **Navbar in alto** con i link Di tendenza, Podcast, Generi, Nuove uscite e Scopri (per ora solo grafici) e il pulsante del tema. Resta ferma in alto mentre si scorre, con uno sfondo semitrasparente sfocato.
- **Sotto i 992px** la sidebar sparisce e compare una barra in alto con le stesse voci (prese dallo stesso elenco, `NAV_ITEMS`), la ricerca, il pulsante del tema e la voce "Risultati di ricerca" dell'ultima ricerca fatta.

### 🏠 Home

- Tre sezioni (**Rock Classics**, **Pop Culture**, **Hip Hop**) con 12 brani ciascuna, che scorrono in un **carosello** di React Bootstrap: 2, 3 o 4 card per slide a seconda della larghezza, con le frecce ai lati.
- **Ascoltati di recente**: in cima, solo dopo aver ascoltato almeno un brano. Tiene gli ultimi 12, senza doppioni, e si ricorda anche dopo un refresh.
- Ogni sezione si carica da sola e mostra il proprio caricamento o il proprio errore: se una fallisce, le altre funzionano.

### 🎴 Card dei brani

- Copertina con il pulsante play che compare al passaggio del mouse (su telefono e tablet è sempre visibile), titolo, artista e album, entrambi **link** alle rispettive pagine.
- Il brano in riproduzione ha il titolo in verde e il pulsante diventa pausa.
- **Cuore** per i preferiti e **"+"** per le playlist.

### 🔍 Ricerca

- Parte con **GO** o con Invio, solo con almeno 3 caratteri; sotto il limite il pulsante resta spento.
- Il testo cercato resta nel campo anche dopo un refresh, perché viene letto dall'indirizzo (`?q=`).
- **Ordinamento** dei risultati per rilevanza, titolo (alfabetico, ignorando maiuscole e accenti) o durata.

### ❤️ Preferiti

- Il cuore aggiunge e toglie un brano; la pagina mostra il numero dei brani e la **durata totale**.
- **Riproduci tutti** fa partire la coda dal primo brano, **Svuota** chiede conferma prima di cancellare.
- Si salvano nel `localStorage` e tornano al refresh.

### 💿 Album e artisti

- **Pagina artista**: foto e brani, presi con RTK Query. Si tengono solo i brani di quell'artista, perché la ricerca dell'API restituisce anche brani di altri che contengono quel nome.
- **Pagina album**: copertina, artista, data di uscita, numero di brani, durata e **lista di brani** con numero (che al passaggio del mouse diventa il play), titolo, artista, cuore, "+" e durata. **Riproduci l'album** mette tutto l'album in coda.

### 📚 Playlist personali

- Si creano dalla pagina `/playlist` (nome fino a 40 caratteri, solo se non vuoto).
- Il pulsante **"+"** accanto al cuore apre un menu con le playlist: un clic aggiunge il brano, un altro lo toglie, e il segno di spunta mostra dove è già. Se non ci sono playlist il menu propone di crearne una.
- La pagina di una playlist ha **Riproduci**, **Rinomina** ed **Elimina** (con conferma) e il cestino su ogni riga.
- La copertina della playlist è quella del primo brano.
- Si salvano nel `localStorage`.

### 🌗 Tema chiaro e scuro

- Il pulsante in alto a destra (solo icona) cambia tema; la scelta si ricorda e, alla prima visita, si parte dal tema scuro.
- Il tema vive in un **Context**, non in Redux: serve solo all'aspetto e non cambia i dati dell'app.
- Cambiano solo le variabili CSS (`--bg`, `--text`, `--accent`...) e pochi colori scritti a mano; tutta l'app si adegua da sola.

### 🚫 Pagina 404

- Per ogni indirizzo che non esiste, dentro il layout (sidebar e player restano), con il link per tornare alla home.

### 📱 Responsive

- Griglie e caroselli: 2 card per riga su telefono, 3 su tablet, 4 su desktop.
- Sotto i 768px nel player sparisce il volume, e sotto i 992px la sidebar diventa la barra in alto.

---

## 🧠 Redux Toolkit e RTK Query

Tutto lo stato dell'app passa da un solo store, creato con `configureStore`:

| Slice | Contenuto | Salvato |
|---|---|---|
| `songs` | Le tre sezioni della Home e l'ultima ricerca, ognuna con `items`, `status` ed `error` | No |
| `liked` | I brani preferiti (brani interi, non solo l'id) | `localStorage` |
| `recent` | Gli ultimi 12 brani ascoltati | `localStorage` |
| `playlists` | Le playlist: `{ id, name, songs }` | `localStorage` |
| `player` | Coda, indice del brano, play/pausa, shuffle, ripeti e volume | No |
| `deezerApi` | La cache di RTK Query per artisti e album | No |

### 🎯 Una sola action per far partire un brano

Cliccare una card, premere Successivo, finire un brano, riprodurre un album: tutto passa da **`playQueue({ songs, index })`**. Il `playerSlice` la usa per cambiare coda e brano, e il `recentSlice` la ascolta con **`extraReducers`** per aggiornare "Ascoltati di recente". Una action, due slice che reagiscono: nessun punto del codice si dimentica di registrare un brano ascoltato.

### 🌐 Chiamate con `createAsyncThunk`

- **`fetchSection`** carica le sezioni della Home. L'opzione `condition` legge lo stato prima di partire e salta le sezioni già caricate: tornando alla Home non si rifanno le chiamate (e si evita anche la doppia chiamata di StrictMode in sviluppo).
- **`searchSongs`** esegue la ricerca. La pagina tiene la Promise restituita da `dispatch` e chiama `.abort()` nella cleanup dell'effetto: una ricerca vecchia non sovrascrive mai quella nuova. Una ricerca annullata non finisce in errore.

### 📡 RTK Query per artisti e album

`getArtistTracks` e `getAlbum` sono due endpoint di `createApi`: RTK Query genera da solo reducer, middleware, cache e gli hook `useGetArtistTracksQuery` e `useGetAlbumQuery`. Con **`transformResponse`** i dati vengono sistemati prima di arrivare ai componenti:

- per l'artista si filtrano i brani dello stesso nome (ignorando maiuscole e accenti: "beyonce" = "Beyoncé");
- per l'album si aggiunge a ogni brano il campo `album`, che l'API non manda dentro le tracce ma che servono alle card e al player; se l'API risponde 200 con un oggetto `error`, la risposta diventa `null` e la pagina mostra l'errore.

### 💾 Salvataggio nel `localStorage`

`persistence.js` legge le tre voci (`liked`, `recent`, `playlists`) una volta sola, all'avvio, e il risultato diventa il `preloadedState`. Un `store.subscribe` le riscrive dopo ogni action, ma solo se i riferimenti di quelle parti sono cambiati: grazie all'immutabilità basta un confronto con `===`, quindi le azioni della ricerca o del player non toccano il disco. Se il JSON è rovinato o il `localStorage` non è disponibile, l'app parte da zero invece di bloccarsi.

### 🧮 Valori calcolati

Numero dei preferiti, durata totale, brano corrente e ordinamento dei risultati non sono salvati nello store: si calcolano con i **selettori** o nel render a partire dai dati.

---

## 🎧 Il player audio

Il `Player` è un componente sempre montato nel layout. Dentro c'è un elemento `<audio>` nascosto, raggiunto con **`useRef`**, e tre `useEffect` che tengono allineati lo store e l'audio:

1. **Brano nuovo**: cambia la sorgente dell'audio (e salta in automatico i brani senza anteprima).
2. **Play/pausa**: segue `isPlaying` dello store. `play()` restituisce una Promise che il browser può rifiutare (blocco dell'autoplay): in quel caso il player torna in pausa.
3. **Volume e ripeti**: si copiano dallo store all'elemento audio.

Tempo trascorso e durata cambiano 4 volte al secondo e servono solo al player: sono stato locale (`useState`), non Redux.

| Controllo | Comportamento |
|---|---|
| **Play / pausa** | Si può usare anche dalle card e dalle liste, sul brano corrente |
| **Precedente** | Dopo i primi 3 secondi riparte dall'inizio del brano, altrimenti torna al brano prima |
| **Successivo** | Va al brano dopo; a fine brano passa da solo |
| **Shuffle** | Il brano dopo è scelto a caso, sempre diverso da quello corrente |
| **Ripeti** | Tre modalità a ogni clic: spento, tutta la coda (dopo l'ultimo riparte dal primo) e un brano (con il piccolo "1" sull'icona) |
| **Barra di avanzamento** | Cliccabile per spostarsi nel brano, e da tastiera con le frecce (±5 secondi) |
| **Volume** | Slider da 0 a 1, con l'icona che cambia (muto, basso, alto) |

---

## ⚠️ Gestione degli errori

| Situazione | Cosa succede |
|---|---|
| Ricerca con meno di 3 caratteri | Il pulsante GO resta spento |
| Nessun risultato | Messaggio "Nessun brano trovato" |
| Una sezione della Home non si carica | Avviso solo in quella sezione, le altre funzionano |
| Errore nella ricerca, nell'artista o nell'album | Messaggio di errore al posto dei risultati |
| L'API risponde 200 ma con un errore dentro | Viene riconosciuto e mostrato come errore |
| Album o playlist inesistenti | Avviso nella pagina, con il link per tornare indietro |
| Brano senza anteprima | Il player lo salta |
| Browser che blocca l'audio | Il player torna in pausa, senza errori |
| Dati salvati rovinati o `localStorage` bloccato | L'app parte da zero invece di fermarsi |
| Indirizzo inesistente | Pagina 404 dentro il layout |

Ogni pagina gestisce i tre stati (**caricamento**, **errore**, **dati**), così non resta mai lo schermo bianco.

---

## 📁 Struttura del progetto

```
public/
└── favicon.svg                 # icona della scheda
src/
├── assets/
│   └── img/                    # screenshot usati nel README
├── main.jsx                    # punto di ingresso: CSS, Provider di Redux, ThemeProvider, BrowserRouter
├── App.jsx                     # rotte: Layout con le pagine annidate
├── index.css                   # variabili CSS, base, layout, sidebar e card
├── App.css                     # importa i file della cartella styles (l'ordine conta)
├── api/
│   └── deezer.js               # indirizzo dell'API e ricerca dei brani con fetch
├── store/
│   ├── index.js                # configureStore e salvataggio con store.subscribe
│   ├── songsSlice.js           # sezioni della Home e ricerca (createAsyncThunk)
│   ├── likedSlice.js           # preferiti
│   ├── recentSlice.js          # ascoltati di recente (extraReducers)
│   ├── playlistsSlice.js       # playlist personali
│   ├── playerSlice.js          # coda, play/pausa, shuffle, ripeti, volume
│   ├── deezerApi.js            # RTK Query: artista e album
│   └── persistence.js          # lettura e scrittura del localStorage
├── context/
│   ├── themeContext.js         # contesto e hook useTheme
│   └── ThemeProvider.jsx       # tema chiaro/scuro e localStorage
├── pages/
│   ├── Home.jsx                # recenti e caroselli
│   ├── SearchResults.jsx       # risultati con ordinamento
│   ├── Favorites.jsx           # preferiti
│   ├── Artist.jsx              # pagina artista
│   ├── Album.jsx               # pagina album
│   ├── Playlists.jsx           # elenco delle playlist
│   ├── Playlist.jsx            # una playlist
│   └── NotFound.jsx            # pagina 404
├── components/
│   ├── Layout.jsx              # sidebar, barra mobile, navbar, <Outlet /> e player
│   ├── Sidebar.jsx             # navigazione da lg in su
│   ├── MobileNavbar.jsx        # barra in alto sotto i 992px
│   ├── navItems.js             # voci di navigazione condivise
│   ├── TopBar.jsx              # navbar in alto con i link e il pulsante del tema
│   ├── SearchForm.jsx          # ricerca (minimo 3 caratteri)
│   ├── Player.jsx              # player audio
│   ├── SongCard.jsx            # card di un brano
│   ├── SongGrid.jsx            # griglia di card
│   ├── SongCarousel.jsx        # carosello di card (Home)
│   ├── TrackList.jsx           # lista di brani (album e playlist)
│   ├── HeartButton.jsx         # cuore dei preferiti
│   ├── AddToPlaylist.jsx       # pulsante "+" con il menu delle playlist
│   ├── LikedBadge.jsx          # numero dei preferiti
│   ├── ThemeToggle.jsx         # pulsante del tema
│   └── LoadingSpinner.jsx      # spinner di caricamento
├── utils/
│   ├── formatTime.js           # secondi in m:ss
│   └── sortSongs.js            # ordinamento dei risultati
└── styles/
    ├── common.css              # pulsanti, badge, azioni delle pagine, 404
    ├── mobile-navbar.css       # barra mobile
    ├── topbar.css              # navbar in alto
    ├── player.css              # player
    ├── cards.css               # card, caroselli
    ├── playlists.css           # playlist e menu "+"
    ├── pages.css               # artista, album, lista di brani
    └── theme.css               # pulsante del tema e tema chiaro (importato per ultimo)
```

**Flusso dei dati**
- Le pagine leggono lo stato con `useSelector` e lo cambiano con `dispatch`; i dati derivati (conteggi, durata totale, brano corrente) si calcolano con i selettori.
- Il brano da mostrare in una pagina dettaglio arriva **dall'URL** (`useParams`), non da uno stato: ricaricare la pagina o condividere il link mostra sempre lo stesso contenuto.
- Il `Layout` resta montato per tutte le pagine, e con lui il player.

---

## 📝 Note tecniche

- **Sidebar e barra mobile sono due componenti separati**: la sidebar si mostra da 992px in su (`d-none d-lg-flex`) e la barra sotto (`d-lg-none`). Le voci di navigazione stanno in un solo elenco (`NAV_ITEMS`), quindi aggiungerne una si fa in un punto solo.
- **Il tema sta in un Context e non in Redux**: serve solo all'aspetto, non fa parte dei dati dell'app. `ThemeProvider` imposta `data-bs-theme`

## 👤 Autore

Scritto da Alessandro Lainà.