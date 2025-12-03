function greet(name: string = "Гость"): string {
  return "Привет, " + name;
}

console.log(greet());        // Привет, Гость
console.log(greet("Аби"));   // Привет, Аби
