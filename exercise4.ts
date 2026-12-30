// tan koowaad

interface User {
  username: string;
  password: string;
}



function login(user: User): void {
  console.log("Username:", user.username);
  console.log("Password:", user.password);
}



login({
  username: "Mohamed",
  password: "12345678"
});


// tan labaad
interface User {
  username: string;
  password: string;
  email?: string; 
}




function login(user: User): void {
  console.log("Username:", user.username);
  console.log("Password:", user.password);
  console.log("Email:", user.email);
}

//  with email

login({
  username: "Mohamed",
  password: "12345678",
  email: "mohamed@gmail.com"
});

// no email

login({
  username: "Ahmed",
  password: "87654321"
});

// Username: Ahmed
// Password: 87654321
// Email: undefined


// tan sadexaad



interface User {
  readonly id: number;
  username: string;
  password: string;
  email?: string;
}



let user: User = {
  id: 1,
  username: "Mohamed",
  password: "12345678",
  email: "mohamed@gmail.com"
};



console.log(user);

// markaan is dhaho badal

user.id = 2; 
 //error dhacaya