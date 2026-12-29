


// exercise 2
// tan koowaad
let names: string[] = ["Ali", "Ahmed"];
let grades: number[] = [90, 80];
let statuses: boolean[] = [true, false];

// Correct
names.push("Mohamed");
grades.push(95);
statuses.push(true);

// Wrong 
names.push(100);
grades.push("A");
statuses.push("Active");

console.log(names);
console.log(grades);
console.log(statuses);


// tan labaad

let products: string[] = ["Phone", "Laptop"];

// Correct
products.push("Tablet");

// Wrong 
products.push(99);



// tan sadexaad

let location: [string, number, number] = [
    "Garowe",
    8.4,
    48.5
];


// wrong

let location: [string, number, number] = [
    8.4,
    "Garowe",
    48.5
];