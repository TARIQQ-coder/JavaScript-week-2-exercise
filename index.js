const names = ["Alice", "Bob", "Charlie", "Diana"];

for (const name of names) {
  if (name.length > 4) {
    console.log(`${name} has more than 4 letters.`);
  } else {
    console.log(`${name} has 4 or fewer letters.`);
  }
}
