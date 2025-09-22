import { join } from 'path';
import { URL } from 'url';

export const buildUrl = (...paths: string[]): string => {
  return new URL(join(...paths)).href;
};
