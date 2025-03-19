// class Person {
//   private id: number;
//   public name: string;

//   constructor(id: number, name: string) {
//     this.id = id;
//     this.name = name;
//   }

//   getId(): number {
//     return this.id;
//   }
// }

// const person = new Person(1, "Alice");
// console.log(person.getId());

// function Component(constructor: Function) {
//   console.log("Component decorator called on:", constructor.name);
// }

// @Component
// class myComponent {}

// // Enums

// enum Directions {
//   North,
//   East,
//   South,
//   West,
// }

// const move = (dir: Directions) => {
//   //
// };

const productPrices: Record<string, number> = {
  Apple: 1.2,
  Banana: 0.5,
  Orange: 0.8,
};

const getPrice = (productName: string) => {
  return productPrices[productName];
};

// How do we type 'items' in the ShoppingCart?
type ShoppingCart = {
  userId: string;
  items: Array<string>;
};

// TESTS

const processCart = (cart: ShoppingCart) => {
  // Do something with the cart in here
};

processCart({
  userId: "user123",
  items: ["item1", "item2", "item3"],
});

function greet(greeting: string, punctuation: string) {
  console.log(greeting + " " + this.name + punctuation);
}
const person = { name: "Alice" };

greet.call(person, "Hello", "!"); // "Hello Alice!"
greet.apply(person, ["Hi", "?"]); // "Hi Alice?"
const boundGreet = greet.bind(person, "Hey");
boundGreet("!!!"); // "Hey Alice!!!"

const func = () => {
  // Refactor this to be its own function
  const randomPercentage = getRandonPercentage();
  console.log(randomPercentage);
};
function getRandonPercentage() {
  return `${(Math.random() * 100).toFixed(2)}%`;
}

(function sayHello(name: string) {
  console.log("Hello " + name);
})();
