
// 1:

let productName: string = "Laptop";
let price: number = 1200;
let discountAvailable: boolean = true;

productName = "Phone";
price = 900;
discountAvailable = false;

console.log(productName);
console.log(price);
console.log(discountAvailable);


// 2:

function getDiscount(price: number, discount: number): number {
    return price - price * discount;
}

console.log(getDiscount(100, 0.2));

// 3:

function printLength(x: string | number): void {
    console.log(typeof x === "string" ? x.length : "Invalid input");
}

printLength("Hello");
printLength(123);


// jawabaha



Phone
900
false
80
5
Invalid input
 