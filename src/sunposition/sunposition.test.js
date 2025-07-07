/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as locationService from './locationService.js';
import * as sunService      from './sunService.js';
import './sunposition.js'; // side-effect: registers all listeners

vi.mock('./locationService.js');
vi.mock('./sunService.js');
vi.mock('./circle.js');

describe('sunposition.js', () => {
  beforeEach(() => {
    // reset the DOM
    document.body.innerHTML = `
      <input  id="time-from" />
      <input  id="time-to" />
      <button id="ok"></button>
      <button id="detect-location"></button>
      <button id="search-location"></button>
      <input  id="address" />
    `;
    vi.clearAllMocks();
    // fire the DOMContentLoaded so all your listeners get attached
    document.dispatchEvent(new Event('DOMContentLoaded'));
  });

  it('reacts when time inputs change', async () => {
    const from = document.getElementById('time-from');
    const to   = document.getElementById('time-to');
    from.value = '10:00';
    to.value   = '12:00';

    await from.dispatchEvent(new Event('change'));
    await to.dispatchEvent(new Event('change'));

    // change handler calls refreshSunPosition on each
    expect(sunService.refreshSunPosition).toHaveBeenCalledTimes(2);
  });

  it('wires up the buttons correctly', async () => {
    // OK button
    document.getElementById('ok').click();
    expect(sunService.handleOkButtonClick).toHaveBeenCalled();

    // detect-location
    locationService.handleDetectLocation.mockResolvedValue();
    await document.getElementById('detect-location').click();
    expect(locationService.handleDetectLocation).toHaveBeenCalled();
    expect(sunService.refreshSunPosition).toHaveBeenCalled();

    // search-location
    locationService.handleAddressSearch.mockResolvedValue();
    document.getElementById('address').value = 'Berlin';
    await document.getElementById('search-location').click();
    expect(locationService.handleAddressSearch).toHaveBeenCalledWith('Berlin');
    expect(sunService.refreshSunPosition).toHaveBeenCalled();
  });

  it('debounces on window resize', () => {
    window.dispatchEvent(new Event('resize'));
    expect(sunService.debounce).toHaveBeenCalledWith(
        sunService.refreshSunPosition,
        250
    );
  });
});