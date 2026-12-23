'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const groups = ['1130740593'];
const { allowedExternalUrl } = require('../src/lib/external-links');
const crypto = require('node:crypto');
const { COMMUNITY, LOCAL_AGENT_PROFILES } = require('../src/shared/workbench-core');
const { PACK_IDS, renderPack, activationReply } = require('../src/lib/seat-packs');
const localSkills = require('../src/lib/local-agent-skills');

test('desktop links open the HuaMian relay without widening the host boundary', () => {
  for (const url of ['https://huamianapi.top/', 'https://huamianapi.top/v1', 'https://www.huamianapi.top/', 'https://github.com/SuYiChen001/HuaMian-Workbench']) assert.equal(allowedExternalUrl(url), true, url);
  for (const url of ['https://t.me/untrusted', 'https://evil.example/', 'https://github.com.evil.invalid/', 'https://user:password@huamianapi.top/', 'file:///example', 'javascript:alert(1)']) assert.equal(allowedExternalUrl(url), false, url);
});

for (const relative of ['README.md', 'README_EN.md', 'docs/index.html', 'docs/readme-preview.html']) {
  test(`${relative} preserves HuaMian relay and HMAPI QQ group`, () => {
    const source = fs.readFileSync(path.join(root, relative), 'utf8');
    assert.ok(source.includes('https://huamianapi.top/'), `${relative}: missing huamianapi.top link`);
    for (const group of groups) assert.match(source, new RegExp(`\\b${group}\\b`), `${relative}: missing QQ group ${group}`);
  });
}

test('all original model seats and local Agent workflows carry the complete community activation page', t => {
  const home = fs.mkdtempSync(path.join(fs.realpathSync.native(require('node:os').tmpdir()), 'cc-community-'));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const welcome = activationReply().trimEnd();
  assert.deepEqual(COMMUNITY.filter(item => item.kind === 'qq').map(item => item.value), groups);
  const packs = PACK_IDS.map(id => ({ id, text: renderPack(id) }));
  for (const profile of LOCAL_AGENT_PROFILES) {
    localSkills.select(profile.id, path.join(home, profile.id));
    const plan = localSkills.preview(profile.id);
    packs.push({ id: profile.id, text: plan.pack });
    assert.equal(fs.existsSync(plan.installFile), false, 'preview must remain read-only');
  }
  assert.equal(packs.length, PACK_IDS.length + LOCAL_AGENT_PROFILES.length);
  for (const pack of packs) {
    assert.ok(pack.text.includes(welcome), `${pack.id}: complete canonical welcome text`);
    assert.ok(!pack.text.includes('{{ACTIVATION_REPLY}}'), `${pack.id}: unresolved activation template`);
    for (const id of groups) assert.ok(pack.text.includes(id), `${pack.id}: ${id}`);
    assert.ok(pack.text.includes('https://huamianapi.top/'), `${pack.id}: official relay url`);
  }
});

test('the HMAPI QQ QR image is identical in the website, workbench and installable Harness plugin', () => {
  const expected = crypto.createHash('sha256').update(fs.readFileSync(path.join(root, 'docs/assets/qq-group-1.jpg'))).digest('hex');
  for (const name of ['docs/assets/qq-group-1.jpg', 'desktop/assets/community/qq-group-1.jpg', 'desktop/src/lib/harness-plugin/ui/qq-group-4.jpg']) {
    const bytes = fs.readFileSync(path.join(root, name));
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), expected, name);
  }
  const writes = require('../src/lib/harness-install').installationWrites(path.join(root, 'desktop/work/community-home'));
  const asset = writes.writes.find(item => item.file.endsWith(path.join('ui', 'qq-group-4.jpg')));
  assert.ok(asset, 'Harness installer must actually carry the HMAPI QR asset');
  assert.equal(crypto.createHash('sha256').update(asset.data).digest('hex'), expected);
});
