class Sale {
  // con el modificador de acceso private, una propiedad solo se puede usar dentro de la clase
  private amount: number = 0;

  // con el modificador de acceso protected podemos acceder a la propiedad desde las clases hijas y la propia clase
  //protected amount: number = 0;

  constructor(amount: number) {
    this.amount = amount;
  }

  getTotal(): number {
    return this.amount;
  }
}

// Herencia

class SaleWithTax extends Sale {
  private tax: number;

  constructor(tax: number, amount: number) {
    super(amount);
    this.tax = tax;
  }

 override getTotal(): number {
    //return this.amount;
    return this.tax + super.getTotal();
  }
}

const sale = new Sale(10);
//sale.amount = 19;
const res = sale.getTotal();

let saleWithTax = new SaleWithTax(10, 100);
let res2 = saleWithTax.getTotal();

type Beer = {
  readonly name: string,
  alcohol: number,
  brand?: string
}

function show(beer: Beer): void {
  console.log(`info: ${beer.name} ${beer.alcohol}`);
}

const myBeer: Beer = {
  name: 'Corona',
  alcohol: 3.5
}

type Snack = {
  nameSnack: string,
  price: number
}

//myBeer.name ='Heineken';

show(myBeer);

const combo: Beer & Snack = {
    name: 'Corona',
    alcohol: 3.5,
    brand: 'Corona',
    nameSnack: 'Alitas',
    price: 180
}

interface Drink {
  name: string
}

const drink: Drink = {
  name: 'Limonada'
}

// Interfaces

interface AlcoholicDrink extends Drink {
  alcohol: number;

  showInfo(): string
}

interface MixedDrink {
  ingrdients: string[];
}

class Wine implements AlcoholicDrink {
  alcohol: number;
  name: string;

  constructor(name: string, alcohol: number) {
    this.name = name;
    this.alcohol = alcohol;
  }

  showInfo(): string {
      return `info: ${this.name} ${this.alcohol}`
  }
}

class Cocktail implements AlcoholicDrink, MixedDrink {
  alcohol: number;
  name: string;
  ingrdients: string[];

  constructor(name: string, alcohol: number, ingredients: string[]) {
    this.name = name;
    this.alcohol = alcohol;
    this.ingrdients = ingredients;
  }

  showInfo(): string {
      const ingrdientsInfo = this.ingrdients.reduce((ac, e) => ac + ' ' + e + ',', '')
      return `info: ${this.name} ${this.alcohol} ${ingrdientsInfo}`;
  }
}

const margarita = new Cocktail('Margarita', 12.5, ['tequila', 'limon', 'sal', 'soda', 'hielo']);

const lambrusco = new Wine('Vino Lambrusco', 13);
const malbec = new Wine('Vino Malbec', 16.5);

const ad: AlcoholicDrink[] = [
  margarita, lambrusco, malbec
]

function showDrinks(drinks: AlcoholicDrink[]): void {
  drinks.forEach(e => {
    console.log(e.showInfo);
  });
}

showDrinks(ad);

// Accesors

class Account {
  private amount: number;
  private commision: number;

  constructor(amount: number, commision: number) {
    this.amount = amount;
    this.commision = commision;
  }

  set setAmount(amount: number) {
    if (amount < 0) amount = 0;
    this.amount = amount;
  }

  get total() {
    return this.amount + this.commision;
  }
}

const account = new Account(10, 1);
account.setAmount = 20;
console.log(account.total);