import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { randomRGB, changeBackgroundColor, createCircle, clearToWhite } from '../app.js';

beforeEach(() => {
  const dom = new JSDOM(`<!DOCTYPE html><html><body></body></html>`, {
    runScripts: 'dangerously',
    url: 'http://localhost',
  });
  global.document = dom.window.document;
  global.window = dom.window;
});

describe('randomRGB', () => {
  it('gibt einen RGB-Wert zwischen 0 und 255 zurück', () => {
    const { r, g, b } = randomRGB();
    expect(r).toBeGreaterThanOrEqual(0);
    expect(r).toBeLessThanOrEqual(255);
    expect(g).toBeGreaterThanOrEqual(0);
    expect(g).toBeLessThanOrEqual(255);
    expect(b).toBeGreaterThanOrEqual(0);
    expect(b).toBeLessThanOrEqual(255);
  });
});

describe('changeBackgroundColor', () => {
  it('ändert die Hintergrundfarbe des body', () => {
    const initial = document.body.style.backgroundColor;
    changeBackgroundColor();
    expect(document.body.style.backgroundColor).not.toBe(initial);
  });
});

describe('createCircle', () => {
  it('erzeugt ein Kreis-Element im DOM', () => {
    createCircle();
    const circles = document.body.querySelectorAll('.circle');
    expect(circles.length).toBe(1);
  });

  it('setzt zufällige Größe, Farbe und Position', () => {
    createCircle();
    const circle = document.body.querySelector('.circle');
    expect(circle).not.toBeNull();
    expect(circle.style.borderRadius).toBe('50%');
    expect(circle.style.position).toBe('absolute');
    const width = parseFloat(circle.style.width);
    expect(width).toBeGreaterThanOrEqual(50);
    expect(width).toBeLessThanOrEqual(150);
  });
});

describe('clearToWhite', () => {
  it('setzt die Hintergrundfarbe auf weiss', () => {
    changeBackgroundColor();
    expect(document.body.style.backgroundColor).not.toBe('white');
    clearToWhite();
    expect(document.body.style.backgroundColor).toBe('white');
  });

  it('entfernt alle Kreise aus dem DOM', () => {
    createCircle();
    createCircle();
    expect(document.body.querySelectorAll('.circle').length).toBe(2);
    clearToWhite();
    expect(document.body.querySelectorAll('.circle').length).toBe(0);
  });
});
