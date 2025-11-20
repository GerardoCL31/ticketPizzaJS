const BASE_PIZZAS = {
    "MARGHERITA": { price: 9.30 },
    "PROSCIUTTO": { price: 12.00 },
    "PROSCIUTTO E FUNGHI": { price: 12.50 },
    "4 STAGIONI": { price: 12.50 }
};

const EXTRAS = {
    BASIC: 0.90,
    GOURMET: 1.20,
    PREMIUM: 2.20,
    SALSA_BBQ: 1.00,
    SALSA_PICANTE: 0.90,
    BORDE_RELLENO: 1.20
};

class Extra {
    constructor(name, price) {
        this.name = name.toUpperCase();
        this.price = price;
    }
}

class Pizza {
    constructor(name) {
        this.name = name.toUpperCase();
        this.basePrice = BASE_PIZZAS[this.name].price;
        this.extras = [];
    }

    addExtra(extra) {
        this.extras.push(extra);
    }

    getTotal() {
        return this.basePrice + this.extras.reduce((t, ex) => t + ex.price, 0);
    }

    generateTicket() {
        const baseLine = `${this.name.padEnd(22)} ${this.basePrice.toFixed(2)}€\n`;

        let extrasText = "";
        this.extras.forEach(extra => {
            extrasText += `+ ${extra.name.padEnd(19)} ${extra.price.toFixed(2)}€\n`;
        });

        const separator = "_____________________________\n";
        const totalLine = `TOTAL${" ".repeat(18)}${this.getTotal().toFixed(2)}€`;

        return baseLine + extrasText + separator + totalLine;
    }
} 
const p = new Pizza("Prosciutto e Funghi");
p.addExtra(new Extra("Extra Queso", EXTRAS.BASIC));
p.addExtra(new Extra("Extra Anchoas", EXTRAS.PREMIUM));

console.log(p.generateTicket());
