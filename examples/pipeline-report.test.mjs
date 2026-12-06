import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pipelineReport } from './pipeline-report.mjs';

test('only open deals count, and only due follow-ups are shown in date order', () => {
  const deals = [
    { account: 'Later', stage: 'Proposal', value: 1500, followUp: '2026-12-08' },
    { account: 'Today', stage: 'Proposal', value: 500, followUp: '2026-12-07' },
    { account: 'Earlier', stage: 'Discovery', value: 250, followUp: '2026-12-01' },
    { account: 'Closed', stage: 'Won', value: 9000, followUp: '2026-12-01' }
  ];
  const report = pipelineReport(deals, '2026-12-07');
  assert.match(report, /Open deals: 3/);
  assert.match(report, /Open pipeline: S\$2,250/);
  assert.doesNotMatch(report, /Later|Closed/);
  assert.ok(report.indexOf('Earlier') < report.indexOf('Today'));
});

test('empty pipeline reports no follow-ups', () => {
  assert.match(pipelineReport([], '2026-12-07'), /Open deals: 0[\s\S]*Follow-ups due:\n- None/);
});
