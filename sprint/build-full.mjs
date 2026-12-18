// Build in a disposable staging directory. Leave the development checkout intact.
import {cpSync, mkdirSync, writeFileSync, readFileSync, readdirSync,rmSync, symlinkSync,existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import sharp from 'sharp'
const stage='.apex-web'
mkdirSync(stage,{recursive:true})
for(const entry of readdirSync(stage))if(entry!=='.next')rmSync(stage+'/'+entry,{recursive:true,force:true})
for(const name of ['src','public','scripts','package.json','tsconfig.json','next.config.ts','postcss.config.mjs','sprint/gifts.js'])cpSync(name,stage+'/'+name,{recursive:true})
symlinkSync(process.cwd()+'/node_modules',stage+'/node_modules','dir')
process.chdir(stage)
const edit=(p,fn)=>writeFileSync(p,fn(readFileSync(p,'utf8')))
for(const p of ['press','home','branding/legacy','favicon.ico'])rmSync('public/'+p,{recursive:true,force:true})
for(const item of readdirSync('src/app',{withFileTypes:true})){
 if(item.isDirectory()&&!['fonts','play','build.json'].includes(item.name)||/^(twitter-image|opengraph-image|sitemap|robots)/.test(item.name))rmSync('src/app/'+item.name,{recursive:true,force:true})
}
const mark='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#101116"/><path fill="#ff5128" d="M6 78 42 20h18L24 78zm29 0 30-49 28 49H73l-9-17-10 17z"/></svg>'
for(const file of readdirSync('public/branding')){
 if(file.startsWith('powered-by'))continue
 const dest='public/branding/'+file
 if(file.endsWith('.svg'))writeFileSync(dest,mark)
 if(file.endsWith('.png')){const {width}=await sharp(dest).metadata();await sharp(Buffer.from(mark)).resize(width).png().toFile(dest)}
}
edit('src/lib/site.ts',s=>s.replace('"LibreCorsa"','"Apex Run"').replace('LibreCorsa: Free Open-Source Browser Racing Simulator','Apex Run | Formula Racing').replace('https://github.com/librecorsa/librecorsa','https://github.com/SanskariXD/librecorsa-Custom').replace('https://librecorsa.org','https://apex-run-18.vercel.app'))
edit('src/components/ui/LibreCorsaLogo.tsx',s=>s.split('const SIZES =')[0]+`
export const LibreCorsaMark: React.FC<LibreCorsaMarkProps> = ({className}) => <img src="/branding/librecorsa-mark.svg" className={className} alt="Apex Run" width={44} height={44}/>;
export const LibreCorsaLogo: React.FC<LibreCorsaLogoProps> = ({variant,size,className}) => <span className={className} style={{display:'inline-flex',alignItems:'center',gap:10,fontSize:size==="lg"?"clamp(24px,4vw,42px)":size==="sm"?18:24,fontStyle:'italic',fontWeight:950,letterSpacing:'-.055em',whiteSpace:'nowrap'}}><LibreCorsaMark className="h-[1.35em] w-[1.35em]"/>{variant!=="mark"&&"APEX RUN"}</span>;
`)
edit('src/app/layout.tsx',s=>s.replace(/<script\s+type="application\/ld\+json"[\s\S]*?\/>/,''))
edit('src/app/play/page.tsx',s=>s.replace('Play LibreCorsa','Play Apex Run'))
writeFileSync('src/app/page.tsx',`export default function Entry(){return <main><a href="/play">Start Apex Run</a><script dangerouslySetInnerHTML={{__html:'location.replace("/play"+location.search+location.hash)'}}/></main>}`)
edit('tsconfig.json',s=>s.replace('"**/*.ts", "**/*.tsx"', '"src/**/*.ts", "src/**/*.tsx"'))
edit('src/components/LibreCorsaSimulator.tsx',s=>s.replace('if (onboarded) {','if (onboarded || new URLSearchParams(location.search).get("demo")==="1") {'))
edit('src/lib/sim/CarAudio.ts',s=>s.replace("const loadId = ++this.bankLoadId;",`const loadId = ++this.bankLoadId;
    if (this.sound.assetDir.startsWith("/")) {
      this.setEngineVoice(this.samplesLoaded ? "samples" : "synth");
      if (!this.samplesLoaded) await this.loadRealSamples(ctx, this.fallbackDestination ?? this.masterGain ?? ctx.destination);
      return;
    }`))
// Only entries supported by this static single-player build. Surface source and licence alongside credits.
edit('src/components/menu/TitleMenu.tsx',s=>s.replace('const panelItems = items.filter',`for (let i=items.length-1; i>=0; i--) {
    if (["multiplayer","support","request","career","challenge"].includes(items[i].id)) items.splice(i,1);
  }
  const panelItems = items.filter`).replace('<PoweredByLibreCorsa />',`<PoweredByLibreCorsa />
      <a href="https://github.com/SanskariXD/librecorsa-Custom/tree/main/sprint" target="_blank" rel="noopener" className="underline">Apex Run source and asset credits</a>
      <a href="/tracks/rwanda_official/LICENSE.md" target="_blank" rel="noopener">RISE Motordrome by Alp Yalay (LibreCorsa) · CC BY-NC-SA 4.0</a>`))
edit('src/lib/render/ktx2.ts',s=>s.replace('return value === "off"', 'if (!value) return "off"; return value === "off"'))
edit('src/lib/sim/lc26-audio.ts',s=>s.replace('export function prefetchSoundBank(assetDir: string): void {','export function prefetchSoundBank(assetDir: string): void { if (assetDir.startsWith("/")) return;'))
process.env.NEXT_PUBLIC_HOSTED_CONTENT='1' 
process.env.NEXT_PUBLIC_HOSTED_ALLOW='lc26,lc25,rwanda_official,rwanda_official_short'
process.env.NEXT_TELEMETRY_DISABLED='1'
execFileSync(process.execPath,['node_modules/next/dist/bin/next','build','--webpack'],{stdio:'inherit'})
writeFileSync('out/demo.html','<!doctype html><meta http-equiv="refresh" content="0;url=/play?demo=1"><a href="/play?demo=1">Start demo</a>')
execFileSync(process.execPath,['scripts/site/build-offline-manifest.mjs'])
rmSync('../apex-dist',{force:true,recursive:true})
cpSync('out','../apex-dist',{recursive:true})
