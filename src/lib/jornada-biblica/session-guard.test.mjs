import assert from 'node:assert/strict';
import { JourneySessionGuard } from './session-guard.ts';

const guard = new JourneySessionGuard();
const accountA = guard.transition('account-a');
let visibleAccount = 'account-a';
const responseForA = () => {
  if (guard.isCurrent(accountA)) visibleAccount = 'account-a-data';
};

guard.transition(null);
responseForA();
assert.equal(visibleAccount, 'account-a', 'a response after logout cannot restore account A data');

const accountB = guard.transition('account-b');
visibleAccount = 'account-b';
responseForA();
assert.equal(visibleAccount, 'account-b', 'a stale response from A cannot overwrite account B state');
assert.equal(guard.isCurrent(accountB), true);
