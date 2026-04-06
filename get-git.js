import { execSync } from 'child_process';
import { writeFileSync } from 'fs';

try {
  const output = execSync('git log -p css/style.css').toString();
  writeFileSync('git-log.txt', output);
} catch (e) {
  writeFileSync('git-log.txt', e.toString());
}
