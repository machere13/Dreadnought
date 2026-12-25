import assert from 'node:assert/strict';

export async function verifyIndicators(root, setLoading) {
  const [decorative, named] = root.querySelectorAll('[data-ui=icon]');
  assert.equal(decorative.getAttribute('aria-hidden'), 'true');
  assert.equal(named.getAttribute('role'), 'img');
  assert.equal(named.getAttribute('aria-label'), 'Search');
  const loader = root.querySelector('[data-ui=loader]');
  const content = loader.querySelector('[data-slot=content]');
  assert.equal(loader.getAttribute('aria-busy'), 'true');
  assert.ok(content.hasAttribute('inert'));
  assert.equal(loader.querySelector('[role=status]').textContent.trim(), 'Loading');
  await setLoading(false);
  assert.equal(loader.getAttribute('aria-busy'), 'false');
  assert.ok(!content.hasAttribute('inert'));
  assert.equal(loader.querySelector('[role=status]'), null);
  await setLoading(true);
  assert.equal(loader.querySelectorAll('[role=status]').length, 1);
}
