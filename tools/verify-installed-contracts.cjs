'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '4a5b5df453b741182669342bd5923c78fac3d3ac';
// Exact baseline shared runner SHA256 507985ddecdf4d76c568caaf371d8ca42efbbb6a897d4fe97c86eb10faa2de95.
// Baseline raw native array SHA256 6da0aed6e92744f910ebb725be8ccbd3a599ef6e7c3a8d98a7ba47f55afe9f72.
// Reviewed successor only converts the single real-download assertion to
// memory-only payload+filename checks and disables real downloads.
const TESTS_SHA256 = 'b20de0d4e944ecb3112534fca8903884bf8522dbdc4af1ddaecb3cfb780ea0d9';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/witch-hat-atelier-fan-ui';
const HELD = ["design-stamps"];
const EXPORT_TESTS = new Set(['atelier-note']);
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.HAT_SOURCE
  ? path.resolve(process.env.HAT_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.HAT_AUDIT
  ? path.resolve(process.env.HAT_AUDIT)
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
  assert.equal(sha256(Buffer.from(array)), 'e08662b8b9f6fc6e6bbac65fd1a4ee94129eb33d1ef11ff45c3d1b38dad63105');
  // Static reviewed copy of only the 24 eligible original actions.
  // The source runner footer and held test bodies are never executed.
  const tests = [
{name:"ink-tray",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#ink').selectOption('Ochre');await page.locator('#add').click();assert.equal(await page.locator('#tray span').nth(1).textContent(),'Ochre');await page.locator('#remove').click();assert.equal(await page.locator('#summary').textContent(),'1/8 SWATCHES');}},
{name:"ink-blend",run:async(page,downloadFile)=>{await page.locator('#first').fill('#000000');await page.locator('#second').fill('#ffffff');await page.locator('#ratio').fill('50');assert.equal(await page.locator('#hex').textContent(),'#808080');await page.locator('#ratio').fill('100');assert.equal(await page.locator('#copy').inputValue(),'#ffffff');}},
{name:"border-drawing",run:async(page,downloadFile)=>{await page.locator('#count').fill('6');assert.equal(await page.locator('#border-art text').count(),20);await page.locator('#motif').selectOption('◆');assert.equal(await page.locator('#border-art text').first().textContent(),'◆');}},
{name:"paper-strip",run:async(page,downloadFile)=>{await page.locator('#length').fill('53');await page.locator('#strip').fill('10');assert.equal(await page.locator('#result').textContent(),'5 strips · 3 left');assert.equal(await page.locator('#strips span.left').textContent(),'3 left');}},
{name:"stamp-library",run:async(page,downloadFile)=>{await page.locator('#sort').selectOption('count');assert.match(await page.locator('#stamps .card').first().textContent(),/Diamond/);await page.locator('#query').fill('Star');assert.equal(await page.locator('#summary').textContent(),'1 DESIGNS');}},
{name:"cloth-swatches",run:async(page,downloadFile)=>{await page.locator('#width').fill('20');await page.locator('#direction').selectOption('45');assert.match(await page.locator('#cloth').getAttribute('style'),/45deg/);assert.equal(await page.locator('#summary').textContent(),'20 PX STRIPES');}},
{name:"star-rosette",run:async(page,downloadFile)=>{await page.locator('#points').fill('12');assert.equal((await page.locator('#rosette polygon').getAttribute('points')).split(' ').length,24);assert.equal(await page.locator('#summary').textContent(),'12 POINTS');}},
{name:"flower-repeat",run:async(page,downloadFile)=>{await page.locator('#rows').fill('5');assert.equal(await page.locator('#flowers span').count(),20);await page.locator('#cols').fill('6');assert.equal(await page.locator('#summary').textContent(),'30 FLOWERS');}},
{name:"window-mosaic",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Pane 1',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'2 COLORED');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'0 COLORED');}},
{name:"compass-art",run:async(page,downloadFile)=>{await page.locator('#circles').fill('5');await page.locator('#lines').fill('12');assert.equal(await page.locator('#compass circle').count(),5);assert.equal(await page.locator('#compass line').count(),12);}},
{name:"paper-petals",run:async(page,downloadFile)=>{await page.locator('#count').fill('10');assert.equal(await page.locator('#petals path').count(),10);await page.locator('#alternate').uncheck();assert.equal(await page.locator('#petals path').nth(1).getAttribute('fill'),'#8eb09e');}},
{name:"tapestry-grid",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Stitch 1',exact:true}).click();await page.getByRole('button',{name:'Stitch 6',exact:true}).click();assert.match(await page.locator('#counts').textContent(),/Rows: 1 \/ 1 \/ 0 \/ 0 \/ 0 · Columns: 2/);await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0 STITCHES');}},
{name:"lesson-cards",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Down Ink palette'}).click();assert.equal(await page.locator('#lessons h3').first().textContent(),'1. Paper borders');await page.getByRole('button',{name:'Complete Paper borders'}).click();assert.equal(await page.locator('#summary').textContent(),'1/4 COMPLETE');}},
{name:"supply-ledger",run:async(page,downloadFile)=>{await page.locator('#add').click();assert.equal(await page.locator('#balance').textContent(),'48 points remaining');await page.locator('#points').fill('50');await page.locator('#add').click();assert.match(await page.locator('#status').textContent(),/insufficient/);await page.locator('#undo').click();assert.equal(await page.locator('#balance').textContent(),'60 points remaining');}},
{name:"project-stages",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Flower page'}).click();await page.getByRole('button',{name:'Flower page'}).click();assert.equal(await page.locator('#summary').textContent(),'2/4 FINISHED');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'1/4 FINISHED');}},
{name:"drawer-labels",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Drawer 1: Empty'}).click();await page.getByRole('button',{name:'Drawer 2: Empty'}).click();assert.match(await page.locator('#status').textContent(),/already stored/);await page.getByRole('button',{name:'Drawer 1: Brushes'}).click();assert.equal(await page.locator('#summary').textContent(),'0/6 USED');}},
{name:"atelier-note",run:async(page,downloadFile)=>{await page.locator('#recipient').fill('Cai');assert.equal(await page.locator('#to').textContent(),'Dear Cai,');const note=[await page.locator('#to').textContent(),await page.locator('#message').textContent(),await page.locator('#from').textContent()].join('\n');assert.equal(await downloadFile('Export note','atelier-note.txt'),note);}},
{name:"workshop-timetable",run:async(page,downloadFile)=>{await page.locator('#reserve').click();await page.locator('#reserve').click();assert.match(await page.locator('#status').textContent(),/already reserved/);await page.getByRole('button',{name:'Remove Decorative paper craft'}).click();assert.equal(await page.locator('#summary').textContent(),'0 SESSIONS');}},
{name:"tile-layout",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tile 1',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1/6 CORRECT');await page.locator('#tile').selectOption('✦');await page.getByRole('button',{name:'Tile 2',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'2/6 CORRECT');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'1/6 CORRECT');}},
{name:"paper-maze",run:async(page,downloadFile)=>{await page.locator('#right').click();await page.locator('#down').click();assert.equal(await page.locator('#moves').textContent(),'1 moves');await page.locator('#right').click();await page.locator('#right').click();await page.locator('#down').click();await page.locator('#down').click();await page.locator('#down').click();assert.equal(await page.locator('#summary').textContent(),'ARRIVED');}},
{name:"shape-turn",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Shape 3 rotated 270 degrees'}).click();assert.equal(await page.locator('#summary').textContent(),'1/6 ALIGNED');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/6 ALIGNED');}},
{name:"flower-match",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Flower card 1',exact:true}).click();await page.getByRole('button',{name:'Flower card 6',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1/4 MATCHED');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/4 MATCHED');}},
{name:"star-chart",run:async(page,downloadFile)=>{await page.locator('#connect').click();await page.locator('#connect').click();assert.equal(await page.locator('#chart line').count(),1);await page.locator('#undo').click();assert.equal(await page.locator('#chart line').count(),0);}},
{name:"story-sequence",run:async(page,downloadFile)=>{await page.locator('#check').click();assert.equal(await page.locator('#summary').textContent(),'TRY AGAIN');await page.getByRole('button',{name:'Up Sketch'}).click();await page.getByRole('button',{name:'Up Color'}).click();await page.locator('#check').click();assert.equal(await page.locator('#summary').textContent(),'CORRECT');}}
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
    let expected=reviewed.get(t.name);
    if(t.name==='atelier-note'){
      // Same recipient input and salutation, with a neutral local sample.
      const input=/#recipient'\)\.fill\('([^']+)'\)/;
      const original=input.exec(expected);assert.ok(original);
      const salutation='Dear '+original[1]+',';
      assert.equal(expected.split(salutation).length,2);
      expected=expected.replace(input,"#recipient').fill('Cai')").replace(salutation,'Dear Cai,');
    }
    assert.equal(t.run.toString(),expected,'Static original test body differs: '+t.name);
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
  // Neutral local sample input values only. Original runtime, selectors and
  // behavior unchanged; private HTML is never packaged.
  if(slug==='atelier-note'){
    for(const [id,value] of [['recipient','Bea'],['sender','Ada']]){
      const target=new RegExp('(<input id="'+id+'" value=")[^"]+(" maxlength="45">)','g');
      assert.equal((html.match(target)||[]).length,1);
      html=html.replace(target,(_,start,end)=>start+value+end);
    }
  }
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
  assert.equal(libraryManifest.name,'@'+SCOPE+'/witch-hat-atelier-fan-ui');
  const catalog = {components:libraryManifest.files.filter(slug=>safeSlug(slug)&&fs.existsSync(path.join(root,slug,'package.json'))).map(slug=>{
    const p=readJSON(path.join(root,slug,'package.json'));
    assert.equal(p.name,'@'+SCOPE+'/atelier-'+slug);
    assert.equal(p.version,'0.1.0');
    const entry='index.html',script=slug+'.js',style=slug+'.css';
    for(const filename of [entry,script,style])assert.ok(p.files.includes(filename),'Missing original manifest entry '+slug+'/'+filename);
    return {slug,entry,script,style};
  })};
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.1.0');
  assert.equal(audit.umbrellaBaseName, 'witch-hat-atelier-fan-ui');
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
    assert.equal(entry.baseName, 'atelier-' + entry.slug);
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
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-atelier-consumer","private":true,"version":"0.0.0"}\n');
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
  const mode = process.env.HAT_MODE, archiveRoot = process.env.HAT_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set HAT_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set HAT_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'atelier-installed-'));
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
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:false});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        page.on('download',()=>errors.push('Unexpected filesystem download'));
        // Capture only the one reviewed synthetic export scenarios. No real
        // Blob URLs are allocated, no anchor navigation or file download occurs.
        await page.addInitScript(({allowed})=>{
          const blobs=new Map(), captures=[];
          let sequence=0;
          URL.createObjectURL=blob=>{
            if(!allowed || !(blob instanceof Blob) || blob.size>65536 ||
               blob.type!=='text/plain')
              throw new Error('Unreviewed or oversized Blob export');
            const url='blob:'+location.origin+'/installed-in-memory-'+(++sequence);
            blobs.set(url,blob);
            return url;
          };
          URL.revokeObjectURL=url=>blobs.delete(url);
          HTMLAnchorElement.prototype.click=function(){
            if(!allowed || !this.hasAttribute('download') || !blobs.has(this.href))
              throw new Error('Blocked anchor action');
            const blob=blobs.get(this.href);
            captures.push({filename:this.download,text:blob.text()});
          };
          Object.defineProperty(globalThis,'__installedCaptureCount',{value:()=>captures.length});
          Object.defineProperty(globalThis,'__installedConsumeCapture',{value:async()=>{
            const item=captures.shift();
            return item?{filename:item.filename,text:await item.text}:null;
          }});
        },{allowed:EXPORT_TESTS.has(entry.slug)});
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
            assert.ok(EXPORT_TESTS.has(entry.slug),'Export outside reviewed scenarios');
            assert.equal(await page.evaluate(()=>globalThis.__installedCaptureCount()),0);
            await page.getByRole('button',{name:button}).click();
            assert.equal(await page.evaluate(()=>globalThis.__installedCaptureCount()),1);
            const capture=await page.evaluate(()=>globalThis.__installedConsumeCapture());
            assert.ok(capture,'Actual in-memory Blob payload missing');
            assert.equal(capture.filename,filename);
            assert.equal(typeof capture.text,'string');
            return capture.text;
          };
          await run(page,downloadFile);
          assert.equal(await page.evaluate(()=>globalThis.__installedCaptureCount()),0,'Unexpected unused Blob capture');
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

