/* Case data for the "Claude" dev network.
   Update this file when the money moves: change HEAD and add the hop to FLOW. */
window.CASE = {
  updated: '2026-12-18T13:06:54Z',
  head: {
    addr: '6PfcytbZLuQY6xhBB78NbaKpWvCNykm65w8mvu3hfwra',
    sol: 2344.97,
    note: 'Main money (2,345 SOL + USDC). Still hopping through throwaway wallets.',
    path: ['5JuwoQxjzU1ZKsHwgXedQsD2eMpsCq1SEAH6kiWCkK4e', '12eEbENqUPRb2QakZ2mUyVfCpoGznfnbVotRHjSCPZVV', 'VPDsrYpVCwGYrb21LcrntS7jNAPdRudwwZhrBNBcM3s', '4CynDNTQekWnE66srbvofNhpwFzj1fmuyXofUb6Au4q3', '6PfcytbZLuQY6xhBB78NbaKpWvCNykm65w8mvu3hfwra']
  },
  stats: { cashedUsd: '~$143K', moving: '2,345', coins: 2 },
  wallets: [
    ['FPEkVWcwV6rq537tDEf1KtyTxgDJzJwqtVrxNSW6p8Hu', 'Furthest funder found'],
    ['E4DJGpX73euqt5CFTEeXNxHxJ9WYNNyJxzAUX6sJf3sF', 'Collector, paid bots'],
    ['JwZJJGDtPvayWdnZnbuHhHBoPB2HwD9DkABMtP2bb4v', 'Distributor, 8 dev chains'],
    ['CssHMt6yuCJts4p75qAAiULxaM7dXY8tSNYYnnNmSbnA', 'Dev wallet #1'],
    ['3dBaSpzXvkP4vK4sNzd2cV2YR9eEK6m7Y3ztKgq1UF2d', 'Funded dev #2'],
    ['EFuPr1vjpCYhq35hZRm92j922os2V8XTFhsRpcftQFk6', 'Dev wallet #2'],
    ['4W9PgqTXeU9MHdeSiwCnFwB1CtYdG7XY2dE3faKLxvPA', 'Dev side wallet'],
    ['Gr25aikAh8nUtKhXofwzYLQfyiGSwQMJ9H9x5nfHRCaY', 'Cash-out pool'],
    ['5JuwoQxjzU1ZKsHwgXedQsD2eMpsCq1SEAH6kiWCkK4e', 'Split point'],
    ['12eEbENqUPRb2QakZ2mUyVfCpoGznfnbVotRHjSCPZVV', 'Main money hop 1'],
    ['VPDsrYpVCwGYrb21LcrntS7jNAPdRudwwZhrBNBcM3s', 'Main money hop 2'],
    ['4CynDNTQekWnE66srbvofNhpwFzj1fmuyXofUb6Au4q3', 'Main money hop 3'],
    ['6PfcytbZLuQY6xhBB78NbaKpWvCNykm65w8mvu3hfwra', 'Main money NOW'],
    ['6zGbLLt4bWFGLa34aV5AshqGmJVCg9hgPMaWPnDCt7WW', 'New wallet 1 (paid bots)'],
    ['CVhJtDqbAyGLRo6iQk3qkSbHje92zPQyzpvX5YzSY1Xz', 'New wallet 2'],
    ['8ajs2fiE8aEqJDjiBGRYKULYfbXHHMdF8EzmBYPp1Com', 'New wallet 3'],
    ['AjrGNHzA9aSKMLsY42h29UdCCMte3nViyAzjS2nq6eM9', 'New wallet 4'],
    ['26AmiwDSWNWvPQxinSwXD3SiQoAUC2h4DU4CkSGm5Agy', 'New wallet 5']
  ],
  coins: [
    ['7VcuAXsPofrWLKMk7PgqCSJMuzKtywvA3EQ4y7zRpump', 'Claude coin #1'],
    ['3fgkgqHanXxAZeU4VrCQxqahJ6iXBdY5zhtwYoibpump', 'Claude coin #2']
  ],
  tricks: [
    'Single-use wallets that close right after forwarding',
    'Temporary token accounts (create + close) to hide the next wallet',
    'Look-alike address (EFuECNEv…QFk6) to trick copy-paste',
    'One distributor funding ~8 dev chains at once',
    'Dozens of tiny payments to fresh wallets = fake holders / bots'
  ],
  /* the flow map, top to bottom */
  flow: [
    { n: 1, t: 'Where the money came from', m: 'before the coins', items: [
      { node: 'src', a: 'FPEkVWcwV6rq537tDEf1KtyTxgDJzJwqtVrxNSW6p8Hu', ic: 'SRC', t: 'Furthest funder found', d: 'Earliest wallet reached so far. Funded the collector.', tag: 'START' },
      { arrow: 'funded' },
      { node: 'hub', a: 'E4DJGpX73euqt5CFTEeXNxHxJ9WYNNyJxzAUX6sJf3sF', ic: 'HUB', t: 'Collector', d: 'Paid ~0.3 SOL to 6 bot wallets, then sent 259 SOL + USDC down a chain of throwaway wallets.', amt: '259 SOL', sub: '+ USDC' },
      { arrow: '259 SOL' },
      { chain: '9 throwaway wallets', sub: 'used once, then closed', hops: ['6qTs2V', 'EKAPrj', 'FKYYAq', 'Epb3x6', 'FLVbV5', '5NGwuX', 'G3KnNF', '6A7nPD', '5tjsnF'] },
      { arrow: '' },
      { node: 'hub', a: 'JwZJJGDtPvayWdnZnbuHhHBoPB2HwD9DkABMtP2bb4v', ic: 'HUB', t: 'Distributor', d: 'Split the money into ~25 SOL for each of about 8 dev chains.', amt: '~25 SOL', sub: '× 8 chains' }
    ]},
    { n: 2, t: 'Dev wallets & coins', m: 'the launches', items: [
      { arrow: '~25 SOL' },
      { chain: 'Dev chain', sub: 'throwaway hops', hops: ['Brjqrb', 'HXKp42', 'FgEM86', '8nxsmU'] },
      { arrow: '' },
      { node: 'dev', a: 'CssHMt6yuCJts4p75qAAiULxaM7dXY8tSNYYnnNmSbnA', ic: 'DEV', t: 'Dev wallet #1', d: 'Created Claude coin #1, then passed 26 SOL down the chain.', amt: '26 SOL', sub: 'passed on', tag: 'DEV' },
      { side: 'created', node: 'coin', a: '7VcuAXsPofrWLKMk7PgqCSJMuzKtywvA3EQ4y7zRpump', ic: 'COIN', t: 'Claude coin #1', d: 'Token made by dev wallet #1 on pump.fun.', coin: true },
      { arrow: '26 SOL' },
      { chain: 'Hop', sub: '', hops: ['4yLfxo'] },
      { arrow: '' },
      { node: 'src', a: '3dBaSpzXvkP4vK4sNzd2cV2YR9eEK6m7Y3ztKgq1UF2d', ic: '→', t: 'Funded dev #2', d: 'Passed the money to dev wallet #2.' },
      { arrow: '' },
      { node: 'dev', a: 'EFuPr1vjpCYhq35hZRm92j922os2V8XTFhsRpcftQFk6', ic: 'DEV', t: 'Dev wallet #2', d: 'Created Claude coin #2, bought 48% for 24.3 SOL and sold within ~2 minutes. Later sent 339 SOL to the cash-out pool and closed.', amt: '24.3 SOL', sub: 'dev buy 48%', tag: 'DEV' },
      { pair: [
        { side: 'created', node: 'coin', a: '3fgkgqHanXxAZeU4VrCQxqahJ6iXBdY5zhtwYoibpump', ic: 'COIN', t: 'Claude coin #2', d: 'Dev bought 48% and dumped it in ~2 minutes.', coin: true },
        { side: 'sent 10.8 SOL · got back 99', node: 'new', a: '4W9PgqTXeU9MHdeSiwCnFwB1CtYdG7XY2dE3faKLxvPA', ic: 'SIDE', t: 'Side wallet', d: 'Got 10.8 SOL, bought 5.4% of coin #2, sold everything and sent 99 SOL back to the dev. Closed.', amt: '5.4%', sub: 'bought' }
      ]}
    ]},
    { n: 3, t: 'Cash-out', m: '22:12 UTC · 17 Dec', items: [
      { arrow: '339 SOL' },
      { node: 'cash', a: 'Gr25aikAh8nUtKhXofwzYLQfyiGSwQMJ9H9x5nfHRCaY', ic: '$$$', t: 'Cash-out pool', d: 'Pooled money from several dev chains: 2,589 SOL + 25.7 USDC (~$143K).', amt: '2,589 SOL', sub: '~$143K', tag: 'POOL' },
      { arrow: '2,589 SOL', flow: true },
      { chain: '4 throwaway wallets', sub: 'all in seconds', hops: ['5ei5ktQHVMm29R94j5ui7aQPH1oASP7Up81V6UpapNJx', '4eWMbvnWvKRUUEadtfDNe5RUGm8wTsXcz2eTzyKAGNTA', 'GqHoiyjNkgvgtKeVgzREvFwbhx85Cp7iH6YGT8RzHqWK', '63ZfYgdc9ShLfR2HcuvTG4XroBWApnSK62FUwhvGVRtQ'] },
      { arrow: '' },
      { node: 'hub', a: '5JuwoQxjzU1ZKsHwgXedQsD2eMpsCq1SEAH6kiWCkK4e', ic: '⑂', t: 'Split point', d: 'At 22:16 UTC it sent 2,345 SOL on and funded 5 new wallets. ~240 SOL left in small sends (not traced yet).', amt: '2,589 SOL', sub: 'in', tag: 'SPLIT' }
    ]},
    { n: 4, t: 'After the split', m: 'where it is now', split: {
      main: [
        { arrow: '2,345 SOL', flow: true },
        { node: 'new', a: '12eEbENqUPRb2QakZ2mUyVfCpoGznfnbVotRHjSCPZVV', ic: '→', t: 'Hop 1', d: 'Received 2,345 SOL and passed it on. Empty.', amt: '2,345', sub: 'passed on' },
        { arrow: '', flow: true },
        { node: 'new', a: 'VPDsrYpVCwGYrb21LcrntS7jNAPdRudwwZhrBNBcM3s', ic: '→', t: 'Hop 2', d: 'Passed 2,345 SOL on through a temporary token account. Empty.', amt: '2,345', sub: 'passed on' },
        { arrow: '2,345 SOL', flow: true },
        { node: 'new', a: '4CynDNTQekWnE66srbvofNhpwFzj1fmuyXofUb6Au4q3', ic: '→', t: 'Hop 3', d: 'Passed 2,345 SOL on through a temporary token account. Empty.', amt: '2,345', sub: 'passed on' },
        { arrow: '', flow: true },
        { node: 'head', a: '6PfcytbZLuQY6xhBB78NbaKpWvCNykm65w8mvu3hfwra', ic: 'NOW', t: 'Money is here now', d: 'Latest wallet holding / forwarding the main 2,345 SOL. Being watched.', amt: '2,345 SOL', sub: '+ USDC', tag: 'LIVE' }
      ],
      fanTitle: '5 new wallets funded at the split',
      fan: [
        ['6zGbLLt4bWFGLa34aV5AshqGmJVCg9hgPMaWPnDCt7WW', 'New wallet 1', '1.52 SOL', 'Sent tiny amounts (0.003–0.05 SOL) to dozens of fresh wallets, then closed. This is how bots / fake holders get paid before a launch.'],
        ['CVhJtDqbAyGLRo6iQk3qkSbHje92zPQyzpvX5YzSY1Xz', 'New wallet 2', '1.60 SOL'],
        ['8ajs2fiE8aEqJDjiBGRYKULYfbXHHMdF8EzmBYPp1Com', 'New wallet 3', '1.14 SOL'],
        ['AjrGNHzA9aSKMLsY42h29UdCCMte3nViyAzjS2nq6eM9', 'New wallet 4', '0.30 SOL'],
        ['26AmiwDSWNWvPQxinSwXD3SiQoAUC2h4DU4CkSGm5Agy', 'New wallet 5', '0.21 SOL']
      ],
      note: '<b>Watch out:</b> wallet 1 already paid dozens of bot wallets. A new coin may come soon.'
    }}
  ]
};
