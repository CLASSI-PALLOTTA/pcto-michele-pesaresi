# Documentazione del portfolio

## Processo produttivo

1. Organizzazione dei contenuti e delle pagine HTML.
2. Personalizzazione della grafica con CSS e aggiunta delle funzioni JavaScript.
3. Inserimento di foto, video senza audio e CV.
4. Controllo di collegamenti, tema scuro e visualizzazione su PC e telefono.

## Organizzazione delle cartelle

```text
css/
  variables.css          # Colori, font e variabili dei temi
  layout.css             # Grafica e layout responsive
data/
  catalogo.json          # Elenco e percorsi dei cinque progetti
  assets/                # Logo, immagini, video e PDF
docs/
  DOCUMENTAZIONE.md       # Questa documentazione
  verbali-di-riunione/
    verbale-01.md        # File del template, da compilare
src/
  app.js                 # Menu e filtri
  carousel.js            # Carosello dei progetti
  theme.js               # Tema chiaro/scuro
  *.html                 # Pagine interne e progetti
README.md
index.html               # Home
```

Le pagine HTML sono modificabili direttamente. I collegamenti sono relativi e funzionano anche quando il sito viene pubblicato in una sottocartella. Il video pubblicato non contiene tracce audio.
