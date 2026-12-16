let CurrentBalance = 0;
let transictionHistory = [];

function checkBalance (balance) {
    return balance;
}

function deposit (balance, transiction, inputAmount) {
    inputAmount = prompt("Inserisci importo da depositare:", "Es. 100");
    inputAmount = inputAmount ? inputAmount : "";

    let amount = Number(inputAmount);
    if(amount > 0) {
        console.log(`Hai depositato: +${amount}€`);
        transiction.push(`hai depositato: +${amount}€`);
        return balance += amount;
    } else {
        console.log("Deposito non riuscito");
        return balance;
    }
}

function withdraw (balance, transiction, inputAmount) {
    inputAmount = prompt("Inserisci importo da prelevare:", "Es. 100");
    inputAmount = inputAmount ? inputAmount : "";

    let amount = Number(inputAmount);
    if( amount <= balance) {
        console.log(`Hai prelevato: -${amount}€`);
        transiction.push(`Hai prelevato: -${amount}€`);
        return balance -= amount;
    } else {
        console.log("fondi Insufficiente");
        return balance;
    }
}

function showHistory (element) {
    console.log(element);
}

let mode = null;

while(mode !== "e") {
    mode = prompt("Inserisci la modalità", "Es. a, b, c, d o e");
    if (mode === null) {
        break;
    }
    switch (mode) {
        case "a":
            console.log(`Saldo disponibile: ${checkBalance(CurrentBalance)}€`);
        break;

        case "b":
            CurrentBalance = deposit(CurrentBalance, transictionHistory);
            console.log(`Saldo disponibile: ${CurrentBalance}€`);
            
        break;

        case "c":
            CurrentBalance = withdraw(CurrentBalance, transictionHistory);
            console.log(`Saldo disponibile: ${CurrentBalance}€`);
        break;

        case "d":
            console.log("Tutti i tuoi movimenti:");
            transictionHistory.forEach(showHistory);
            console.log(`Saldo disponibile: ${CurrentBalance}€`);
        break;

        case "e":
            console.log("Uscita dal programma");
        break;

        default:
            console.log("Errore: modalità non riconosciuta");
        break;
    }
}