// arrowFunctions.js
export const add = (a, b) => a + b;
export const double = n => n * 2;
export const makeUser = (name, role = 'student') => ({ name, role });

export function demoArrows() {
  console.log('add(2,3) =', add(2, 3));
  console.log('double(5) =', double(5));
  console.log('makeUser:', makeUser('Chris', 'TA'));
}
