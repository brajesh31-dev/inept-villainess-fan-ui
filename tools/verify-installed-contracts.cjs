'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '3f0bbf266f8169cb6e6b8b123b42b841735c0313';
const TESTS_SHA256 = '3f6f32c1aff2d11314b4e8d280547a8e0a7fbfd56a2cc5100ac0a1a3a20cb8ce';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/inept-villainess-fan-ui';
const HELD = ["silk-diptych"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.INEPT_VILLAINESS_SOURCE
  ? path.resolve(process.env.INEPT_VILLAINESS_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.INEPT_VILLAINESS_AUDIT
  ? path.resolve(process.env.INEPT_VILLAINESS_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

function extractTests(catalog) {
  const file = path.join(root, 'tools/test-components.cjs');
  const bytes = regularFile(file);
  assert.equal(sha256(bytes), TESTS_SHA256, 'Original component test source changed; review static snapshot and hash before proceeding');
  const source = bytes.toString('utf8');
  const startMarker = 'const tests=[\n';
  const endMarker = '\n];\n(async()=>{';
  const start = source.indexOf(startMarker), end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'Cannot find exact reviewed test array bounds');
  assert.equal(source.lastIndexOf(startMarker), start);
  assert.equal(source.lastIndexOf(endMarker), end);
  const array = source.slice(start + 'const tests='.length, end + 2);
  assert.ok(array.startsWith('[\n') && array.endsWith('\n]'));
  assert.equal(sha256(Buffer.from(array)), '8c8f2e341d312599b30ea81ad10937e864c1e416b23fbbf35a3c3b5da5aa5dd6');
  // Static reviewed copy of only the 24 eligible original actions.
  // The source runner footer and held test bodies are never executed.
  const tests = [
{name:"thread-palette",run:async(page,downloadFile)=>{await page.locator('#b').fill('#c6a15c');assert.equal(await page.locator('#summary').textContent(),'2 DISTINCT THREADS');assert.match(await page.locator('#palette .card').nth(1).textContent(),/#C6A15C/);}},
{name:"weave-comparison",run:async(page,downloadFile)=>{await page.locator('#a').fill('24');assert.equal(await page.locator('#summary').textContent(),'24 PX / 18 PX');assert.equal(await page.locator('#left').evaluate(x=>x.style.backgroundSize),'24px 24px');}},
{name:"flower-symmetry",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Cell 1 blank'}).click();assert.equal(await page.locator('#summary').textContent(),'2 STAMPS');assert.equal(await page.getByRole('button',{name:'Cell 4 Gold'}).count(),1);await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'0 STAMPS');}},
{name:"ribbon-order",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#ribbon').selectOption('Plum');await page.locator('#add').click();await page.getByRole('button',{name:'Move up 2'}).click();assert.match(await page.locator('#ribbons .row').first().textContent(),/Plum/);await page.locator('#undo').click();assert.match(await page.locator('#ribbons .row').first().textContent(),/Gold/);}},
{name:"silk-proportion",run:async(page,downloadFile)=>{await page.locator('#width').fill('80');await page.locator('#ratio').selectOption('2');assert.equal(await page.locator('#size').textContent(),'80 × 40.0 units');}},
{name:"motif-catalog",run:async(page,downloadFile)=>{await page.locator('#theme').selectOption('Flower');assert.equal(await page.locator('#summary').textContent(),'2 MOTIFS');await page.locator('#sort').selectOption('Code');assert.match(await page.locator('#catalog .card').first().textContent(),/Peony/);}},
{name:"poetry-scroll",run:async(page,downloadFile)=>{await page.locator('#name').fill('Evening lotus');await page.locator('#poem').fill('Quiet water');assert.equal(await page.locator('#title').textContent(),'Evening lotus');assert.equal(await page.locator('#summary').textContent(),'11 CHARS');}},
{name:"verse-order",run:async(page,downloadFile)=>{await page.locator('#check').click();assert.equal(await page.locator('#summary').textContent(),'TRY AGAIN');await page.getByRole('button',{name:'Up Morning lotus'}).click();await page.getByRole('button',{name:'Up Evening breeze'}).click();await page.locator('#check').click();assert.equal(await page.locator('#summary').textContent(),'CORRECT');}},
{name:"stationery-seal",run:async(page,downloadFile)=>{await page.locator('#shape').selectOption('Diamond');await page.locator('#initials').fill('LOT');assert.equal(await page.locator('#summary').textContent(),'DIAMOND · LOT');assert.equal(await page.locator('#seal polygon').count(),1);}},
{name:"letter-envelope",run:async(page,downloadFile)=>{await page.locator('#height').fill('80');assert.equal(await page.locator('#summary').textContent(),'FLAP 80 UNITS');assert.match(await page.locator('#envelope path').getAttribute('d'),/120 120/);}},
{name:"letter-folders",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#folder').selectOption('Poetry');await page.locator('#name').fill('Lotus verse');await page.locator('#add').click();await page.locator('#view').selectOption('Poetry');assert.equal(await page.locator('#summary').textContent(),'1 LETTERS');await page.getByRole('button',{name:'Remove Lotus verse'}).click();assert.equal(await page.locator('#summary').textContent(),'0 LETTERS');}},
{name:"calligraphy-proof",run:async(page,downloadFile)=>{await page.locator('#size').fill('32');await page.locator('#line').fill('20');assert.equal(await page.locator('#summary').textContent(),'32 PX · 2.0 LINE');assert.equal(await page.locator('#proof').evaluate(x=>x.style.fontSize),'32px');}},
{name:"garden-gathering",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#activity').fill('Tea');await page.locator('#time').fill('13:00');await page.locator('#add').click();assert.match(await page.locator('#events .card').first().textContent(),/Tea/);assert.equal(await page.locator('#summary').textContent(),'2 ACTIVITIES');}},
{name:"flower-place-labels",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'1 LABELS');assert.match(await page.locator('#status').textContent(),/unique/);await page.getByRole('button',{name:'Remove Lotus table'}).click();assert.equal(await page.locator('#summary').textContent(),'0 LABELS');}},
{name:"craft-supply-count",run:async(page,downloadFile)=>{await page.locator('#kits').fill('6');assert.equal(await page.locator('#summary').textContent(),'30 ITEMS');await page.locator('#paper').fill('5');assert.equal(await page.locator('#summary').textContent(),'42 ITEMS');}},
{name:"lantern-paper-pattern",run:async(page,downloadFile)=>{await page.locator('#count').fill('10');assert.equal(await page.locator('#summary').textContent(),'10 MOTIFS');assert.equal(await page.locator('#lanterns span').count(),10);}},
{name:"garden-display-map",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Area 1 Empty'}).click();await page.getByRole('button',{name:'Area 3 Empty'}).click();assert.equal(await page.locator('#summary').textContent(),'1/6 DISPLAYED');assert.equal(await page.getByRole('button',{name:'Area 3 Poetry'}).count(),1);}},
{name:"festival-print-program",run:async(page,downloadFile)=>{assert.equal(await page.locator('#sheets').textContent(),'45 sheets');await page.locator('#duplex').uncheck();assert.equal(await page.locator('#sheets').textContent(),'90 sheets');}},
{name:"lotus-medallion",run:async(page,downloadFile)=>{await page.locator('#count').fill('12');assert.equal(await page.locator('#summary').textContent(),'12 PETALS');assert.equal(await page.locator('#lotus ellipse').count(),12);}},
{name:"plum-gold-palette",run:async(page,downloadFile)=>{await page.locator('#split').fill('70');assert.equal(await page.locator('#ratio').textContent(),'70% / 30%');await page.locator('#a').fill('#123456');assert.match(await page.locator('#summary').textContent(),/#123456/);}},
{name:"flower-tile-puzzle",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Position 1 tile 2'}).click();await page.getByRole('button',{name:'Position 2 tile 1'}).click();await page.getByRole('button',{name:'Position 3 tile 4'}).click();await page.getByRole('button',{name:'Position 4 tile 3'}).click();await page.locator('#check').click();assert.equal(await page.locator('#summary').textContent(),'SOLVED');}},
{name:"poetry-bookmarks",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#title').fill('Plum verse');await page.locator('#page').fill('4');await page.locator('#add').click();assert.match(await page.locator('#bookmarks .card').first().textContent(),/Plum verse/);await page.getByRole('button',{name:'Remove Plum verse'}).click();assert.equal(await page.locator('#summary').textContent(),'1 BOOKMARKS');}},
{name:"palace-border-proof",run:async(page,downloadFile)=>{await page.locator('#width').fill('9');await page.locator('#style').selectOption('dashed');assert.equal(await page.locator('#summary').textContent(),'9 PX · DASHED');assert.equal(await page.locator('#proof').evaluate(x=>x.style.borderStyle),'dashed');}},
{name:"folio-chapters",run:async(page,downloadFile)=>{await page.locator('#add').click();assert.equal(await page.locator('#active').textContent(),'Lotus garden');await page.locator('#remove').click();assert.equal(await page.locator('#summary').textContent(),'3 CHAPTERS');await page.getByRole('button',{name:'Poetry',exact:true}).click();assert.equal(await page.locator('#active').textContent(),'Poetry');}}
  ];
  const reviewed = new Map();
  const originalLines=array.slice(2,-2).split('\n');
  assert.equal(originalLines.length,catalog.components.length);
  for (const line of originalLines) {
    const match=/^\{name:"([^"]+)",run:(async\(page,downloadFile\)=>\{.*\})\},?$/.exec(line);
    assert.ok(match,'Unexpected reviewed test declaration format');
    assert.ok(!reviewed.has(match[1]),'Duplicate original test');
    reviewed.set(match[1],match[2]);
  }
  assert.deepEqual([...reviewed.keys()],catalog.components.map(c=>c.slug));
  assert.equal(tests.length,24);
  assert.deepEqual(tests.map(t=>t.name),catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  for(const t of tests) {
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(typeof t.run,'function');
    assert.equal(t.run.toString(),reviewed.get(t.name),'Static original test body differs: '+t.name);
  }
  return new Map(tests.map(t=>[t.name,t.run]));
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), libraryManifest = readJSON(path.join(root,'package.json'));
  assert.equal(libraryManifest.name,'@'+SCOPE+'/inept-villainess-fan-ui');
  const catalog = {components:libraryManifest.files.filter(slug=>safeSlug(slug)&&fs.existsSync(path.join(root,slug,'package.json'))).map(slug=>{
    const p=readJSON(path.join(root,slug,'package.json'));
    assert.equal(p.name,'@'+SCOPE+'/ineptvillainess-'+slug);
    assert.equal(p.version,'0.1.0');
    const entry='index.html',script=slug+'.js',style=slug+'.css';
    for(const filename of [entry,script,style])assert.ok(p.files.includes(filename),'Missing original manifest entry '+slug+'/'+filename);
    return {slug,entry,script,style};
  })};
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.1.0');
  assert.equal(audit.umbrellaBaseName, 'inept-villainess-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 25);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,24);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'ineptvillainess-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-inept-villainess-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.fail('Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.INEPT_VILLAINESS_MODE, archiveRoot = process.env.INEPT_VILLAINESS_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set INEPT_VILLAINESS_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set INEPT_VILLAINESS_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'inept-villainess-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:true});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async(button,filename)=>{
            const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:button}).click()]);
            assert.equal(dl.suggestedFilename(),filename);
            assert.equal(await dl.failure(),null,'Actual local download failed');
            const saved=await dl.path();
            assert.ok(saved,'Download bytes missing');
            return fsp.readFile(saved,'utf8');
          };
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*2,'exact installed JS/CSS matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

