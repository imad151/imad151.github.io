importScripts('bounded.js');
onmessage = e => { const r = self.boundedRun(e.data); postMessage({out: r.out, err: r.err}); };
