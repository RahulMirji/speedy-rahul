import { randomUUID } from 'node:crypto';
import { gateway } from './gateway';
import { log } from '../lib/log';
import type { Order } from '../orders';

const TIMEOUT_MS = 5_000;

export async function charge(order: Order) {
  let attempt = 0;
  while (attempt++ < 3) {
    const idempotencyKey = randomUUID();
    try {
      return await gateway.charge({
        orderId: order.id,
        amount: order.total,
        currency: 'INR',
        idempotencyKey,
      }, { timeoutMs: TIMEOUT_MS });
    } catch (err) {
      log.warn('charge retry', { attempt });
      if (attempt === 3) throw err;
    }
  }
}
