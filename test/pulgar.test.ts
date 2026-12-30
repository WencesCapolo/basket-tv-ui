import { describe, expect, it } from 'vitest';
import { medirPulgar } from '../src/pulgar';

describe('medirPulgar', () => {
  it('has no thumb when everything fits, sub-pixel overflow included', () => {
    expect(medirPulgar({ visible: 500, total: 500, posicion: 0, pista: 500 })).toBeNull();
    expect(medirPulgar({ visible: 500, total: 501, posicion: 0, pista: 500 })).toBeNull();
  });

  it('measures the share in view and ends flush with the bar', () => {
    expect(medirPulgar({ visible: 500, total: 1000, posicion: 0, pista: 400 })).toEqual({ largo: 200, desde: 0, razon: 2.5 });
    expect(medirPulgar({ visible: 500, total: 1000, posicion: 500, pista: 400 })).toMatchObject({ desde: 200 });
  });

  it('stays grabbable, and still reaches both ends, over very long content', () => {
    const medidas = { visible: 500, total: 100_000, pista: 400 };
    expect(medirPulgar({ ...medidas, posicion: 0 })).toMatchObject({ largo: 44, desde: 0 });
    expect(medirPulgar({ ...medidas, posicion: 99_500 })).toMatchObject({ largo: 44, desde: 356 });
  });

  it('does not leave the bar when the browser overshoots', () => {
    expect(medirPulgar({ visible: 500, total: 1000, posicion: -80, pista: 400 })).toMatchObject({ desde: 0 });
  });
});
