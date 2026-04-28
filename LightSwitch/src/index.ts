import './style.css';
import App from './app';

const canvas = document.querySelector('canvas#webgl') as HTMLCanvasElement;
new App(canvas);
