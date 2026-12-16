const tier=new URL(self.location.href).searchParams.get('tier')==='pocket'?'pocket':'full';
const prefix='snowline-ember-'+self.registration.scope+'-';
const version=prefix+'b47ebe4bb2d4-'+tier;
const entries={"full":["a/rock-arm-3KAVNQ5D.webp","a/rock-normal-NPFYLW2C.webp","a/rock-color-TVUX4O6Z.webp","a/snow-color-ZKUMEU2Z.webp","a/snow-normal-36CDG7YB.webp","a/ch0-KSZPRT7D.webp","a/ch1-2MSMFZWH.webp","a/ch2-J73NEZ5V.webp","a/ch3-GBQ2MLIL.webp","a/ch4-DIV5CLX2.webp","a/ch5-YEVLJG7X.webp","a/impeller-PLQ5A5MN.mp3","a/crawler-CBREE2JV.mp3","a/induction-JL23HGOU.mp3","a/bypass-EXLQAZ7Z.mp3","a/skid-NLXMS2QO.mp3","a/servo-EAFJNJTS.mp3","a/latch-DWEHSSZT.mp3","a/bleed-S2SSR6I7.mp3","a/hatch-BHRQKA2D.mp3","a/engage-OCEZA6UY.mp3","a/pulse-RXG2SQH5.mp3","a/iris-STGZO7CW.mp3","a/breakup-2H75UTZ3.mp3","a/tumble-BLPTPION.mp3","a/rupture-U2M45D76.mp3","a/shatter-FSJBMWXX.mp3","a/crossing-OWYUZDQM.mp3","a/thrust-H2PEEDIQ.mp3","a/glide-LU3IBGXU.mp3","a/612663-GDNFX6ES.mp3","a/612665-6DALNAU2.mp3","a/587443-UJ65OJGN.mp3","a/752165-MFXR2YMG.mp3","a/623013-EOH4YZJQ.mp3","a/703247-GVFMYGQM.mp3","a/703248-3D6MZOW6.mp3","a/SnowWalk-25DHOT7H.mp3","a/SnowWalk2-J52PINXZ.mp3","a/breach-OGK4XBET.mp3","a/trainRoute-IYZIAZ75.mp3","a/key-G5EPNYPP.mp3","a/objective-SA5DK2BF.mp3","a/charge-KUH3BFDP.mp3","a/obstacle-WQ437UDY.mp3","a/flank-J3M2S7Z5.mp3","a/blast-RU5PHJSY.mp3","a/canyon-MUXCXT2Y.mp3","a/barrier-ASDIFZBS.mp3","a/rail-GCXAFVZ5.mp3","a/train-ECY3YBOJ.mp3","a/beam-YONVTSLU.mp3","a/tunnel-YDCLOA6B.mp3","a/pursuit-HHHEKHV5.mp3","a/flare-UFKM7PKE.mp3","a/ark-BS46LJE5.mp3","a/split-5V2QSMCX.mp3","a/skiff-G4ARDX4N.mp3","a/collapse-HLOSLM7Y.mp3","a/avalanche-DVA7C7ET.mp3","a/pursued-5UTH4P3O.mp3","a/weakpoint-HMEKPK24.mp3","a/alongside-ULZJVQZ2.mp3","a/align-5CRH7OTG.mp3","a/final-T4RUTZFN.mp3","a/dock-JIWLNVW7.mp3","a/againGate-PDVQRE7V.mp3","a/againJump-NGQU5B3M.mp3","a/againRail-T4OCKE37.mp3","a/againSwap-72LPW7R7.mp3","a/againLift-SX7ZSDVK.mp3","a/againSnow-RQL2YB4Y.mp3","a/againRoof-LVWZJILF.mp3","a/leftSafe-GG7TDKFC.mp3","a/rightSafe-4EW2EOH7.mp3","a/cover-83a0bb04d6a3.webp","engine-2b2c9ddac3e6.js","world-4208bb791cf2.js","site.webmanifest","icon-192.png","icon-512.png","index.html"],"pocket":["a/ch0-KSZPRT7D.webp","a/ch1-2MSMFZWH.webp","a/ch2-J73NEZ5V.webp","a/ch3-GBQ2MLIL.webp","a/ch4-DIV5CLX2.webp","a/ch5-YEVLJG7X.webp","a/impeller-PLQ5A5MN.mp3","a/crawler-CBREE2JV.mp3","a/induction-JL23HGOU.mp3","a/bypass-EXLQAZ7Z.mp3","a/skid-NLXMS2QO.mp3","a/servo-EAFJNJTS.mp3","a/latch-DWEHSSZT.mp3","a/bleed-S2SSR6I7.mp3","a/hatch-BHRQKA2D.mp3","a/engage-OCEZA6UY.mp3","a/pulse-RXG2SQH5.mp3","a/iris-STGZO7CW.mp3","a/breakup-2H75UTZ3.mp3","a/tumble-BLPTPION.mp3","a/rupture-U2M45D76.mp3","a/shatter-FSJBMWXX.mp3","a/crossing-OWYUZDQM.mp3","a/thrust-H2PEEDIQ.mp3","a/glide-LU3IBGXU.mp3","a/612663-GDNFX6ES.mp3","a/612665-6DALNAU2.mp3","a/587443-UJ65OJGN.mp3","a/752165-MFXR2YMG.mp3","a/623013-EOH4YZJQ.mp3","a/703247-GVFMYGQM.mp3","a/703248-3D6MZOW6.mp3","a/SnowWalk-25DHOT7H.mp3","a/SnowWalk2-J52PINXZ.mp3","a/breach-OGK4XBET.mp3","a/trainRoute-IYZIAZ75.mp3","a/key-G5EPNYPP.mp3","a/objective-SA5DK2BF.mp3","a/charge-KUH3BFDP.mp3","a/obstacle-WQ437UDY.mp3","a/flank-J3M2S7Z5.mp3","a/blast-RU5PHJSY.mp3","a/canyon-MUXCXT2Y.mp3","a/barrier-ASDIFZBS.mp3","a/rail-GCXAFVZ5.mp3","a/train-ECY3YBOJ.mp3","a/beam-YONVTSLU.mp3","a/tunnel-YDCLOA6B.mp3","a/pursuit-HHHEKHV5.mp3","a/flare-UFKM7PKE.mp3","a/ark-BS46LJE5.mp3","a/split-5V2QSMCX.mp3","a/skiff-G4ARDX4N.mp3","a/collapse-HLOSLM7Y.mp3","a/avalanche-DVA7C7ET.mp3","a/pursued-5UTH4P3O.mp3","a/weakpoint-HMEKPK24.mp3","a/alongside-ULZJVQZ2.mp3","a/align-5CRH7OTG.mp3","a/final-T4RUTZFN.mp3","a/dock-JIWLNVW7.mp3","a/againGate-PDVQRE7V.mp3","a/againJump-NGQU5B3M.mp3","a/againRail-T4OCKE37.mp3","a/againSwap-72LPW7R7.mp3","a/againLift-SX7ZSDVK.mp3","a/againSnow-RQL2YB4Y.mp3","a/againRoof-LVWZJILF.mp3","a/leftSafe-GG7TDKFC.mp3","a/rightSafe-4EW2EOH7.mp3","a/rock-normal-VV6ROWMN.webp","a/rock-color-EOZ5SUYS.webp","a/snow-color-MNXSBA6G.webp","a/snow-normal-MPOJYRHC.webp","a/cover-83a0bb04d6a3.webp","engine-2b2c9ddac3e6.js","pocket-be6f17365e64.js","site.webmanifest","icon-192.png","icon-512.png","index.html"]};
const list=entries[tier].map(p=>new URL(p,self.registration.scope).href);
const home=new URL('index.html',self.registration.scope).href;
self.addEventListener('install',event=>{
  // Existing tabs retain their own engine and worker until the next clean navigation.
  event.waitUntil((async()=>{
    const cache=await caches.open(version);
    // Reuse byte-identical hashed files already downloaded by this page.
    // Always validate mutable names such as index.html on a version change.
    // A player can start from the title during installation. Leave chapter
    // posters until last and get the first cues into the HTTP cache early.
    const order=url=>/\/(breach|bypass)-/.test(url)?0:/\/ch\d+-/.test(url)?2:1;
    const queue=list.slice().sort((a,b)=>order(a)-order(b)).map(url=>new Request(url,{
      cache:/-[a-z0-9]{8,12}\.(js|mp3|webp)$/i.test(url)?'force-cache':'no-cache',
      priority:'low'
    }));
    for(let i=0;i<queue.length;i+=3)await cache.addAll(queue.slice(i,i+3));
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  let target=url.href;
  if(req.mode==='navigate' && [self.registration.scope,home].includes(url.origin+url.pathname))target=home;
  if(!list.includes(target))return;
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    const cached=await cache.match(target);
    if(!cached)return fetch(req);
    const range=req.headers.get('range');
    if(!range)return cached;
    const match=/^bytes=(\d+)-(\d*)$/.exec(range);
    if(!match)return cached;
    const data=await cached.arrayBuffer(), start=+match[1],end=match[2]?Math.min(+match[2],data.byteLength-1):data.byteLength-1;
    if(start>end)return new Response(null,{status:416});
    return new Response(data.slice(start,end+1),{status:206,headers:{
      'Content-Range':'bytes '+start+'-'+end+'/'+data.byteLength,'Content-Type':cached.headers.get('Content-Type'),
      'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'
    }});
  })());
});
