// PART A: warm-up page (practice.html).
// AI use: ChatGPT helped draft and review these examples.

const results = document.querySelector("#results");

// Helper provided by the instructor.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const name = "Leon";
const city = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${name} from ${city}. Visits: ${visits}`);

// Task 2: Function and if
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
const places = ["Library", "Student Centre", "Cafeteria", "Gym", "Bookstore"];
show(`There are ${places.length} places.`);
show(`The last place is ${places[places.length - 1]}.`);
for (const place of places) {
  show(place);
}

// Task 4: Array of objects
const products = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Sandwich", category: "Meals", price: 7 },
  { title: "Tea", category: "Drinks", price: 2 }
];
for (const product of products) {
  show(`${product.title}: $${product.price}`);
}

// Task 5: Function with a loop
function totalPrice(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price;
  }
  return total;
}
show(`Total price: $${totalPrice(products)}`);
