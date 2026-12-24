import preset from '../../../vendor/filament/filament/tailwind.config.preset'
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

export default {
  presets: [preset],
  content: [
    './resources/views/filament/**/*.blade.php',
    './vendor/filament/**/*.blade.php',
  ],
};
