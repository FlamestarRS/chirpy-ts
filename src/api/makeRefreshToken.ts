import * as crypto from 'crypto';

export function makeRefreshToken() {
    const random = crypto.randomBytes(32);
    return random.toString('hex');
}