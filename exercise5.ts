
//suaasha koowaad
function echo<T>(input: T): T {
    return input;
}


let text = echo<string>("Hello world");
console.log(text);


let age = echo<number>(25);
console.log(age);


let fruits = echo<string[]>(["Apple", "Banana", "Mango"]);
console.log(fruits);


let user = echo<{ name: string; age: number }>({
    name: "Mohamed",
    age: 25
});

console.log(user);


// tan labaad


interface ApiResult<T> {
    status: string;
    data: T;
}


const message: ApiResult<string> = {
    status: "success",
    data: "Data fetched successfully"
};


const user: ApiResult<{ id: number; name: string }> = {
    status: "success",
    data: {
        id: 1,
        name: "Mohamed"
    }
};


console.log(message);
console.log(user);
console.log(user.data.name);
console.log(user.data.id);


// tan sadexaad


function first<T>(items: T[]): T {
    return items[1];
}


const numbers = first<number>([10, 20, 30]);
console.log(numbers);


const fruits = first<string>(["Apple", "Banana", "Mango"]);
console.log(fruits);


const users = first<{ id: number; name: string }>([
    { id: 1, name: "Mohamed" },
    { id: 2, name: "Ahmed" },
    { id: 3, name: "Ali" }
]);

console.log(users);