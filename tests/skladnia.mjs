import {spawnSync} from 'node:child_process';
import {kodGry, spr, koniec} from './lib.mjs';
const {s, js} = kodGry(), r = spawnSync(process.execPath, ['--check', '-'], {input: js, encoding: 'utf8'});
spr('składnia', r.status === 0, r.stderr);
const zle = s.replace(/data:image[^"]*/g, '').match(/\bDBG\b|\/home\/\w+|\/Users\/\w+|claude\.ai\/code|[\w.+-]+@[\w-]+\.[a-z]{2,}\b/gi) || [];
spr('brak prywatnych danych i kodu testowego', !zle.length, zle.join(', '));
koniec();
