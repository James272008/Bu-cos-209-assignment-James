// index.js
import { demoClasses } from './classes.js';
import * as arrows from './arrowFunctions.js';
import { demoVariables } from './variables.js';
import { demoArrayMethods } from './arrayMethods.js';
import { demoDestructuring } from './destructuring.js';
import defaultGreet, { moduleFunction, moduleValue } from './modules.js';
import { demoTernary } from './ternary.js';
import { demoSpread } from './spread.js';

console.log('--- BU-COS 209: ES6 Concepts Demo ---\n');

demoClasses();
console.log();

arrows.demoArrows?.() ?? (() => {
  console.log('Arrow demos:');
  console.log('add(1,2)=', arrows.add(1,2));
})();
console.log();

demoVariables();
console.log();

demoArrayMethods();
console.log();

demoDestructuring();
console.log();

console.log('moduleValue:', moduleValue);
console.log(moduleFunction('hi from index'));
console.log(defaultGreet('Class'));

console.log();
demoTernary();
console.log();

demoSpread();
console.log('\n--- End of demo ---');
