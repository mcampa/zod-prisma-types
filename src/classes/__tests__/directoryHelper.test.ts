import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { afterEach, describe, expect, it } from 'vitest';

import { DirectoryHelper } from '../directoryHelper';

describe('DirectoryHelper.removeDir', () => {
  const tempDirs: string[] = [];

  const makeTempDir = () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'directory-helper-'));
    tempDirs.push(dir);
    return dir;
  };

  afterEach(() => {
    for (const dir of tempDirs.splice(0)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('removes an existing non-empty directory', () => {
    const dir = makeTempDir();
    fs.writeFileSync(path.join(dir, 'file.txt'), 'content');

    DirectoryHelper.removeDir(dir);

    expect(fs.existsSync(dir)).toBe(false);
  });

  it('does nothing when the path does not exist', () => {
    const missingPath = path.join(makeTempDir(), 'missing', 'nested');

    expect(() => DirectoryHelper.removeDir(missingPath)).not.toThrow();

    expect(fs.existsSync(missingPath)).toBe(false);
  });

  it('throws when no path is specified', () => {
    expect(() => DirectoryHelper.removeDir()).toThrow('No path specified');
  });
});
