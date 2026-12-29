"use strict";
// tan koowaad
let names = ["Ali", "Ahmed"];
let grades = [90, 80];
let statuses = [true, false];
// Correct
names.push("Mohamed");
grades.push(95);
statuses.push(true);
// Wrong - TypeScript errors
// names.push(100);
// grades.push("A");
// status.push("Active");
console.log(names);
console.log(grades);
console.log(statuses);
