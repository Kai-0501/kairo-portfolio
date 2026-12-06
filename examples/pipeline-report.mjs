import { pathToFileURL } from 'node:url';

export function pipelineReport(deals, asOf) {
  const open = deals.filter(({ stage }) => !['Won', 'Lost'].includes(stage));
  const followUps = open.filter(d => d.followUp && d.followUp <= asOf)
    .sort((a, b) => a.followUp.localeCompare(b.followUp) || a.account.localeCompare(b.account));
  const total = open.reduce((sum, d) => sum + d.value, 0);
  return [
    '# Pipeline check-in',
    'As of ' + asOf,
    'Open deals: ' + open.length,
    'Open pipeline: S$' + total.toLocaleString('en-SG'),
    'Follow-ups due:',
    ...(followUps.length ? followUps.map(d => '- ' + d.account + ' (' + d.stage + '): ' + d.followUp) : ['- None'])
  ].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const demo = [
    { account: 'Example Alpha', stage: 'Discovery', value: 3500, followUp: '2026-12-06' },
    { account: 'Example Beta', stage: 'Proposal', value: 5000, followUp: '2026-12-09' },
    { account: 'Example Gamma', stage: 'Won', value: 9000, followUp: '2026-12-06' }
  ];
  console.log(pipelineReport(demo, '2026-12-07'));
}
