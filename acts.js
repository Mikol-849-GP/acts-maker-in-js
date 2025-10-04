const names = ["Veronica", "Chad", "Lorenzo", "Misty"];
const betrayals = ["stole the yacht", "kissed the gardener", "deleted the save file"];
const twist = () => `${names[Math.floor(Math.random()*names.length)]} ${betrayals[Math.floor(Math.random()*betrayals.length)]}`;

console.log("Scene:");
console.log(twist());
console.log("You're not my real father!");
