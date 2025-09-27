// modules.js
export const moduleValue = 42;

export function moduleFunction(msg) {
  return `moduleFunction says: ${msg}`;
}

export default function defaultGreet(name = 'Student') {
  return `Hello, ${name} from default export!`;
}
