// variables.js
export function demoVariables() {
  const PI = 3.14159;
  let radius = 2;
  console.log('initial radius', radius);

  radius = 3;
  console.log('updated radius', radius);

  const user = { name: 'Sam' };
  user.age = 28;
  console.log('const object mutated:', user);

  {
    let scoped = 'inside block';
    console.log(scoped);
  }
}
