# Simulatore-Bancomat

## Descrizione
Il programma è un semplice simulatore di un bancomat, progettato per funzionare direttamente tramite la console del browser e le relative finestre di dialogo.

## Struttura del progetto 
Simulatore-Bancomat/
│
├── script.js
├── index.html
└── README.md

## Funzionalità
Il programma gestisce il saldo di un cliente e tiene traccia delle sue operazioni. Permette di scegliere tra diverse modalità attraverso un menu gestito con switch:

* **Modalità A - Visualizzazione del saldo**
Permette di visualizzare rapidamente il saldo dell'utente.

* **Modalità B - Importo da depositare**
Permette all'utente di depositare una somma di denaro sul proprio conto, inserendo l'importo desiderato.

* **Modalità C - Importo da prelevare**
Permette all'utente di prelevare una somma di denaro dal proprio conto, inserendo l'importo desiderato.

* **Modalità D - Storico transazioni**
Permette di visualizzare tutti i movimenti fatti in precedenza dall'utente e infine il saldo attuale. 

* **Modalità E - Uscita dal programma**
Permette all'utente di terminare l'esecuzione del programma e di uscire dal menu principale.

## Come avviarlo
1. Clona o scarica questo repository sul tuo computer.
2. Apri file 'index.html' con un qualsiasi browser (Chrome, Firefox, Edge, ecc.).
3. Apri gli strumenti per sviluppatori premendo 'F12' (o 'Ctrl + Shift + I').
4. Seleziona la scheda console per visualizzare i risultati.

## Note dello sviluppo
* **Logica JavaScript ('script.js'):** il progetto è stato sviluppato interamente da zero con l'obiettivo di consolidare le conoscenze e le basi del linguaggio JavaScript attraverso l'applicazione pratica.

Durante lo sviluppo sono stati utilizzati i seguenti concetti fondamentali: 
- Variabili e operatori.
- Oggetto.
- Funzioni e parametri.
- Strutture condizionali (if/else, switch).
- Ciclo while.
- Metodi dell'array (push(), forEach()).
- Conversione tipo Number.
- Interazione con l'utente tramite prompt().
- Output tramite console.log().

Il progetto rappresenta un primo esercizio pratico di applicazione e dei concetti fondamentali di JavaScript.

* **Interfaccia ('index.html'):** template HTML/CSS di base utilizzato esclusivamente come supporto tecnico per eseguire facilmente lo script del browser.

## Sviluppi futuri
Il progetto è attualmente in una prima versione e prevede diversi miglioramenti

* **Miglioramento della validazione degli Input:** Impedire depositi e prelievi con valori non validi, come numeri negativi, zero, lettere o campi vuoti.
* **Implementazione di un limite massimo giornaliero:** Impostare un limite giornaliero, ad esempio 500€.
* **Sistema di autenticazione tramite PIN:** Prima di accedere al menu, chiedere all'utente un PIN di 4 cifre. Concedere un massimo 3 tentativi.
* **Trasferimento di denaro tra conti** Aggiungere la possibilità di trasferire denaro verso un altro conto.
* **Miglioramento dello storico delle transazioni:** consiste nel rendere la modalità D del bancomat più completa e dettagliata. Ad esempio inserire tre menu in cui puoi vedere depositi, prelievi, gli ultimi 5 movimenti e tutti i movimenti, viene registrata anche la data e ora. 
* **Introduzione di più conti bancari:** consiste nel trasformare il simulatore da un bancomat con un unico saldo a un sistema capace di gestire più clienti, ognuno con il proprio conto corrente.
* **Salvataggio dei dati tramite LocalStorage:** implementare il salvataggio permanente dei conti correnti nel browser attraverso localStorage, consentendo di conservare l'elenco anche dopo la chiusura o il riavvio del browser.
* **Realizzazione di un'interfaccia grafica con HTML e CSS:** consiste nel trasformare il simulatore bancomat da un programma utilizzabile attraverso prompt() e console.log() a una vera e propria applicazione web, con pulsanti, schermate e un'interfaccia visiva.

## Stato del progetto
* **Versione 1.0 - Prima versione funzionante**
Il progetto è in fase di sviluppo e verrà aggiornato progressivamente con nuove funzionalità e miglioramenti.

## Autore
Progetto realizzato da Alessandro Macale.


