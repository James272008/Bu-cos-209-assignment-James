// ternary.js
export function demoTernary() {
  const score = 75;
  const grade = score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : 'F';
  console.log('score:', score, 'grade:', grade);

  const canEnter = age => (age >= 18 ? 'Allowed' : 'Denied');
  console.log('canEnter(17):', canEnter(17), 'canEnter(21):', canEnter(21));
}
