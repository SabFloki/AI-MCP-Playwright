import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import ecommerceData from '../testData/ecommerce.json';

export interface EcommerceConfig {
    readonly loginUrl: string;
    readonly username: string;
    readonly password: string;
    readonly productName: string;
}

const dotenvPath = resolve(process.cwd(), '.env');
if (existsSync(dotenvPath)) {
    const envContents = readFileSync(dotenvPath, 'utf-8');
    for (const rawLine of envContents.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;

        const [key, ...rest] = line.split('=');
        if (!key) continue;

        const value = rest.join('=').trim().replace(/^['"]|['"]$/g, '');
        if (process.env[key] === undefined) {
            process.env[key] = value;
        }
    }
}

const envOrFallback = (envValue: string | undefined, fallback: string): string => {
    return envValue?.trim() || fallback;
};

export const ecommerceConfig: EcommerceConfig = {
    loginUrl: envOrFallback(process.env.LOGIN_URL, ecommerceData.loginUrl),
    username: envOrFallback(process.env.USERNAME, ecommerceData.username),
    password: envOrFallback(process.env.PASSWORD, ecommerceData.password),
    productName: envOrFallback(process.env.PRODUCT_NAME, ecommerceData.productName),
};
