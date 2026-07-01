import { distance, identity, type Point } from './index.js';
import './style.css';
import classes from './App.module.css';

const app = document.querySelector<HTMLDivElement>('#app');

const origin: Point = { x: 0, y: 0 };
const p: Point = { x: 3, y: 4 };

const dist = distance(origin, p);
const same = identity({ browser: true, timestamp: Date.now() });

console.log('Distance:', dist);
console.log('Identity:', same);

if (app) {
  app.innerHTML += `
    <hr />
    <div class="${classes.card}">
      <p class="${classes.label}">Distance from origin to (3, 4): <span class="${classes.highlight}">${dist.toFixed(2)}</span></p>
      <p class="${classes.label}">Identity value: <code class="${classes.code}">${JSON.stringify(same)}</code></p>
    </div>
  `;
}
