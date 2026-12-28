"use strict";
// QUESTION 1: Variables
let productName = "Laptop";
let price = 1200;
let discountAvailable = true;
productName = "Phone";
price = 900;
discountAvailable = false;
console.log(productName);
console.log(price);
console.log(discountAvailable);
// QUESTION 2: Function
function getDiscount(price, discount) {
    return price - price * discount;
}
console.log(getDiscount(100, 0.2));
// QUESTION 3: Dangerous any oo laga fogaado
function printLength(x) {
    console.log(typeof x === "string" ? x.length : "Invalid input");
}
printLength("Hello");
printLength(123);
