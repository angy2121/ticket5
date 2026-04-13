let isPaid = true;
let plan = "premium";
let accessLevel;

accessLevel = !isPaid
  ? "blocked"
  : (plan === "premium" ? "full" : "limited");

console.log(accessLevel);