import { DELIVERY_ZONES } from '../data/store.ts';
import { deliveryQuote, findDeliveryZone } from './delivery.ts';

describe('findDeliveryZone', () => {
  it('finds a zone by name or id', () => {
    expect(findDeliveryZone('Yaba & Gbagada')).toMatchObject({ zone: { id: 'yaba-gbagada' } });
    expect(findDeliveryZone('island lekki')).toMatchObject({ zone: { id: 'island-lekki' } });
  });

  it('finds a zone from a neighbourhood inside it', () => {
    expect(findDeliveryZone('Yaba')).toMatchObject({ zone: { id: 'yaba-gbagada' } });
    expect(findDeliveryZone('Lekki')).toMatchObject({ zone: { id: 'island-lekki' } });
    expect(findDeliveryZone('Victoria Island')).toMatchObject({ zone: { id: 'island-lekki' } });
    expect(findDeliveryZone('Ikeja')).toMatchObject({ zone: { id: 'wider-mainland' } });
    expect(findDeliveryZone('deliver to Lekki Phase 1 please')).toMatchObject({ zone: { id: 'island-lekki' } });
  });

  it('does not match an alias that is only part of another word', () => {
    expect(findDeliveryZone('Vienna')).toHaveProperty('error');
  });

  it('refuses a missing zone', () => {
    expect(findDeliveryZone('')).toHaveProperty('error');
    expect(findDeliveryZone(undefined)).toHaveProperty('error');
  });

  it('refuses an area outside the delivery zones', () => {
    const result = findDeliveryZone('Abuja');
    expect(result).toHaveProperty('error');
    if ('error' in result) {
      expect(result.error).toMatch(/outside our delivery area/);
    }
  });
});

describe('deliveryQuote', () => {
  it('charges the zone fee for each zone', () => {
    expect(DELIVERY_ZONES.map((zone) => deliveryQuote(zone, 5000).feeNaira)).toEqual([1900, 2500, 4000, 6500]);
    expect(deliveryQuote(DELIVERY_ZONES[1]!, 5000)).toMatchObject({ zone: 'Yaba & Gbagada', free: false });
  });
});
