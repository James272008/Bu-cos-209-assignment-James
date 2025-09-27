// destructuring.js
export function demoDestructuring() {
  const person = { name: 'Rita', age: 30, location: 'Lagos' };
  const { name: firstName, age, country = 'Nigeria' } = person;
  console.log('firstName:', firstName, 'age:', age, 'country:', country);

  const colors = ['red', 'green', 'blue', 'yellow'];
  const [primary, second, ...others] = colors;
  console.log('primary:', primary, 'second:', second, 'others:', others);
}
