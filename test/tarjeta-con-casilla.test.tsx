import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { TarjetaConCasilla } from '../src/casilla';

afterEach(cleanup);

describe('TarjetaConCasilla', () => {
  it('toggles from anywhere on the card and submits like a checkbox', async () => {
    const { container } = render(
      <form>
        <TarjetaConCasilla name="app" value="portal" texto="Portal de producción" />
        <TarjetaConCasilla name="app" value="facturacion" texto="Facturación" />
      </form>,
    );
    const usuario = userEvent.setup();

    await usuario.click(screen.getByText('Portal de producción'));
    await usuario.click(screen.getByText('Facturación'));
    await usuario.click(screen.getByRole('checkbox', { name: 'Portal de producción' }));

    const form = container.querySelector('form') as HTMLFormElement;
    expect(new FormData(form).getAll('app')).toEqual(['facturacion']);
  });
});
