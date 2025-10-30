// server/server-proxy.js
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5173;
const RIOT_KEY = process.env.RIOT_API_KEY;
if(!RIOT_KEY){
  console.error('Missing RIOT_API_KEY in environment. Set RIOT_API_KEY=RGAPI-xxxxx');
  process.exit(1);
}
const clientDist = path.join(__dirname, '..', 'client', 'dist');
app.get('/api/matches', async (req, res) => {
  try {
    const sample = [
      { id: 'demo1', teamA: 'Scarecr00w', teamB: 'ShadowFang', time: new Date(Date.now()+3600*1000).toISOString(), status: 'Upcoming' },
      { id: 'demo2', teamA: 'Gen.G', teamB: 'T1', time: new Date().toISOString(), status: 'Live' }
    ];
    // test Riot call (non-critical) to verify connectivity
    try {
      const region = 'euw1';
      const testName = 'Faker';
      const r = await fetch(`https://${region}.api.riotgames.com/lol/summoner/v4/summoners/by-name/${encodeURIComponent(testName)}`, {
        headers: { 'X-Riot-Token': RIOT_KEY }
      });
      if (r.ok) {
        const info = await r.json();
        sample.unshift({ id: 'riot-test', teamA: 'RiotAPI', teamB: info.name || 'Unknown', time: new Date().toISOString(), status: 'Info' });
      }
    } catch(e){
      console.warn('Riot test call failed:', e.message || e);
    }
    res.json(sample);
  } catch(err){
    console.error(err);
    res.status(500).json({ error: err.message || 'failed' });
  }
});
// serve client if built
if (require('fs').existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
} else {
  app.get('*', (req, res) => res.status(404).send('Client not built'));
}
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
