// tan koowaad

function fullName(first: string, last: string): string {
  return first + " " + last;
}

console.log(fullName("Mohamed", "Ali"));


// tan labaad

function registerUser(
  username: string,
  isAdmin?: boolean,
  language: string = "en"
): void {
  console.log("Username:", username);
  console.log("Admin:", isAdmin);
  console.log("Language:", language);
}
registerUser("Mohamed", true, "so");
registerUser("Ahmed");


// tan sadexaad
function average(...scores: number[]): number {
  if (scores.length === 0) {
    return 0;
  }

  const total = scores.reduce((sum, score) => sum + score, 0);

  return total / scores.length;
}
console.log(average(10, 20, 30, 40, 50));