import { describe, expect, it } from 'vitest';
import { estimateChangeContactHref } from './estimate-change-contact';

describe('public estimate change requests match FloorPRO', () => {
  it('uses the configured company email first and includes the estimate number', () => {
    expect(estimateChangeContactHref({ email: 'company@example.test', phone: '7325550100' }, 'AXO-012'))
      .toBe('mailto:company@example.test?subject=Changes%20to%20estimate%20AXO-012');
  });

  it('uses the configured company phone when there is no email', () => {
    expect(estimateChangeContactHref({ email: '', phone: '7325550100' }, 'AXO-012'))
      .toBe('tel:7325550100');
  });

  it('does not invent a contact when neither is configured', () => {
    expect(estimateChangeContactHref({}, 'AXO-012')).toBeUndefined();
  });
});