// arrayMethods.js
export function demoArrayMethods() {
  const nums = [1, 2, 3, 4, 5];

  const squares = nums.map(n => n * n);
  console.log('squares:', squares);

  const evens = nums.filter(n => n % 2 === 0);
  console.log('evens:', evens);

  const sum = nums.reduce((acc, n) => acc + n, 0);
  console.log('sum:', sum);

  const firstBig = nums.find(n => n > 3);
  console.log('first > 3:', firstBig);
}
