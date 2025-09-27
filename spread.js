// spread.js
export function demoSpread() {
  const a = [1, 2, 3];
  const b = [4, 5];
  const merged = [...a, ...b, 6];
  console.log('merged arrays:', merged);

  const obj1 = { x: 1, y: 2 };
  const obj2 = { y: 9, z: 3 };
  const combined = { ...obj1, ...obj2 };
  console.log('combined object:', combined);

  const copyA = [...a];
  console.log('copyA equals a but different reference:', copyA, copyA === a);
}
