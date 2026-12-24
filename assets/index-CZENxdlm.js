(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();class Yu{ctx=null;master=null;dryBus=null;wideBus=null;wetBus=null;subBus=null;sfxFilter=null;panBuses=[];noiseBuf=null;pinkBuf=null;brownBuf=null;glassCrackleBuf=null;bladeShingBuf=null;whooshRevBuf=null;windGain=null;windFilter=null;subWindGain=null;subWindFilter=null;breezeGain=null;breezeFilter=null;wallGain=null;wallOsc=null;wallNoiseGain=null;glideGain=null;glideOsc=null;tensionGain=null;tensionFilter=null;tensionPulseOsc=null;muted=!1;bgPaused=!1;activeVoices=0;maxVoices=32;lastPlayMs=new Map;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t({latencyHint:"interactive"});const e=this.ctx.createBiquadFilter();e.type="lowshelf",e.frequency.value=76,e.gain.value=4;const n=this.ctx.createBiquadFilter();n.type="highshelf",n.frequency.value=5200,n.gain.value=2.6;const i=this.ctx.createDynamicsCompressor();i.threshold.value=-15.5,i.knee.value=12,i.ratio.value=4.2,i.attack.value=.002,i.release.value=.1;const o=this.ctx.createDynamicsCompressor();o.threshold.value=-1.4,o.knee.value=1.5,o.ratio.value=20,o.attack.value=7e-4,o.release.value=.05,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.9,this.sfxFilter=this.ctx.createBiquadFilter(),this.sfxFilter.type="lowpass",this.sfxFilter.frequency.value=19500,this.sfxFilter.Q.value=.72,this.dryBus=this.ctx.createGain(),this.dryBus.gain.value=.8,this.wideBus=this.ctx.createGain(),this.wideBus.gain.value=.85;const r=this.ctx.createBiquadFilter();r.type="highshelf",r.frequency.value=3800,r.gain.value=3.6;const a=this.ctx.createBiquadFilter();a.type="highpass",a.frequency.value=180;const l=this.ctx.createDelay(.05);l.delayTime.value=.011;const c=this.ctx.createChannelMerger(2),h=this.ctx.createGain();h.gain.value=.92;const u=this.ctx.createGain();u.gain.value=.92,this.wideBus.connect(a),a.connect(r),r.connect(h),h.connect(c,0,0),r.connect(l),l.connect(u),u.connect(c,0,1),c.connect(this.sfxFilter),this.subBus=this.ctx.createGain(),this.subBus.gain.value=1.08;const f=this.ctx.createBiquadFilter();f.type="lowshelf",f.frequency.value=82,f.gain.value=6.5;const d=this.ctx.createWaveShaper();d.curve=this.makeSaturationCurve(2.5),d.oversample="2x";const g=this.ctx.createBiquadFilter();g.type="lowpass",g.frequency.value=2400,this.subBus.connect(f),f.connect(d),d.connect(g),g.connect(this.sfxFilter),this.wetBus=this.ctx.createGain(),this.wetBus.gain.value=.3;const v=this.ctx.createConvolver();v.buffer=this.buildSkyCanyonImpulse(this.ctx,1.65,2.75);const p=this.ctx.createBiquadFilter();p.type="highpass",p.frequency.value=120;const m=this.ctx.createBiquadFilter();m.type="lowpass",m.frequency.value=4800,this.dryBus.connect(this.sfxFilter),this.wetBus.connect(v),v.connect(p),p.connect(m),m.connect(this.sfxFilter);const x=this.ctx.createGain();x.gain.value=.44,r.connect(x),x.connect(this.wetBus);const S=this.ctx.createGain();S.gain.value=.22,g.connect(S),S.connect(this.wetBus),this.sfxFilter.connect(e),e.connect(n),n.connect(i),i.connect(o),o.connect(this.master),this.master.connect(this.ctx.destination);const M=[-.75,-.38,0,.38,.75];this.panBuses=M.map(I=>{const T=this.ctx,C=T.createGain();if(typeof T.createStereoPanner=="function"){const E=T.createStereoPanner();E.pan.value=I,C.connect(E),E.connect(this.dryBus);const b=T.createGain();b.gain.value=.44,E.connect(b),b.connect(this.wetBus)}else C.connect(this.dryBus);return C}),this.bakeFoleyBuffers(this.ctx),this.initContinuousRig()}this.ctx.state==="suspended"&&this.ctx.resume()}makeSaturationCurve(t){const n=new Float32Array(2048),i=Math.tanh(t);for(let o=0;o<2048;o++){const r=o*2/2048-1;n[o]=Math.tanh(r*t)/i}return n}bakeFoleyBuffers(t){const e=t.sampleRate,n=Math.floor(e*2),i=t.createBuffer(1,n,e),o=i.getChannelData(0),r=t.createBuffer(1,n,e),a=r.getChannelData(0),l=t.createBuffer(1,n,e),c=l.getChannelData(0);let h=0,u=0,f=0,d=0,g=0,v=0,p=0,m=0;for(let U=0;U<n;U++){const O=Math.random()*2-1;o[U]=O,h=.99886*h+O*.0555179,u=.99332*u+O*.0750759,f=.969*f+O*.153852,d=.8665*d+O*.3104856,g=.55*g+O*.5329522,v=-.7616*v-O*.016898,a[U]=Math.max(-1,Math.min(1,(h+u+f+d+g+v+p+O*.5362)*.13)),p=O*.115926,m=(m+O*.032)/1.028,c[U]=Math.max(-1,Math.min(1,m*4.2))}this.noiseBuf=i,this.pinkBuf=r,this.brownBuf=l;const x=Math.floor(e*1.4),S=t.createBuffer(1,x,e),M=S.getChannelData(0);for(let U=0;U<260;U++){const O=Math.random(),G=U<95?Math.pow(O,2.6)*.11:.04+Math.pow(O,1.55)*1.15,q=Math.floor(G*e),B=U<95?4+Math.random()*14:6+Math.random()*24,K=Math.min(x-q,Math.floor(B/1e3*e));if(K<=4)continue;const ht=2200+Math.random()*7200,gt=ht*(1.38+Math.random()*.44),At=(U<95?.35:.17)*(.45+Math.random()*.55),Nt=K*.28;for(let et=0;et<K;et++){const mt=Math.exp(-et/Nt),yt=et/e,ut=et<10?(Math.random()*2-1)*.72:0;M[q+et]+=(Math.sin(6.28318*ht*yt)*.62+Math.sin(6.28318*gt*yt)*.38+ut)*mt*At}}let I=.001;for(let U=0;U<x;U++)I=Math.max(I,Math.abs(M[U]));for(let U=0;U<x;U++)M[U]*=.92/I;this.glassCrackleBuf=S;const T=Math.floor(e*.48),C=t.createBuffer(2,T,e),E=[1480,2240,3190,4370,5680,7240,9180],b=[1512,2195,3260,4290,5790,7110,9340];for(let U=0;U<2;U++){const O=C.getChannelData(U),G=U===0?E:b,q=G.map(()=>Math.random()*6.28318);for(let K=0;K<T;K++){const ht=K/e,gt=K/T,At=Math.min(1,ht/.016),Nt=Math.exp(-ht*6.8),et=At*Math.exp(-ht*14.5),mt=(Math.random()*2-1)*et*.28;let yt=0;for(let ut=0;ut<G.length;ut++){const Et=1-.14*Math.exp(-ht*28),Bt=Math.exp(-ht*(4.5+ut*1.45)),Tt=.36/(1+ut*.35)*At*Bt,Vt=1+(Math.random()*2-1)*.22*et;yt+=Math.sin(6.28318*G[ut]*Et*ht+q[ut])*Tt*Vt}O[K]=(yt+mt*(1-gt*.5))*(.45+.55*Nt)}let B=.001;for(let K=0;K<T;K++)B=Math.max(B,Math.abs(O[K]));for(let K=0;K<T;K++)O[K]*=.9/B}this.bladeShingBuf=C;const y=Math.floor(e*.2),A=t.createBuffer(1,y,e),N=A.getChannelData(0);let z=0;for(let U=0;U<y;U++){const O=U/y,G=Math.pow(O,3.1)*(O>.96?(1-O)/.04:1),q=Math.random()*2-1,B=.04+Math.pow(O,2.2)*.72;z+=(q-z)*B;const K=Math.sin(6.28318*(95+O*O*620)*(U/e))*.32;N[U]=Math.max(-1,Math.min(1,(z*1.45+K)*G))}this.whooshRevBuf=A}buildSkyCanyonImpulse(t,e,n){const i=t.sampleRate,o=Math.floor(i*e),r=t.createBuffer(2,o,i),a=[.021,.046,.081,.132];for(let l=0;l<2;l++){const c=r.getChannelData(l);let h=0;for(let u=0;u<o;u++){const f=u/o,d=Math.pow(1-f,n),g=Math.random()*2-1,v=.24+.56*(1-f);h+=(g-h)*v,c[u]=h*.42*d}a.forEach((u,f)=>{const d=Math.floor(i*(u+l*.007*(f+1)));d<o&&(c[d]+=(.48-f*.09)*(f%2===0?1:-1))})}return r}initContinuousRig(){if(!this.ctx||!this.dryBus||!this.subBus||!this.pinkBuf||!this.brownBuf)return;const t=this.ctx.createBufferSource();t.buffer=this.pinkBuf,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=340,e.Q.value=.85;const n=this.ctx.createGain();n.gain.value=0,t.connect(e),e.connect(n),n.connect(this.dryBus),t.start();const i=this.ctx.createBufferSource();i.buffer=this.brownBuf,i.loop=!0;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=140,o.Q.value=.8;const r=this.ctx.createGain();r.gain.value=0,i.connect(o),o.connect(r),r.connect(this.subBus),i.start();const a=this.ctx.createBufferSource();a.buffer=this.brownBuf,a.loop=!0;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=170,l.Q.value=.65;const c=this.ctx.createOscillator();c.type="sine",c.frequency.value=.11;const h=this.ctx.createGain();h.gain.value=55,c.connect(h),h.connect(l.frequency),c.start();const u=this.ctx.createGain();u.gain.value=0,a.connect(l),l.connect(u),u.connect(this.dryBus),this.wetBus&&u.connect(this.wetBus),a.start();const f=this.ctx.createOscillator();f.type="sawtooth",f.frequency.value=96;const d=this.ctx.createBiquadFilter();d.type="lowpass",d.frequency.value=460;const g=this.ctx.createGain();g.gain.value=0,f.connect(d),d.connect(g),g.connect(this.subBus),f.start();const v=this.ctx.createBufferSource();v.buffer=this.pinkBuf,v.loop=!0;const p=this.ctx.createBiquadFilter();p.type="bandpass",p.frequency.value=1480,p.Q.value=3.4;const m=this.ctx.createGain();m.gain.value=0,v.connect(p),p.connect(m),m.connect(this.wideBus??this.dryBus),v.start();const x=this.ctx.createOscillator();x.type="triangle",x.frequency.value=110;const S=this.ctx.createBiquadFilter();S.type="lowpass",S.frequency.value=360;const M=this.ctx.createGain();M.gain.value=0,x.connect(S),S.connect(M),M.connect(this.subBus),this.wetBus&&M.connect(this.wetBus),x.start();const I=this.ctx.createOscillator();I.type="sawtooth",I.frequency.value=36.71;const T=this.ctx.createOscillator();T.type="sawtooth",T.frequency.value=37.22;const C=this.ctx.createOscillator();C.type="triangle",C.frequency.value=55;const E=this.ctx.createBiquadFilter();E.type="lowpass",E.frequency.value=120,E.Q.value=1.7;const b=this.ctx.createOscillator();b.type="sine",b.frequency.value=1.85;const y=this.ctx.createGain();y.gain.value=40,b.connect(y),y.connect(E.frequency),b.start();const A=this.ctx.createGain();A.gain.value=0,I.connect(E),T.connect(E),C.connect(E),E.connect(A),A.connect(this.subBus),I.start(),T.start(),C.start(),this.windGain=n,this.windFilter=e,this.subWindGain=r,this.subWindFilter=o,this.breezeGain=u,this.breezeFilter=l,this.wallOsc=f,this.wallGain=g,this.wallNoiseGain=m,this.glideOsc=x,this.glideGain=M,this.tensionGain=A,this.tensionFilter=E,this.tensionPulseOsc=b}updateContinuous(t,e,n,i,o,r,a=0){if(!(!this.ctx||!this.windGain||!this.windFilter||!this.wallGain||!this.wallOsc||!this.glideGain||!this.glideOsc||!this.sfxFilter))try{const l=this.ctx.currentTime;if(!r||!this.ready()){this.windGain.gain.setTargetAtTime(0,l,.08),this.subWindGain&&this.subWindGain.gain.setTargetAtTime(0,l,.08),this.breezeGain&&this.breezeGain.gain.setTargetAtTime(0,l,.12),this.wallGain.gain.setTargetAtTime(0,l,.06),this.wallNoiseGain&&this.wallNoiseGain.gain.setTargetAtTime(0,l,.06),this.glideGain.gain.setTargetAtTime(0,l,.08),this.tensionGain&&this.tensionGain.gain.setTargetAtTime(0,l,.14),this.sfxFilter.frequency.setTargetAtTime(19500,l,.08);return}const c=Number.isFinite(t)?t:0,h=Number.isFinite(o)?o:0,u=Number.isFinite(a)?Math.max(0,Math.min(1,a)):0;if(this.sfxFilter.frequency.setTargetAtTime(i?880:19500,l,.042),this.breezeGain&&this.breezeFilter){const v=Math.max(0,Math.min(1,h/180));this.breezeGain.gain.setTargetAtTime((.03+v*.026)*(i?.5:1),l,.25),this.breezeFilter.frequency.setTargetAtTime(145+v*185,l,.25)}const f=Math.max(0,Math.min(2.2,(c-5)/24)),d=Math.max(0,Math.min(.045,h*24e-5)),g=(f>.04?Math.min(.16,f*.095):0)+(n?.065:0)+d;if(this.windGain.gain.setTargetAtTime(g*(i?.45:1),l,.07),this.windFilter.frequency.setTargetAtTime(260+f*920+(n?280:0),l,.07),this.subWindGain&&this.subWindFilter){const v=(f>.08?Math.min(.22,f*.13):0)+(n?.085:0);this.subWindGain.gain.setTargetAtTime(v*(i?.72:1),l,.08),this.subWindFilter.frequency.setTargetAtTime(95+f*145+(n?45:0),l,.08)}if(this.wallGain.gain.setTargetAtTime(e?.105:0,l,.04),this.wallOsc.frequency.setTargetAtTime(88+f*46,l,.05),this.wallNoiseGain&&this.wallNoiseGain.gain.setTargetAtTime(e?.08:0,l,.04),this.glideGain.gain.setTargetAtTime(n&&!i?.068:0,l,.1),this.glideOsc.frequency.setTargetAtTime(98+f*42,l,.1),this.tensionGain&&this.tensionFilter&&this.tensionPulseOsc){const v=u>.02?.036+u*.115:0;this.tensionGain.gain.setTargetAtTime(v*(i?1.2:1),l,.22),this.tensionFilter.frequency.setTargetAtTime(92+u*220,l,.18),this.tensionPulseOsc.frequency.setTargetAtTime(1.65+u*2.2,l,.2)}}catch{}}setMuted(t){this.muted=t,this.syncMaster()}setBackgroundPaused(t){this.bgPaused=t,this.syncMaster()}syncMaster(){!this.master||!this.ctx||this.master.gain.setTargetAtTime(this.muted||this.bgPaused?0:.9,this.ctx.currentTime,.03)}ready(){return!this.ctx||!this.dryBus||this.muted||this.bgPaused?!1:this.ctx.state==="suspended"?(this.ctx.resume(),!1):this.ctx.state==="running"}getBus(t=0){if(this.panBuses.length===0)return this.dryBus;const e=(Math.max(-.85,Math.min(.85,t))+.85)/1.7,n=Math.max(0,Math.min(this.panBuses.length-1,Math.round(e*(this.panBuses.length-1))));return this.panBuses[n]}canTrigger(t,e,n=!1){if(!this.ready()||!this.ctx||this.activeVoices>=(n?this.maxVoices+10:this.maxVoices))return!1;const i=performance.now(),o=this.lastPlayMs.get(t)??0;return i-o<e?!1:(this.lastPlayMs.set(t,i),!0)}polyGain(t){return Math.max(.001,t/Math.sqrt(1+Math.max(0,this.activeVoices-5)*.16))}track(t,e,n=!1){if(this.activeVoices>=(n?this.maxVoices+12:this.maxVoices+6)){for(const o of e)try{o.disconnect()}catch{}return!1}this.activeVoices++;let i=!1;return t.onended=()=>{if(!i){i=!0,this.activeVoices=Math.max(0,this.activeVoices-1);for(const o of e)try{o.disconnect()}catch{}}},!0}tone(t,e,n,i,o,r,a,l=!1,c){const h=this.ctx;if(!h||!Number.isFinite(n)||!Number.isFinite(i)||!Number.isFinite(o)||!Number.isFinite(r))return;const u=Math.max(h.currentTime,n),f=Math.max(.01,i);try{const d=h.createOscillator(),g=h.createGain();d.type=e,d.frequency.setValueAtTime(Math.max(20,r),u),a!==void 0&&Number.isFinite(a)&&a!==r&&d.frequency.exponentialRampToValueAtTime(Math.max(20,a),u+f),g.gain.setValueAtTime(this.polyGain(o),u),g.gain.exponentialRampToValueAtTime(8e-4,u+f);const v=[d,g];if(c!==void 0&&Number.isFinite(c)){const p=h.createBiquadFilter();p.type="lowpass",p.frequency.setValueAtTime(Math.max(60,c),u),p.frequency.exponentialRampToValueAtTime(Math.max(60,c*.25),u+f),d.connect(p),p.connect(g),v.push(p)}else d.connect(g);if(g.connect(t),!this.track(d,v,l))return;d.start(u),d.stop(u+f+.02)}catch{}}fmMetallic(t,e,n,i,o,r,a,l,c=!0){const h=this.ctx;if(!h||!Number.isFinite(e)||!Number.isFinite(n)||!Number.isFinite(o))return;const u=Math.max(h.currentTime,e),f=Math.max(.02,n);try{const d=h.createOscillator(),g=h.createOscillator(),v=h.createGain(),p=h.createGain();if(d.type="sine",g.type="sine",d.frequency.setValueAtTime(Math.max(40,o),u),l!==void 0&&Number.isFinite(l)&&l!==o&&d.frequency.exponentialRampToValueAtTime(Math.max(40,l),u+f),g.frequency.setValueAtTime(Math.max(40,o*r),u),l!==void 0&&Number.isFinite(l)&&l!==o&&g.frequency.exponentialRampToValueAtTime(Math.max(40,l*r),u+f),v.gain.setValueAtTime(Math.max(10,a),u),v.gain.exponentialRampToValueAtTime(Math.max(8,a*.045),u+Math.min(.14,f*.65)),p.gain.setValueAtTime(this.polyGain(i),u),p.gain.exponentialRampToValueAtTime(8e-4,u+f),g.connect(v),v.connect(d.frequency),d.connect(p),p.connect(t),!this.track(d,[d,g,v,p],c))return;g.start(u),d.start(u),g.stop(u+f+.02),d.stop(u+f+.02)}catch{}}subDrop(t,e,n,i,o,r=!0){this.subBus&&(this.tone(this.subBus,"sine",t,e,n,i,o,r),this.tone(this.subBus,"triangle",t,Math.min(.11,e*.36),n*.58,i*1.65,Math.max(30,o*1.25),r,740))}noise(t,e,n,i,o,r,a,l=1.2,c="white",h=!1){const u=this.ctx,f=c==="brown"?this.brownBuf:c==="pink"?this.pinkBuf:this.noiseBuf;if(!u||!f||!Number.isFinite(e)||!Number.isFinite(n)||!Number.isFinite(i))return;const d=Math.max(u.currentTime,e),g=Math.max(.01,n);try{const v=u.createBufferSource();v.buffer=f;const p=Math.random()*Math.max(.01,f.duration-g-.05),m=u.createBiquadFilter();m.type=o,m.Q.value=Number.isFinite(l)?l:1.2,m.frequency.setValueAtTime(Math.max(35,Number.isFinite(r)?r:800),d),Number.isFinite(a)&&a!==r&&m.frequency.exponentialRampToValueAtTime(Math.max(35,a),d+g);const x=u.createGain();if(x.gain.setValueAtTime(this.polyGain(i),d),x.gain.exponentialRampToValueAtTime(8e-4,d+g),v.connect(m),m.connect(x),x.connect(t),!this.track(v,[v,m,x],h))return;v.start(d,p,g+.02)}catch{}}playBladeShing(t,e,n,i=1,o=!0){const r=this.ctx,a=this.bladeShingBuf,l=this.wideBus??this.dryBus;if(!r||!a||!l)return;const c=Math.max(r.currentTime,t),h=Math.min(a.duration-.01,Math.max(.05,e));try{const u=r.createBufferSource();u.buffer=a,u.playbackRate.value=Math.max(.65,Math.min(1.65,i));const f=r.createGain();if(f.gain.setValueAtTime(this.polyGain(n),c),f.gain.exponentialRampToValueAtTime(.001,c+h),u.connect(f),f.connect(l),!this.track(u,[u,f],o))return;u.start(c,0,h+.015)}catch{}}playReverseSuction(t,e,n=1,i=!0){const o=this.ctx,r=this.whooshRevBuf,a=this.wideBus??this.dryBus;if(!o||!r||!a)return;const l=Math.max(o.currentTime,t);try{const c=o.createBufferSource();c.buffer=r,c.playbackRate.value=Math.max(.55,Math.min(2.4,n));const h=o.createGain();if(h.gain.setValueAtTime(this.polyGain(e),l),c.connect(h),h.connect(a),!this.track(c,[c,h],i))return;c.start(l)}catch{}}glassCascade(t,e,n,i,o=1,r=!0){const a=this.ctx,l=this.glassCrackleBuf;if(!a||!l||!Number.isFinite(e)||!Number.isFinite(n)||!Number.isFinite(i))return;const c=Math.max(a.currentTime,e),h=Math.min(l.duration-.02,Math.max(.06,n));try{const u=a.createBufferSource();u.buffer=l,u.playbackRate.value=Math.max(.55,Math.min(1.65,o));const f=a.createBiquadFilter();f.type="highpass",f.frequency.value=1500;const d=a.createGain();if(d.gain.setValueAtTime(this.polyGain(i),c),d.gain.exponentialRampToValueAtTime(.001,c+h),u.connect(f),f.connect(d),d.connect(t),!this.track(u,[u,f,d],r))return;u.start(c,0,h+.02)}catch{}}playBlinkLaunch(t=!1){if(!this.canTrigger("blinkgo",55,!0))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus;this.playReverseSuction(e,.56,2.05,!0),this.playBladeShing(e,.14,.44,t?1.28:1.12,!0),this.subDrop(e,.095,.48,195,58,!0),this.fmMetallic(n,e,.11,.16,t?1320:980,2.756,1650,t?2100:1480,!0)}playBlinkShatter(t,e=!1){if(!this.canTrigger("shatter",42,!0))return;const n=this.ctx.currentTime,i=this.wideBus??this.dryBus;this.playBladeShing(n,e?.34:.22,e?.56:.44,.94+Math.random()*.16,!0),this.noise(i,n,.1,.42,"bandpass",6200,480,1.5,"white",!0),this.subBus&&this.noise(this.subBus,n,.2,.46,"lowpass",420,62,.9,"brown",!0),this.subDrop(n,e?.46:.3,e?.88:.72,e?142:162,e?23:28,!0),this.glassCascade(i,n+.008,e?.62:.38,e?.54:.4,.94+Math.random()*.22,!0);const o=[293.66,349.23,392,440,523.25,587.33,698.46,880],r=o[Math.min(o.length-1,Math.max(0,t-1))];this.fmMetallic(i,n+.018,e?.48:.32,e?.26:.19,r*2,1.414,2400,void 0,!0),e&&this.fmMetallic(i,n+.024,.42,.17,r*3,2,1450,void 0,!0)}playParryDeflect(t){if(!this.canTrigger("parry",55,!0))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus,i=this.getBus(-.65),o=this.getBus(.65),r=1+Math.min(.28,t*.03);this.fmMetallic(i,e,.68,.36,920*r,2.756,4600,void 0,!0),this.fmMetallic(o,e+.003,.62,.34,1380*r,1.414,5200,void 0,!0),this.playBladeShing(e,.42,.68,1.18*r,!0),this.subDrop(e+.016,.52,.94,182,22,!0),this.noise(n,e+.016,.22,.46,"bandpass",580,6800,2.4,"white",!0),this.glassCascade(n,e+.014,.38,.34,1.42,!0)}playPrismWave(){if(!this.canTrigger("wave",75,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus,n=this.getBus(-.55),i=this.getBus(.55);this.playBladeShing(t,.36,.62,1.08,!0),this.subDrop(t,.4,.84,185,28,!0),this.tone(n,"sawtooth",t,.36,.26,220,62,!0,2400),this.tone(i,"sawtooth",t,.36,.26,224.5,63.5,!0,2600),this.fmMetallic(e,t+.006,.44,.24,1180,1.414,3400,640,!0),this.noise(e,t,.26,.48,"bandpass",5400,520,1.6,"white",!0)}playOverdriveIgnite(){if(!this.canTrigger("overdrive",260,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.playReverseSuction(t,.65,1.65,!0),this.playBladeShing(t+.08,.46,.66,1.25,!0);const n=t+.11;this.subDrop(n,.88,.96,125,22,!0),this.subBus&&(this.tone(this.subBus,"sawtooth",n,.85,.4,73.42,73.1,!0,920),this.tone(this.subBus,"sawtooth",n,.85,.36,74.1,73.7,!0,960));for(const[i,o]of[293.66,440,659.25,880].entries())this.fmMetallic(e,n+i*.015,.78,.17,o,2,1650,void 0,!0)}playArmorBreak(){if(!this.canTrigger("armor",55,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.subDrop(t,.34,.82,148,28,!0),this.fmMetallic(e,t,.36,.3,340,2.756,3800,190,!0),this.noise(e,t,.11,.54,"bandpass",2600,720,1.4,"white",!0),this.glassCascade(e,t+.01,.58,.52,.84,!0),this.playBladeShing(t,.24,.42,.86,!0)}playStyleRankUp(t){if(!this.canTrigger("stylerank",320,!0))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus;t==="SS"?(this.subDrop(e,.42,.66,110,36.71,!0),this.playBladeShing(e,.34,.46,1.38,!0),this.fmMetallic(n,e,.52,.2,587.33,2,2200,void 0,!0),this.fmMetallic(n,e+.055,.62,.22,880,1.5,2600,void 0,!0)):t==="S"?(this.fmMetallic(n,e,.36,.18,440,2,1800,void 0,!0),this.fmMetallic(n,e+.05,.44,.19,659.25,1.5,2100,void 0,!0)):this.fmMetallic(n,e,.28,.14,440,2,1400,void 0,!1)}playHeavyBlast(t=0){if(!this.canTrigger("blast",70,!0))return;const e=this.ctx.currentTime,n=this.getBus(t),i=this.wideBus??n;this.noise(n,e,.08,.58,"highpass",1900,620,.9,"white",!0),this.fmMetallic(i,e,.32,.24,210,2.756,3200,75,!0),this.subDrop(e,.78,.98,124,20,!0),this.subBus&&this.noise(this.subBus,e,.88,.7,"lowpass",480,52,.85,"brown",!0),this.noise(i,e+.015,.7,.44,"bandpass",960,155,1.1,"pink",!0),this.glassCascade(i,e+.035,.98,.46,.82,!0)}playGlassWallSmash(t){if(!this.canTrigger("glasswall",55,!0))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus;this.subDrop(e,.36,.82,130,25,!0),this.subBus&&this.noise(this.subBus,e,.22,.46,"lowpass",380,62,1,"brown",!0),this.playBladeShing(e,.22,.4,1.06,!0),this.noise(n,e,.08,.52,"bandpass",2500,950,1.5,"white",!0),this.glassCascade(n,e,.98,.68,.98+Math.random()*.1,!0),this.glassCascade(n,e+.025,.78,.44,.74+Math.random()*.1,!0)}playAirSlash(){if(!this.canTrigger("slash",88))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.playBladeShing(t,.14,.36,1.02+Math.random()*.14,!1),this.noise(e,t,.14,.42,"bandpass",3400,340,1.5,"pink"),this.subDrop(t,.11,.36,122,42,!1)}playPlayerDamage(t){if(!this.canTrigger("dmg",120,!0))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus;this.subDrop(e,.46,.94,134,21,!0),this.subBus&&(this.tone(this.subBus,"sawtooth",e,.3,.46,98,32,!0,480),this.noise(this.subBus,e,.36,.56,"lowpass",420,56,.9,"brown",!0)),this.glassCascade(n,e,.52,.52,.85,!0),this.fmMetallic(n,e,.24,.22,280,2.756,2600,110,!0),t&&(this.fmMetallic(n,e+.09,.16,.18,440,1.414,900,415.3,!0),this.fmMetallic(n,e+.28,.22,.2,415.3,1.414,900,369.99,!0))}playWaveEscalation(){if(!this.canTrigger("waveesc",240,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.playReverseSuction(t,.52,1.55,!0);const n=t+.09;this.subDrop(n,.9,.94,96,24,!0),this.subBus&&(this.tone(this.subBus,"sawtooth",n,.98,.46,36.71,35.8,!0,880),this.tone(this.subBus,"sawtooth",n,.98,.44,37.3,36.4,!0,920),this.tone(this.subBus,"sawtooth",n+.02,.92,.34,55,54,!0,1080),this.noise(this.subBus,n,.68,.46,"lowpass",400,68,.9,"brown",!0)),this.fmMetallic(e,n,.72,.2,293.66,2,2100,void 0,!0)}playShieldShatter(){if(!this.canTrigger("shshatter",240,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.playReverseSuction(t,.64,1.9,!0);const n=t+.095;this.subDrop(n,.84,.98,154,20,!0),this.subBus&&(this.noise(this.subBus,n,.85,.66,"lowpass",500,54,.9,"brown",!0),this.tone(this.subBus,"sawtooth",n,.76,.38,73.42,36.71,!0,820)),this.glassCascade(e,n,1.2,.72,.88,!0),this.glassCascade(e,n+.045,.98,.48,.68,!0),this.fmMetallic(e,n,.85,.28,440,1.414,3200,293.66,!0)}playEnemyLockWarn(t=!1,e=0){if(!this.canTrigger(t?"snipelock":"elock",t?420:580))return;const n=this.ctx.currentTime,i=this.getBus(e);t?(this.fmMetallic(i,n,.22,.17,1080,1.5,1900,1980,!1),this.noise(i,n,.04,.14,"bandpass",4200,2400,3,"white")):(this.fmMetallic(i,n,.048,.11,860,2,900,1040,!1),this.fmMetallic(i,n+.064,.055,.12,1040,2,1100,1240,!1))}playBoostRing(){if(!this.canTrigger("boost",90,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.subDrop(t,.4,.76,68,178,!0),this.subBus&&this.noise(this.subBus,t,.36,.54,"lowpass",220,720,1.1,"brown",!0),this.noise(e,t,.36,.38,"bandpass",420,3800,1.3,"pink",!0),this.fmMetallic(e,t,.38,.2,293.66,2,1450,587.33,!0),this.tone(e,"sawtooth",t,.36,.14,146.83,293.66,!0,1400)}playJump(t){if(!this.canTrigger("jump",65))return;const e=this.ctx.currentTime,n=this.getBus(0),i=this.wideBus??n;t==="ground"?(this.subDrop(e,.11,.44,94,38,!1),this.noise(n,e,.06,.18,"lowpass",920,260,1.1,"brown")):t==="wall"?(this.subDrop(e,.14,.54,122,36,!1),this.noise(i,e,.085,.26,"bandpass",2100,480,1.8,"pink"),this.fmMetallic(i,e,.13,.11,520,2.756,1200,void 0,!1)):(this.subDrop(e,.15,.5,132,42,!1),this.noise(i,e,.12,.26,"bandpass",2800,560,1.5,"pink"),this.fmMetallic(i,e,.11,.08,640,1.5,900,960,!1))}playLand(t){if(!this.canTrigger("land",85))return;const e=this.ctx.currentTime,n=this.getBus(0),i=Math.min(.78,.24+t*.022);this.subDrop(e,.16,i,98,25,!1),this.noise(n,e,.085,i*.54,"lowpass",780,160,1,"brown"),t>13&&this.playBladeShing(e+.012,.08,.16,.85,!1)}playLockTick(){if(!this.canTrigger("lock",82))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.noise(e,t,.018,.18,"bandpass",3800,2200,3.2,"white"),this.fmMetallic(e,t,.042,.11,1480,2,1100,2120,!1)}playChronoToggle(t){if(!this.canTrigger("chrono",95,!0))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus;t?(this.subDrop(e,.42,.84,155,22,!0),this.subBus&&this.tone(this.subBus,"sawtooth",e,.36,.3,128,30,!0,580),this.fmMetallic(n,e,.38,.22,2200,1.414,2800,180,!0),this.noise(n,e,.26,.28,"lowpass",3200,150,1.5,"pink",!0)):(this.playReverseSuction(e,.42,2.2,!0),this.subDrop(e+.04,.18,.56,42,152,!0),this.fmMetallic(n,e+.03,.14,.18,420,2,1400,1680,!0))}playGoalClear(t){if(!this.canTrigger("goal",250,!0))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus;this.subDrop(e,.72,.84,110,36.71,!0),(t?[293.66,440,587.33,659.25,880]:[293.66,440,587.33,880]).forEach((o,r)=>{this.fmMetallic(n,e+r*.068,.62,.16,o,2,1500,void 0,!0)})}playRespawn(){if(!this.canTrigger("respawn",110,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.subDrop(t,.26,.66,158,34,!0),this.noise(e,t,.18,.34,"bandpass",1800,260,1.4,"pink",!0)}playSentinelFire(t=0,e="plasma"){if(!this.canTrigger(e==="sniper"?"sniperfire":"sfire",e==="sniper"?85:95))return;const n=this.ctx.currentTime,i=this.getBus(t);e==="sniper"?(this.subDrop(n,.28,.76,178,28,!1),this.noise(i,n,.12,.5,"bandpass",4800,680,1.3,"white"),this.fmMetallic(i,n,.26,.26,1340,2.756,4200,220,!1)):e==="boss"?(this.subDrop(n,.48,.88,150,23,!0),this.subBus&&this.tone(this.subBus,"sawtooth",n,.38,.4,112,36,!0,820),this.fmMetallic(i,n,.36,.24,520,1.414,2800,140,!0),this.noise(i,n,.24,.4,"bandpass",2400,340,1.3,"pink",!0)):(this.subDrop(n,.16,.48,178,42,!1),this.fmMetallic(i,n,.14,.16,540,1.414,1600,140,!1),this.noise(i,n,.065,.24,"bandpass",2600,560,1.8,"white"))}playOrbPickup(t){if(!this.canTrigger("orb",55))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus,i=[440,523.25,587.33,659.25,783.99,880,1046.5,1174.66],o=i[t%i.length];this.subDrop(e,.075,.22,110,54,!1),this.fmMetallic(n,e,.22,.13,o,2,1150,void 0,!1)}playBeaconAwaken(t=!1){if(!this.canTrigger("beacon",280,!0))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus;this.playReverseSuction(e,.58,1.4,!0);const i=e+.11;this.subDrop(i,t?1.35:.94,t?.98:.88,115,t?22:30,!0),this.subBus&&(this.tone(this.subBus,"sawtooth",i,t?1.45:.96,.38,73.42,73.1,!0,760),this.tone(this.subBus,"sawtooth",i+.02,t?1.35:.9,.32,110,109.6,!0,900),this.noise(this.subBus,i,.72,.44,"lowpass",380,58,.9,"brown",!0)),(t?[293.66,440,587.33,659.25,880,1174.66]:[293.66,440,587.33,880]).forEach((r,a)=>{this.fmMetallic(n,i+a*.068,t?1.25:.88,.17,r,2,1750,void 0,!0)}),this.playBladeShing(i,.44,.46,t?1.15:.96,!0)}playCloudRescue(){if(!this.canTrigger("rescue",200,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.subDrop(t,.48,.76,56,172,!0),this.subBus&&this.noise(this.subBus,t,.54,.58,"lowpass",240,640,.9,"brown",!0),this.noise(e,t,.5,.38,"bandpass",260,2e3,1.1,"pink",!0)}playFallWarning(t){const e=Math.round(520-Math.max(0,Math.min(1,t))*280);if(!this.canTrigger("fallwarn",e))return;const n=this.ctx.currentTime,i=this.wideBus??this.dryBus,o=540+Math.max(0,Math.min(1,t))*340;this.fmMetallic(i,n,.09,.13+t*.08,o,1.414,1200,o*.78,!1),this.subDrop(n,.14,.28+t*.24,96,36,!1)}playAbyssFallImpact(t){if(!this.canTrigger("fallimpact",220,!0))return;const e=this.ctx.currentTime,n=this.wideBus??this.dryBus;this.subDrop(e,t?1.15:.78,.98,138,18,!0),this.subBus&&(this.noise(this.subBus,e,t?1.1:.76,.72,"lowpass",480,44,.9,"brown",!0),this.tone(this.subBus,"sawtooth",e,t?.95:.58,.44,88,22,!0,540)),this.glassCascade(n,e,t?1.05:.68,.62,.76,!0),this.fmMetallic(n,e,t?.85:.52,.28,720,2.756,3600,68,!0),this.noise(n,e,.32,.46,"bandpass",2400,220,1.3,"pink",!0)}playRegionDiscover(){if(!this.canTrigger("region",900))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.subDrop(t,.7,.48,73.42,55,!1),this.fmMetallic(e,t,.78,.12,293.66,2,820,void 0,!1),this.fmMetallic(e,t+.12,.84,.11,440,2,920,void 0,!1)}playMeteorSlamImpact(){if(!this.canTrigger("meteorslam",160,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.subDrop(t,.78,.98,175,20,!0),this.subBus&&(this.tone(this.subBus,"sawtooth",t,.42,.48,128,28,!0,920),this.noise(this.subBus,t,.56,.68,"lowpass",520,48,.9,"brown",!0)),this.fmMetallic(e,t,.46,.28,520,1.414,3400,110,!0),this.glassCascade(e,t+.015,.42,.36,1.15,!0),this.noise(e,t,.28,.46,"bandpass",2400,260,1.2,"pink",!0)}playPhaseWarp(t=0){if(!this.canTrigger("phasewarp",120))return;const e=this.ctx.currentTime,n=this.getBus(t);this.fmMetallic(n,e,.22,.16,1480,2.756,2800,320,!1),this.noise(n,e,.16,.22,"bandpass",3600,900,2.2,"white")}playContractComplete(){if(!this.canTrigger("contract",260,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.subDrop(t,.36,.52,110,55,!0),[587.33,739.99,880,1174.66].forEach((n,i)=>{this.fmMetallic(e,t+i*.052,.46,.15,n,2,1450,void 0,!0)})}playUiClick(){if(!this.canTrigger("ui",30,!0))return;const t=this.ctx.currentTime,e=this.wideBus??this.dryBus;this.noise(e,t,.016,.2,"bandpass",3200,1400,2.6,"white",!0),this.fmMetallic(e,t,.04,.11,680,2,950,380,!0)}}const An=19;function zt(s,t,e,n,i,o=8,r=0){const a=i.length;return i.map((l,c)=>{const h=c/Math.max(1,a)*Math.PI*2+r,u=n*(l==="sniper"?1.28:l==="phantom"?1.14:l==="prism"?.86:l==="titan"?.68:l==="bomber"?.78:1),f=l==="sniper"?o+9+c%2*4:l==="prism"?o+11:l==="titan"?o+7:l==="phantom"?o+4+c%2*3:l==="bomber"?o-2:o+(c%3-1)*3.5;return{x:Math.round((s+Math.cos(h)*u)*10)/10,y:Math.round((t+f)*10)/10,z:Math.round((e+Math.sin(h)*u)*10)/10,kind:l,orbitR:l==="titan"?5.5:l==="prism"?4.5:l==="phantom"?10.5:l==="sniper"?6.5:l==="bomber"?7.5:l==="aegis"?7:8.5}})}const Xu=[{x:-4.5,y:8.5,z:-86,kind:"hunter",orbitR:5.5},{x:5,y:12,z:-132,kind:"hunter",orbitR:6.5},{x:105,y:10,z:0,kind:"hunter",orbitR:6},{x:-105,y:10,z:0,kind:"hunter",orbitR:6},{x:0,y:11,z:108,kind:"hunter",orbitR:6},{x:-16,y:146,z:-740,kind:"sniper",orbitR:8},{x:18,y:178,z:-845,kind:"aegis",orbitR:8.5},{x:755,y:142,z:-42,kind:"hunter",orbitR:8},{x:855,y:172,z:-14,kind:"sniper",orbitR:8},{x:-755,y:144,z:10,kind:"bomber",orbitR:7.5},{x:-855,y:172,z:-8,kind:"sniper",orbitR:8},{x:14,y:146,z:755,kind:"hunter",orbitR:8},{x:-14,y:176,z:830,kind:"aegis",orbitR:8.5},{x:350,y:70,z:-345,kind:"hunter",orbitR:8},{x:565,y:132,z:-556,kind:"sniper",orbitR:7.5},{x:-375,y:88,z:-375,kind:"hunter",orbitR:8},{x:-572,y:152,z:-556,kind:"bomber",orbitR:8},{x:365,y:74,z:365,kind:"hunter",orbitR:8},{x:568,y:142,z:556,kind:"aegis",orbitR:8.5},{x:-365,y:30,z:365,kind:"bomber",orbitR:8},{x:-596,y:144,z:578,kind:"sniper",orbitR:8},{x:-20,y:204,z:-1140,kind:"aegis",orbitR:8.5},{x:20,y:212,z:-1245,kind:"sniper",orbitR:7.5},{x:1140,y:206,z:-18,kind:"bomber",orbitR:8},{x:1260,y:214,z:18,kind:"aegis",orbitR:8.5},{x:-1140,y:208,z:18,kind:"sniper",orbitR:7.5},{x:-1260,y:216,z:-18,kind:"bomber",orbitR:8},{x:18,y:204,z:1140,kind:"aegis",orbitR:8.5},{x:-18,y:212,z:1245,kind:"sniper",orbitR:7.5},{x:1040,y:218,z:-1040,kind:"aegis",orbitR:9},{x:-1040,y:220,z:-1040,kind:"sniper",orbitR:8.5},{x:1040,y:218,z:1040,kind:"bomber",orbitR:8.5},{x:-1040,y:220,z:1040,kind:"aegis",orbitR:9},{x:0,y:132,z:-96,kind:"hunter",orbitR:8}],qo=[{id:"fort_observatory",actNum:1,stageNum:1,region:"observatory",name:"SOLAR OBSERVATORY",jpName:"STAGE 1・大観測所 封鎖突破",beaconId:null,corePos:[0,5.5,-41.5],approachPos:[0,3.2,30],approachYaw:0,shieldRadius:0,engageRadius:88,cadenceMult:1.08,eliteHpBonus:0,mutator:"standard",waves:[[{x:-13,y:6.8,z:-10,kind:"hunter",orbitR:5.5},{x:13,y:7,z:-11,kind:"hunter",orbitR:5.5},{x:0,y:9.2,z:-22,kind:"bomber",orbitR:4.5},{x:0,y:13,z:-30,kind:"hunter",orbitR:6}],[{x:-16,y:9,z:-20,kind:"aegis",orbitR:6},{x:16,y:9,z:-20,kind:"hunter",orbitR:6.5},{x:0,y:14.5,z:-32,kind:"sniper",orbitR:5.5},{x:-8,y:8.5,z:-14,kind:"bomber",orbitR:5},{x:8,y:10,z:-28,kind:"hunter",orbitR:6}]]},{id:"fort_north",actNum:1,stageNum:2,region:"metropolis",name:"GLASS METROPOLIS",jpName:"STAGE 2・北の前哨要塞（グラスメトロポリス）",beaconId:1,corePos:[0,48.5,-322],approachPos:[0,8,-148],approachYaw:0,shieldRadius:15.5,engageRadius:118,cadenceMult:1.02,eliteHpBonus:0,mutator:"hyper_speed",waves:[zt(0,42,-310,22,["hunter","hunter","sniper","bomber"],4,.2),zt(0,45,-318,25,["aegis","hunter","bomber","sniper","hunter"],5,.7),zt(0,47,-322,26,["aegis","aegis","sniper","bomber","hunter","sniper"],6,1.1)]},{id:"fort_east",actNum:1,stageNum:3,region:"archipelago",name:"SOLAR ARCHIPELAGO",jpName:"STAGE 3・東の天空群島（ソーラー群島）",beaconId:4,corePos:[288,25.5,-12],approachPos:[148,8,0],approachYaw:-Math.PI*.5,shieldRadius:15.5,engageRadius:118,cadenceMult:1,eliteHpBonus:0,mutator:"thermal_updraft",waves:[zt(284,24,-12,24,["hunter","hunter","bomber","sniper","hunter"],6,.1),zt(288,26,-12,26,["aegis","aegis","bomber","sniper","hunter","bomber"],7,.6),zt(288,27,-12,28,["aegis","sniper","bomber","aegis","sniper","hunter"],8,1.2)]},{id:"fort_west",actNum:1,stageNum:4,region:"citadel",name:"OBSIDIAN CITADEL",jpName:"STAGE 4・西の黒曜要塞（オブシディアン要塞）",beaconId:7,corePos:[-292,25.5,-12],approachPos:[-148,8,0],approachYaw:Math.PI*.5,shieldRadius:15.5,engageRadius:118,cadenceMult:.96,eliteHpBonus:0,mutator:"chrono_storm",waves:[zt(-288,25,-12,24,["sniper","hunter","bomber","hunter","sniper"],6,.3),zt(-292,26,-12,26,["aegis","bomber","aegis","sniper","hunter","bomber"],7,.9),zt(-292,28,-12,28,["aegis","aegis","sniper","bomber","bomber","sniper","hunter"],8,1.5)]},{id:"fort_south",actNum:1,stageNum:5,region:"cathedral",name:"GLACIAL CATHEDRAL",jpName:"STAGE 5・南の氷晶大聖堂（ACT I 決戦）",beaconId:10,corePos:[0,27.5,342],approachPos:[0,8,148],approachYaw:Math.PI,shieldRadius:15.5,engageRadius:124,cadenceMult:.94,eliteHpBonus:0,mutator:"low_gravity",waves:[zt(0,26,330,25,["hunter","aegis","sniper","bomber","hunter","sniper"],6,.2),zt(0,28,340,27,["aegis","aegis","bomber","sniper","hunter","bomber","sniper"],7,.8),zt(0,29,342,29,["titan","aegis","sniper","bomber","aegis","sniper","bomber"],8,1.4)]},{id:"fort_ne_arch",actNum:2,stageNum:6,region:"viaduct",name:"AETHER VIADUCT",jpName:"STAGE 6・北東エーテル大水道要塞",beaconId:18,corePos:[450,81.5,-440],approachPos:[256,56,-256],approachYaw:-Math.PI*.25,shieldRadius:16.5,engageRadius:126,cadenceMult:.9,eliteHpBonus:0,mutator:"hyper_speed",waves:[zt(450,80,-440,26,["phantom","hunter","aegis","sniper","bomber","phantom"],7,.1),zt(450,82,-440,28,["phantom","aegis","bomber","sniper","phantom","bomber","sniper"],8,.7),zt(450,84,-440,30,["phantom","aegis","aegis","sniper","bomber","phantom","sniper","bomber"],9,1.3)]},{id:"fort_nw_overlook",actNum:2,stageNum:7,region:"canyon",name:"PRISM CANYON",jpName:"STAGE 7・北西プリズム摩天楼要塞",beaconId:20,corePos:[-455,104.5,-450],approachPos:[-265,64,-265],approachYaw:Math.PI*.25,shieldRadius:16.5,engageRadius:126,cadenceMult:.88,eliteHpBonus:0,mutator:"thermal_updraft",waves:[zt(-455,103,-450,26,["prism","sniper","aegis","hunter","bomber","sniper"],7,.4),zt(-455,105,-450,28,["prism","aegis","phantom","sniper","bomber","sniper","hunter","bomber"],8,1),zt(-455,106,-450,30,["prism","prism","aegis","phantom","sniper","bomber","sniper","bomber"],9,1.6)]},{id:"fort_se_solaris",actNum:2,stageNum:8,region:"sanctum",name:"HELIOS SANCTUM",jpName:"STAGE 8・南東ヘリオス黄金神殿要塞",beaconId:22,corePos:[455,88.5,445],approachPos:[265,58,265],approachYaw:-Math.PI*.75,shieldRadius:16.5,engageRadius:126,cadenceMult:.86,eliteHpBonus:0,mutator:"chrono_storm",waves:[zt(455,87,445,26,["aegis","phantom","bomber","sniper","prism","bomber","sniper"],7,.2),zt(455,89,445,28,["aegis","phantom","bomber","sniper","prism","phantom","bomber","sniper"],8,.8),zt(455,90,445,31,["aegis","aegis","phantom","sniper","bomber","prism","sniper","bomber","phantom"],9,1.5)]},{id:"fort_sw_reef",actNum:2,stageNum:9,region:"abyss",name:"AZURE ABYSS",jpName:"STAGE 9・南西アズール断崖要塞",beaconId:24,corePos:[-455,29.5,440],approachPos:[-278,20,278],approachYaw:Math.PI*.75,shieldRadius:16.5,engageRadius:128,cadenceMult:.85,eliteHpBonus:0,mutator:"low_gravity",waves:[zt(-455,28,440,26,["bomber","phantom","sniper","aegis","bomber","sniper","phantom"],8,.3),zt(-455,30,440,28,["prism","aegis","bomber","sniper","phantom","aegis","sniper","bomber"],9,1),zt(-455,31,440,31,["prism","aegis","phantom","bomber","sniper","bomber","sniper","phantom","bomber"],10,1.7)]},{id:"fort_metropolis_apex",actNum:2,stageNum:10,region:"metropolis",name:"METROPOLIS APEX",jpName:"STAGE 10・メトロポリス頂上中枢（ACT II 決戦）",beaconId:3,corePos:[0,135.5,-585],approachPos:[0,72,-430],approachYaw:0,shieldRadius:17.5,engageRadius:132,cadenceMult:.83,eliteHpBonus:1,mutator:"eclipse_siege",waves:[zt(0,134,-585,26,["aegis","phantom","sniper","bomber","prism","sniper"],8,.2),zt(0,136,-585,28,["aegis","phantom","bomber","sniper","prism","bomber","phantom"],9,.8),zt(0,138,-585,30,["aegis","aegis","phantom","sniper","bomber","prism","sniper","bomber"],10,1.4),zt(0,140,-585,32,["titan","prism","phantom","aegis","sniper","bomber","bomber","phantom","sniper"],11,2)]},{id:"fort_skyport",actNum:3,stageNum:11,region:"metropolis",name:"SKYPORT TERMINAL",jpName:"STAGE 11・最北端スカイポート巨大要塞",beaconId:14,corePos:[0,185.5,-885],approachPos:[0,149,-685],approachYaw:0,shieldRadius:18,engageRadius:136,cadenceMult:.8,eliteHpBonus:1,mutator:"hyper_speed",waves:[zt(0,184,-885,28,["aegis","phantom","bomber","sniper","prism","sniper"],8,.1),zt(0,186,-885,30,["aegis","phantom","bomber","sniper","bomber","prism","sniper","aegis"],9,.7),zt(0,188,-885,32,["titan","aegis","sniper","bomber","phantom","sniper","bomber","prism"],10,1.3),zt(0,190,-885,34,["titan","prism","aegis","phantom","bomber","sniper","bomber","phantom","sniper"],11,2)]},{id:"fort_eclipse",actNum:3,stageNum:12,region:"archipelago",name:"ECLIPSE LIGHTHOUSE",jpName:"STAGE 12・最東端 日蝕太陽灯台要塞",beaconId:15,corePos:[945,191.5,14],approachPos:[740,142,-40],approachYaw:-Math.PI*.42,shieldRadius:18,engageRadius:136,cadenceMult:.79,eliteHpBonus:1,mutator:"thermal_updraft",waves:[zt(945,190,14,28,["prism","sniper","bomber","phantom","aegis","bomber"],8,.2),zt(945,192,14,30,["prism","aegis","sniper","bomber","phantom","aegis","sniper","bomber"],9,.9),zt(945,194,14,32,["titan","prism","sniper","bomber","aegis","phantom","bomber","sniper"],10,1.5),zt(945,196,14,34,["titan","prism","prism","phantom","sniper","bomber","bomber","aegis","sniper"],11,2.2)]},{id:"fort_dreadnought",actNum:3,stageNum:13,region:"citadel",name:"DREADNOUGHT PROW",jpName:"STAGE 13・最西端 黒曜超弩級戦艦要塞",beaconId:16,corePos:[-945,193.5,-16],approachPos:[-748,144,12],approachYaw:Math.PI*.46,shieldRadius:18,engageRadius:136,cadenceMult:.78,eliteHpBonus:1,mutator:"eclipse_siege",waves:[zt(-945,192,-16,28,["aegis","bomber","sniper","phantom","prism","bomber","sniper"],8,.3),zt(-945,194,-16,30,["titan","aegis","bomber","sniper","phantom","bomber","sniper","prism"],9,1),zt(-945,196,-16,32,["titan","aegis","sniper","bomber","prism","phantom","bomber","sniper","bomber"],10,1.6),zt(-945,198,-16,34,["titan","titan","prism","sniper","phantom","bomber","bomber","aegis","sniper"],11,2.3)]},{id:"fort_alabaster",actNum:3,stageNum:14,region:"cathedral",name:"ALABASTER SPIRE",jpName:"STAGE 14・最南端 白亜大聖堂尖塔要塞",beaconId:17,corePos:[0,191.5,895],approachPos:[0,148,705],approachYaw:Math.PI,shieldRadius:18,engageRadius:136,cadenceMult:.77,eliteHpBonus:1,mutator:"low_gravity",waves:[zt(0,190,895,28,["phantom","sniper","aegis","bomber","prism","sniper","phantom"],8,.1),zt(0,192,895,30,["aegis","phantom","sniper","bomber","prism","sniper","phantom","bomber"],9,.8),zt(0,194,895,32,["titan","aegis","sniper","bomber","prism","phantom","bomber","sniper","aegis"],10,1.4),zt(0,196,895,35,["titan","prism","prism","phantom","sniper","bomber","bomber","aegis","sniper","phantom"],11,2.1)]},{id:"fort_zephyr",actNum:3,stageNum:15,region:"viaduct",name:"ZEPHYR VIADUCT",jpName:"STAGE 15・北東極点 ゼファー大高架（ACT III 決戦）",beaconId:19,corePos:[675,155.5,-655],approachPos:[514,114,-504],approachYaw:-Math.PI*.25,shieldRadius:18.5,engageRadius:138,cadenceMult:.76,eliteHpBonus:1,mutator:"chrono_storm",waves:[zt(675,154,-655,28,["aegis","phantom","bomber","prism","sniper","phantom","bomber"],8,.2),zt(675,156,-655,31,["titan","aegis","sniper","bomber","prism","phantom","bomber","sniper"],9,.9),zt(675,158,-655,33,["titan","prism","aegis","sniper","bomber","phantom","bomber","aegis","sniper"],10,1.5),zt(675,160,-655,35,["titan","titan","prism","prism","phantom","sniper","bomber","bomber","phantom"],12,2.2)]},{id:"fort_hyperion",actNum:4,stageNum:16,region:"hyperion",name:"HYPERION SKY-RING",jpName:"STAGE 16・極北外縁 ハイペリオン軌道要塞",beaconId:26,corePos:[0,212.5,-1380],approachPos:[0,198,-1085],approachYaw:0,shieldRadius:19.5,engageRadius:146,cadenceMult:.74,eliteHpBonus:1,mutator:"low_gravity",waves:[zt(0,211,-1380,30,["phantom","sniper","bomber","prism","aegis","bomber","phantom","sniper"],9,.1),zt(0,213,-1380,32,["titan","aegis","sniper","bomber","prism","phantom","bomber","sniper","phantom"],10,.8),zt(0,215,-1380,34,["titan","prism","aegis","sniper","bomber","phantom","bomber","aegis","sniper","prism"],11,1.5),zt(0,217,-1380,36,["titan","titan","prism","phantom","sniper","bomber","bomber","aegis","phantom","sniper"],12,2.2)]},{id:"fort_titanforge",actNum:4,stageNum:17,region:"titanforge",name:"SOLAR TITAN FORGE",jpName:"STAGE 17・極東外縁 ソーラータイタン炉要塞",beaconId:29,corePos:[1420,215.5,0],approachPos:[1105,200,0],approachYaw:-Math.PI*.5,shieldRadius:19.5,engageRadius:146,cadenceMult:.73,eliteHpBonus:1,mutator:"thermal_updraft",waves:[zt(1420,214,0,30,["titan","aegis","sniper","bomber","prism","phantom","bomber","sniper"],9,.2),zt(1420,216,0,32,["titan","prism","sniper","bomber","aegis","phantom","bomber","sniper","bomber"],10,.9),zt(1420,218,0,34,["titan","titan","prism","sniper","bomber","phantom","bomber","aegis","sniper"],11,1.6),zt(1420,220,0,36,["titan","titan","prism","prism","sniper","bomber","bomber","phantom","sniper","aegis"],12,2.3)]},{id:"fort_valkyrie",actNum:4,stageNum:18,region:"valkyrie",name:"VALKYRIE BASTION",jpName:"STAGE 18・極西外縁 ヴァルキリー黒曜城塞",beaconId:32,corePos:[-1420,217.5,0],approachPos:[-1105,202,0],approachYaw:Math.PI*.5,shieldRadius:19.5,engageRadius:146,cadenceMult:.72,eliteHpBonus:1,mutator:"hyper_speed",waves:[zt(-1420,216,0,30,["phantom","phantom","sniper","bomber","prism","aegis","bomber","sniper"],9,.3),zt(-1420,218,0,32,["titan","phantom","sniper","bomber","prism","phantom","bomber","sniper","aegis"],10,1),zt(-1420,220,0,34,["titan","prism","phantom","phantom","bomber","sniper","bomber","aegis","sniper","prism"],11,1.7),zt(-1420,222,0,36,["titan","titan","prism","phantom","phantom","sniper","bomber","bomber","aegis","sniper"],12,2.4)]},{id:"fort_astral",actNum:4,stageNum:19,region:"astral",name:"ASTRAL SANCTUARY",jpName:"STAGE 19・極南外縁 アストラル大聖域（最終前哨5連戦）",beaconId:35,corePos:[0,213.5,1380],approachPos:[0,198,1085],approachYaw:Math.PI,shieldRadius:20.5,engageRadius:152,cadenceMult:.7,eliteHpBonus:1,mutator:"eclipse_siege",waves:[zt(0,212,1380,30,["aegis","phantom","bomber","prism","sniper","bomber","phantom","aegis"],9,.1),zt(0,214,1380,32,["titan","prism","sniper","bomber","phantom","sniper","bomber","aegis","bomber"],10,.7),zt(0,216,1380,34,["titan","prism","aegis","phantom","bomber","sniper","bomber","prism","sniper","phantom"],11,1.4),zt(0,218,1380,36,["titan","titan","prism","phantom","sniper","bomber","bomber","aegis","sniper","phantom"],12,2),zt(0,220,1380,38,["titan","titan","prism","prism","phantom","phantom","sniper","bomber","bomber","aegis","sniper"],13,2.6)]}],Jr=[{id:"trial_north",name:"SKYLINE DASH",region:"metropolis",accent:"#38bdf8",goldSec:17.5,silverSec:25,timeLimitSec:44,gates:[[0,5.2,-52],[0,6.2,-108],[0,18.5,-180],[8,25,-238],[0,34,-284],[0,48,-320]]},{id:"trial_east",name:"SOLAR SLALOM",region:"archipelago",accent:"#f59e0b",goldSec:19,silverSec:27,timeLimitSec:46,gates:[[54,5.2,0],[112,6.2,0],[190,18.5,-4],[266,25,-12],[350,38,-40],[410,56,-68]]},{id:"trial_west",name:"OBSIDIAN BLITZ",region:"citadel",accent:"#ff2442",goldSec:19.5,silverSec:27.5,timeLimitSec:46,gates:[[-54,5.2,0],[-112,6.2,0],[-190,18.5,-4],[-268,25,-12],[-356,38,-32],[-430,58,-18]]},{id:"trial_south",name:"GLACIAL RUSH",region:"cathedral",accent:"#22d3ee",goldSec:18,silverSec:26,timeLimitSec:44,gates:[[0,5.2,54],[0,6.2,112],[0,18.5,190],[0,26,262],[0,26,304],[0,28,340]]},{id:"trial_ne",name:"AETHER CIRCUIT",region:"viaduct",accent:"#38bdf8",goldSec:23,silverSec:32,timeLimitSec:54,gates:[[54,14,-54],[158,34,-158],[285,58,-280],[385,76,-385],[452,86,-442],[570,124,-558],[675,158,-655]]},{id:"trial_nw",name:"PRISM CANYON RUN",region:"canyon",accent:"#818cf8",goldSec:24,silverSec:33,timeLimitSec:56,gates:[[-54,14,-54],[-158,36,-158],[-295,68,-295],[-395,92,-395],[-455,108,-450],[-575,144,-555],[-680,176,-650]]},{id:"trial_se",name:"SOLARIS GRAND RUN",region:"sanctum",accent:"#fbbf24",goldSec:24,silverSec:34,timeLimitSec:58,gates:[[54,14,54],[162,36,162],[295,58,295],[395,78,395],[455,92,445],[575,134,560],[675,168,655]]},{id:"trial_sw",name:"ABYSSAL ASCENT",region:"abyss",accent:"#f43f5e",goldSec:25,silverSec:35,timeLimitSec:60,gates:[[-54,14,54],[-175,20,175],[-310,20,310],[-415,10,465],[-455,34,440],[-585,134,570],[-680,178,650]]}],Qr="glassblink_openworld_v3",dn=[{id:"observatory",name:"SOLAR OBSERVATORY",theme:"daylight",cx:0,cz:0,radius:190,accent:"#38bdf8",spawn:[0,3.2,32],spawnYaw:0},{id:"metropolis",name:"GLASS METROPOLIS",theme:"daylight",cx:0,cz:-560,radius:360,accent:"#0ea5e9",spawn:[0,23.8,-252],spawnYaw:0},{id:"archipelago",name:"SOLAR ARCHIPELAGO",theme:"golden",cx:565,cz:-10,radius:370,accent:"#f59e0b",spawn:[252,22,-12],spawnYaw:-Math.PI*.5},{id:"citadel",name:"OBSIDIAN CITADEL",theme:"sunset",cx:-565,cz:-10,radius:370,accent:"#ff2442",spawn:[-254,22,-12],spawnYaw:Math.PI*.5},{id:"cathedral",name:"GLACIAL CATHEDRAL",theme:"alpine",cx:0,cz:560,radius:360,accent:"#22d3ee",spawn:[0,23.8,250],spawnYaw:Math.PI},{id:"viaduct",name:"AETHER VIADUCT",theme:"daylight",cx:525,cz:-515,radius:350,accent:"#38bdf8",spawn:[345,62.5,-345],spawnYaw:-Math.PI*.25},{id:"canyon",name:"PRISM CANYON",theme:"alpine",cx:-525,cz:-515,radius:350,accent:"#818cf8",spawn:[-360,74.5,-360],spawnYaw:Math.PI*.25},{id:"sanctum",name:"HELIOS SANCTUM",theme:"golden",cx:525,cz:515,radius:350,accent:"#fbbf24",spawn:[365,66.5,365],spawnYaw:-Math.PI*.75},{id:"abyss",name:"AZURE ABYSS",theme:"sunset",cx:-525,cz:515,radius:350,accent:"#f43f5e",spawn:[-365,22.5,365],spawnYaw:Math.PI*.75},{id:"hyperion",name:"HYPERION SKY-RING",theme:"daylight",cx:0,cz:-1360,radius:420,accent:"#38bdf8",spawn:[0,198,-1085],spawnYaw:0},{id:"titanforge",name:"SOLAR TITAN FORGE",theme:"golden",cx:1380,cz:0,radius:420,accent:"#f59e0b",spawn:[1105,200,0],spawnYaw:-Math.PI*.5},{id:"valkyrie",name:"VALKYRIE BASTION",theme:"sunset",cx:-1380,cz:0,radius:420,accent:"#ff2442",spawn:[-1105,202,0],spawnYaw:Math.PI*.5},{id:"astral",name:"ASTRAL SANCTUARY",theme:"alpine",cx:0,cz:1360,radius:420,accent:"#22d3ee",spawn:[0,198,1085],spawnYaw:Math.PI},{id:"stratosphere",name:"STRATOSPHERE CROWN",theme:"golden",cx:0,cz:0,radius:155,accent:"#fde047",spawn:[0,224.5,22],spawnYaw:0}];function $u(){const s=[],t=[],e=[],n=[],i=[],o=[];let r=1,a=1;const l=(d,g,v)=>{o.push({id:r++,x:d,y:g,z:v})},c=(d,g,v,p,m,x,S,M=6)=>{for(let I=1;I<=S;I++){const T=I/(S+1);l(d+(p-d)*T,g+(m-g)*T+Math.sin(T*Math.PI)*M,v+(x-v)*T)}},h=(d,g,v,p,m,x="solid",S=!0)=>{s.push({x:d,y:g,z:v,w:p,h:3,d:m,kind:x}),t.push({x:d,y:g,z:v,w:p,d:m}),S&&s.push({x:d,y:g+1.65,z:v,w:Math.min(p-4,14),h:.3,d:Math.min(m-4,14),kind:"gold"})};h(0,0,0,84,84,"solid",!0),s.push({x:0,y:0,z:-94,w:14,h:2.4,d:104,kind:"solid"}),s.push({x:-7.4,y:2.2,z:-94,w:.8,h:2.2,d:104,kind:"accent"}),s.push({x:7.4,y:2.2,z:-94,w:.8,h:2.2,d:104,kind:"accent"}),e.push({x:0,y:4.8,z:-72,w:13.2,h:7.2,d:.45}),e.push({x:0,y:4.8,z:-112,w:13.2,h:7.2,d:.45}),n.push({x:0,y:6.4,z:-142,kind:"boost",boostY:28,boostFwd:44}),s.push({x:94,y:0,z:0,w:104,h:2.4,d:13,kind:"solid"}),e.push({x:74,y:4.8,z:0,w:.45,h:7.2,d:12.2}),e.push({x:112,y:4.8,z:0,w:.45,h:7.2,d:12.2}),n.push({x:142,y:6.4,z:0,kind:"boost",boostY:28,boostFwd:44}),s.push({x:-94,y:0,z:0,w:104,h:2.4,d:13,kind:"solid"}),e.push({x:-74,y:4.8,z:0,w:.45,h:7.2,d:12.2}),e.push({x:-112,y:4.8,z:0,w:.45,h:7.2,d:12.2}),n.push({x:-142,y:6.4,z:0,kind:"boost",boostY:28,boostFwd:44}),s.push({x:0,y:0,z:94,w:13,h:2.4,d:104,kind:"solid"}),e.push({x:0,y:4.8,z:74,w:12.2,h:7.2,d:.45}),e.push({x:0,y:4.8,z:112,w:12.2,h:7.2,d:.45}),n.push({x:0,y:6.4,z:142,kind:"boost",boostY:28,boostFwd:44});for(const d of[-1,1])for(const g of[-1,1])s.push({x:d*37,y:19,z:g*37,w:6.2,h:38,d:6.2,kind:"solid"}),s.push({x:d*37,y:38.5,z:g*37,w:6.2,h:1,d:6.2,kind:"gold"});n.push({x:0,y:14,z:0,kind:"boost",boostY:40,boostFwd:14}),n.push({x:24,y:52,z:-24,kind:"ruby"}),n.push({x:-24,y:84,z:-24,kind:"boost",boostY:42,boostFwd:16}),n.push({x:-24,y:124,z:24,kind:"ruby"}),n.push({x:24,y:158,z:24,kind:"boost",boostY:42,boostFwd:18}),n.push({x:0,y:196,z:-20,kind:"boost",boostY:34,boostFwd:14}),n.push({x:0,y:18,z:-180,kind:"ruby"}),n.push({x:10,y:22,z:-216,kind:"ruby"}),c(0,10,-148,0,24,-244,5,8),h(0,20,-270,64,54,"solid",!0),e.push({x:0,y:26,z:-274,w:28,h:8.5,d:.45}),s.push({x:0,y:32,z:-322,w:34,h:24,d:34,kind:"solid"}),n.push({x:0,y:36,z:-298,kind:"ruby"}),i.push({id:a++,name:"SKYLINE GATE",region:"metropolis",x:0,y:48.5,z:-322}),s.push({x:-20,y:52,z:-395,w:2.6,h:18,d:88,kind:"wallrun"}),s.push({x:20,y:62,z:-468,w:2.6,h:18,d:88,kind:"wallrun"}),n.push({x:0,y:52,z:-378,kind:"ruby"}),n.push({x:0,y:60,z:-432,kind:"sentinel"}),n.push({x:0,y:68,z:-492,kind:"boost",boostY:32,boostFwd:34}),c(-14,54,-365,14,66,-490,6,8),s.push({x:-108,y:48,z:-425,w:40,h:108,d:40,kind:"solid"}),s.push({x:-108,y:102.5,z:-425,w:40,h:1,d:40,kind:"gold"}),e.push({x:-108,y:107.5,z:-410,w:26,h:8.5,d:.45}),n.push({x:-56,y:66,z:-405,kind:"boost",boostY:34,boostFwd:34}),n.push({x:-82,y:96,z:-416,kind:"ruby"}),i.push({id:a++,name:"MIRROR SPIRE",region:"metropolis",x:-108,y:107.5,z:-425}),c(-26,60,-395,-96,106,-422,5,10),s.push({x:106,y:42,z:-412,w:36,h:92,d:36,kind:"solid"}),s.push({x:106,y:54,z:-506,w:32,h:112,d:32,kind:"accent"}),s.push({x:106,y:88,z:-460,w:12,h:2.6,d:64,kind:"solid"}),n.push({x:56,y:66,z:-425,kind:"boost",boostY:30,boostFwd:34}),n.push({x:106,y:96,z:-412,kind:"sentinel"}),c(106,92,-424,106,114,-496,4,8),s.push({x:0,y:62,z:-585,w:50,h:136,d:50,kind:"solid"}),s.push({x:0,y:130.5,z:-585,w:50,h:1,d:50,kind:"gold"}),e.push({x:0,y:135.5,z:-566,w:32,h:8.5,d:.45}),n.push({x:0,y:88,z:-535,kind:"boost",boostY:38,boostFwd:28}),n.push({x:-16,y:120,z:-555,kind:"sentinel"}),n.push({x:16,y:120,z:-555,kind:"sentinel"}),i.push({id:a++,name:"METROPOLIS APEX",region:"metropolis",x:0,y:135.5,z:-585}),c(0,82,-525,0,136,-578,6,12),n.push({x:185,y:18,z:-4,kind:"ruby"}),n.push({x:222,y:22,z:-8,kind:"ruby"}),c(148,12,0,248,22,-12,5,8),h(278,18,-12,58,58,"solid",!0),e.push({x:282,y:24,z:-12,w:.45,h:8.5,d:28}),i.push({id:a++,name:"SUNDIAL TERRACE",region:"archipelago",x:288,y:25.5,z:-12}),n.push({x:342,y:30,z:-28,kind:"boost",boostY:34,boostFwd:40}),n.push({x:382,y:48,z:-54,kind:"ruby"}),h(422,52,-78,46,46,"solid",!0),n.push({x:422,y:62,z:-78,kind:"sentinel"}),c(335,30,-24,415,58,-74,5,10),h(512,74,-22,48,48,"solid",!1),s.push({x:512,y:98,z:-42,w:46,h:4,d:4.5,kind:"gold"}),s.push({x:492,y:86,z:-42,w:4.5,h:24,d:4.5,kind:"solid"}),s.push({x:532,y:86,z:-42,w:4.5,h:24,d:4.5,kind:"solid"}),n.push({x:466,y:66,z:-50,kind:"boost",boostY:28,boostFwd:34}),i.push({id:a++,name:"AMBER ARCH",region:"archipelago",x:512,y:81.5,z:-22}),n.push({x:540,y:92,z:36,kind:"boost",boostY:36,boostFwd:38}),n.push({x:565,y:118,z:86,kind:"ruby"}),n.push({x:604,y:134,z:96,kind:"boost",boostY:32,boostFwd:34}),h(642,142,54,48,48,"solid",!0),e.push({x:626,y:148,z:54,w:.45,h:8.5,d:28}),i.push({id:a++,name:"HELIOS SUMMIT",region:"archipelago",x:648,y:149.5,z:54}),c(536,92,32,636,148,56,6,14),n.push({x:355,y:92,z:-220,kind:"boost",boostY:30,boostFwd:44}),n.push({x:240,y:108,z:-340,kind:"boost",boostY:28,boostFwd:42}),c(418,62,-98,128,102,-412,6,14),n.push({x:-185,y:18,z:-4,kind:"ruby"}),n.push({x:-222,y:22,z:-8,kind:"ruby"}),c(-148,12,0,-248,22,-12,5,8),h(-278,18,-12,58,58,"accent",!0),n.push({x:-278,y:28,z:-12,kind:"sentinel"}),e.push({x:-286,y:24,z:-12,w:.45,h:8.5,d:28}),i.push({id:a++,name:"OBSIDIAN BASTION",region:"citadel",x:-292,y:25.5,z:-12}),s.push({x:-375,y:46,z:-56,w:84,h:16,d:2.6,kind:"wallrun"}),s.push({x:-445,y:62,z:26,w:84,h:16,d:2.6,kind:"wallrun"}),n.push({x:-342,y:34,z:-32,kind:"boost",boostY:32,boostFwd:38}),n.push({x:-390,y:54,z:-18,kind:"sentinel"}),n.push({x:-435,y:66,z:2,kind:"boost",boostY:30,boostFwd:36}),s.push({x:-505,y:42,z:-86,w:40,h:98,d:40,kind:"accent"}),s.push({x:-505,y:91.5,z:-86,w:40,h:1,d:40,kind:"gold"}),n.push({x:-468,y:82,z:-62,kind:"ruby"}),i.push({id:a++,name:"CRIMSON MONOLITH",region:"citadel",x:-505,y:96.5,z:-86}),c(-390,56,-24,-496,96,-80,5,10),s.push({x:-632,y:72,z:42,w:46,h:152,d:46,kind:"accent"}),s.push({x:-632,y:148.5,z:42,w:46,h:1,d:46,kind:"gold"}),n.push({x:-548,y:108,z:-18,kind:"boost",boostY:38,boostFwd:36}),n.push({x:-592,y:136,z:16,kind:"sentinel"}),n.push({x:-632,y:155,z:28,kind:"sentinel"}),i.push({id:a++,name:"CITADEL THRONE",region:"citadel",x:-632,y:153.5,z:42}),c(-518,100,-68,-622,152,36,6,14),n.push({x:-355,y:92,z:-225,kind:"boost",boostY:30,boostFwd:44}),n.push({x:-240,y:108,z:-345,kind:"boost",boostY:28,boostFwd:42}),c(-488,96,-110,-130,106,-420,6,14),n.push({x:0,y:18,z:182,kind:"ruby"}),n.push({x:0,y:22,z:218,kind:"ruby"}),c(0,12,148,0,24,246,5,8),h(0,20,296,46,108,"solid",!0),e.push({x:0,y:26,z:262,w:34,h:8.8,d:.45}),e.push({x:0,y:26,z:286,w:34,h:8.8,d:.45}),e.push({x:0,y:26,z:310,w:34,h:8.8,d:.45}),e.push({x:0,y:26,z:330,w:34,h:8.8,d:.45}),i.push({id:a++,name:"CRYSTAL NAVE",region:"cathedral",x:0,y:27.5,z:342}),s.push({x:-20,y:48,z:416,w:2.6,h:18,d:86,kind:"wallrun"}),s.push({x:20,y:64,z:492,w:2.6,h:18,d:86,kind:"wallrun"}),n.push({x:0,y:38,z:378,kind:"boost",boostY:32,boostFwd:38}),n.push({x:0,y:54,z:446,kind:"ruby"}),n.push({x:0,y:70,z:520,kind:"boost",boostY:36,boostFwd:34}),c(-14,48,392,14,68,514,6,8),h(118,76,472,42,42,"solid",!0),n.push({x:62,y:68,z:468,kind:"boost",boostY:26,boostFwd:34}),i.push({id:a++,name:"FROST BELFRY",region:"cathedral",x:118,y:83.5,z:472}),h(-118,76,472,42,42,"solid",!0),n.push({x:-62,y:68,z:468,kind:"boost",boostY:26,boostFwd:34}),s.push({x:0,y:68,z:606,w:48,h:144,d:48,kind:"solid"}),s.push({x:0,y:140.5,z:606,w:48,h:1,d:48,kind:"gold"}),e.push({x:0,y:145.5,z:586,w:32,h:8.5,d:.45}),n.push({x:0,y:98,z:556,kind:"boost",boostY:40,boostFwd:28}),n.push({x:-16,y:130,z:576,kind:"ruby"}),n.push({x:16,y:130,z:576,kind:"sentinel"}),i.push({id:a++,name:"GLACIAL CROWN",region:"cathedral",x:0,y:145.5,z:606}),n.push({x:310,y:96,z:285,kind:"boost",boostY:32,boostFwd:44}),n.push({x:-310,y:96,z:285,kind:"boost",boostY:32,boostFwd:44}),c(142,82,448,492,84,60,6,14),c(-142,82,448,-492,84,60,6,14),h(0,220,0,62,62,"solid",!0);for(let d=0;d<8;d++){const g=d/8*Math.PI*2;s.push({x:Math.cos(g)*26,y:234,z:Math.sin(g)*26,w:3.2,h:26,d:3.2,kind:"gold"})}i.push({id:a++,name:"STRATOSPHERE CROWN",region:"stratosphere",x:0,y:229,z:0,isCrown:!0}),n.push({x:0,y:162,z:-380,kind:"boost",boostY:42,boostFwd:48}),n.push({x:0,y:196,z:-185,kind:"boost",boostY:36,boostFwd:42}),n.push({x:390,y:168,z:22,kind:"boost",boostY:42,boostFwd:48}),n.push({x:190,y:198,z:10,kind:"boost",boostY:36,boostFwd:42}),n.push({x:-390,y:168,z:22,kind:"boost",boostY:42,boostFwd:48}),n.push({x:-190,y:198,z:10,kind:"boost",boostY:36,boostFwd:42}),n.push({x:0,y:162,z:380,kind:"boost",boostY:42,boostFwd:48}),n.push({x:0,y:196,z:185,kind:"boost",boostY:36,boostFwd:42});for(const[d,g]of[[96,-96],[-96,-96],[96,96],[-96,96]])h(d,118,g,28,28,"solid",!0),n.push({x:d*.72,y:132,z:g*.72,kind:"boost",boostY:38,boostFwd:34});c(96,124,-96,-96,124,-96,4,10),c(-96,124,-96,-96,124,96,4,10),c(-96,124,96,96,124,96,4,10),c(96,124,96,96,124,-96,4,10),n.push({x:0,y:146,z:-645,kind:"boost",boostY:34,boostFwd:46}),s.push({x:0,y:144,z:-726,w:18,h:2.8,d:112,kind:"solid"}),s.push({x:-16,y:156,z:-726,w:2.6,h:18,d:96,kind:"wallrun"}),s.push({x:16,y:156,z:-726,w:2.6,h:18,d:96,kind:"wallrun"}),e.push({x:0,y:150,z:-692,w:16.5,h:8.8,d:.45}),e.push({x:0,y:150,z:-726,w:16.5,h:8.8,d:.45}),e.push({x:0,y:150,z:-760,w:16.5,h:8.8,d:.45}),n.push({x:0,y:158,z:-808,kind:"boost",boostY:36,boostFwd:44}),c(0,146,-630,0,184,-848,6,12),h(0,178,-885,72,56,"solid",!0),s.push({x:-54,y:92,z:-885,w:28,h:184,d:28,kind:"solid"}),s.push({x:-54,y:184.5,z:-885,w:28,h:1,d:28,kind:"gold"}),s.push({x:54,y:92,z:-885,w:28,h:184,d:28,kind:"solid"}),s.push({x:54,y:184.5,z:-885,w:28,h:1,d:28,kind:"gold"}),n.push({x:-34,y:186,z:-862,kind:"sentinel"}),n.push({x:34,y:186,z:-862,kind:"sentinel"}),i.push({id:a++,name:"SKYPORT TERMINAL",region:"metropolis",x:0,y:185.5,z:-885}),n.push({x:696,y:146,z:6,kind:"boost",boostY:34,boostFwd:46}),h(755,134,-44,52,52,"solid",!0),e.push({x:755,y:140,z:-44,w:.45,h:8.8,d:30}),n.push({x:804,y:152,z:-28,kind:"boost",boostY:36,boostFwd:44}),h(852,162,-14,46,46,"solid",!0),n.push({x:896,y:176,z:0,kind:"boost",boostY:34,boostFwd:42}),c(684,152,22,916,190,14,7,14),h(945,184,14,58,58,"solid",!0),s.push({x:945,y:208,z:-12,w:12,h:46,d:12,kind:"solid"}),s.push({x:945,y:231.5,z:-12,w:12,h:1,d:12,kind:"gold"}),s.push({x:945,y:208,z:40,w:12,h:46,d:12,kind:"solid"}),s.push({x:945,y:231.5,z:40,w:12,h:1,d:12,kind:"gold"}),n.push({x:924,y:194,z:14,kind:"sentinel"}),i.push({id:a++,name:"ECLIPSE LIGHTHOUSE",region:"archipelago",x:945,y:191.5,z:14}),n.push({x:-692,y:152,z:26,kind:"boost",boostY:34,boostFwd:46}),h(-755,136,12,54,48,"accent",!0),s.push({x:-826,y:156,z:-32,w:94,h:18,d:2.6,kind:"wallrun"}),s.push({x:-826,y:164,z:26,w:94,h:18,d:2.6,kind:"wallrun"}),n.push({x:-808,y:156,z:-4,kind:"ruby"}),n.push({x:-868,y:174,z:-10,kind:"boost",boostY:36,boostFwd:44}),c(-680,156,30,-914,192,-16,7,14),h(-945,186,-16,68,48,"accent",!0),s.push({x:-972,y:202,z:-16,w:16,h:30,d:34,kind:"accent"}),s.push({x:-972,y:217.5,z:-16,w:16,h:1,d:34,kind:"gold"}),e.push({x:-926,y:192,z:-16,w:.45,h:8.8,d:30}),n.push({x:-945,y:198,z:-36,kind:"sentinel"}),i.push({id:a++,name:"DREADNOUGHT PROW",region:"citadel",x:-945,y:193.5,z:-16}),n.push({x:0,y:152,z:658,kind:"boost",boostY:34,boostFwd:46}),h(0,142,742,34,102,"solid",!0),e.push({x:0,y:148,z:712,w:28,h:8.8,d:.45}),e.push({x:0,y:148,z:742,w:28,h:8.8,d:.45}),e.push({x:0,y:148,z:772,w:28,h:8.8,d:.45}),n.push({x:0,y:164,z:822,kind:"boost",boostY:36,boostFwd:44}),c(0,150,645,0,190,862,6,12),h(0,184,895,58,58,"solid",!0),s.push({x:-52,y:112,z:895,w:24,h:152,d:24,kind:"solid"}),s.push({x:-52,y:188.5,z:895,w:24,h:1,d:24,kind:"gold"}),s.push({x:52,y:112,z:895,w:24,h:152,d:24,kind:"solid"}),s.push({x:52,y:188.5,z:895,w:24,h:1,d:24,kind:"gold"}),i.push({id:a++,name:"ALABASTER SPIRE",region:"cathedral",x:0,y:191.5,z:895}),n.push({x:66,y:16,z:-66,kind:"boost",boostY:30,boostFwd:46}),n.push({x:162,y:36,z:-162,kind:"boost",boostY:32,boostFwd:46}),n.push({x:256,y:52,z:-256,kind:"ruby"}),c(64,18,-64,326,60,-326,7,12),h(348,56,-348,54,54,"solid",!0),e.push({x:348,y:62,z:-348,w:28,h:8.8,d:.45}),s.push({x:400,y:74,z:-376,w:88,h:16,d:2.6,kind:"wallrun"}),n.push({x:398,y:74,z:-396,kind:"boost",boostY:30,boostFwd:40}),h(450,74,-440,62,62,"solid",!1),s.push({x:450,y:106,z:-464,w:54,h:4.5,d:5,kind:"gold"}),s.push({x:426,y:90,z:-464,w:5,h:30,d:5,kind:"solid"}),s.push({x:474,y:90,z:-464,w:5,h:30,d:5,kind:"solid"}),i.push({id:a++,name:"AETHER ARCHWAY",region:"viaduct",x:450,y:81.5,z:-440}),n.push({x:514,y:102,z:-504,kind:"boost",boostY:36,boostFwd:44}),h(566,118,-556,48,48,"solid",!0),n.push({x:566,y:128,z:-556,kind:"sentinel"}),n.push({x:620,y:142,z:-608,kind:"boost",boostY:36,boostFwd:42}),s.push({x:675,y:74,z:-655,w:48,h:148,d:48,kind:"solid"}),s.push({x:675,y:148.5,z:-655,w:48,h:1,d:48,kind:"gold"}),e.push({x:675,y:153.5,z:-636,w:30,h:8.5,d:.45}),i.push({id:a++,name:"ZEPHYR VIADUCT",region:"viaduct",x:675,y:155.5,z:-655}),c(465,86,-455,660,156,-642,7,14),n.push({x:-66,y:16,z:-66,kind:"boost",boostY:30,boostFwd:46}),n.push({x:-162,y:38,z:-162,kind:"boost",boostY:34,boostFwd:46}),n.push({x:-265,y:60,z:-265,kind:"ruby"}),c(-64,18,-64,-338,70,-338,7,12),s.push({x:-360,y:34,z:-360,w:46,h:72,d:46,kind:"solid"}),s.push({x:-360,y:70.5,z:-360,w:46,h:1,d:46,kind:"gold"}),s.push({x:-430,y:52,z:-345,w:34,h:112,d:34,kind:"accent"}),s.push({x:-345,y:56,z:-435,w:34,h:120,d:34,kind:"solid"}),s.push({x:-405,y:92,z:-395,w:2.6,h:18,d:92,kind:"wallrun"}),n.push({x:-412,y:92,z:-412,kind:"boost",boostY:34,boostFwd:40}),s.push({x:-455,y:48,z:-450,w:44,h:98,d:44,kind:"solid"}),s.push({x:-455,y:97.5,z:-450,w:44,h:1,d:44,kind:"gold"}),e.push({x:-455,y:102.5,z:-434,w:28,h:8.5,d:.45}),i.push({id:a++,name:"PRISM OVERLOOK",region:"canyon",x:-455,y:104.5,z:-450}),n.push({x:-522,y:124,z:-512,kind:"boost",boostY:38,boostFwd:44}),s.push({x:-572,y:66,z:-556,w:40,h:138,d:40,kind:"accent"}),s.push({x:-572,y:135.5,z:-556,w:40,h:1,d:40,kind:"gold"}),n.push({x:-572,y:146,z:-556,kind:"sentinel"}),n.push({x:-626,y:158,z:-604,kind:"boost",boostY:38,boostFwd:42}),s.push({x:-680,y:83,z:-650,w:48,h:166,d:48,kind:"solid"}),s.push({x:-680,y:166.5,z:-650,w:48,h:1,d:48,kind:"gold"}),e.push({x:-680,y:171.5,z:-632,w:30,h:8.5,d:.45}),i.push({id:a++,name:"MIRAGE PINNACLE",region:"canyon",x:-680,y:173.5,z:-650}),c(-468,108,-462,-666,174,-638,7,14),n.push({x:66,y:16,z:66,kind:"boost",boostY:30,boostFwd:46}),n.push({x:162,y:36,z:162,kind:"boost",boostY:32,boostFwd:46}),n.push({x:265,y:54,z:265,kind:"ruby"}),c(64,18,64,344,62,344,7,12),h(365,60,365,58,58,"solid",!0),n.push({x:412,y:78,z:408,kind:"boost",boostY:32,boostFwd:40}),h(455,80,445,64,64,"solid",!1),s.push({x:455,y:118,z:472,w:56,h:4.5,d:5,kind:"gold"}),s.push({x:430,y:100,z:472,w:5.2,h:36,d:5.2,kind:"solid"}),s.push({x:480,y:100,z:472,w:5.2,h:36,d:5.2,kind:"solid"}),e.push({x:455,y:86,z:445,w:32,h:8.8,d:.45}),i.push({id:a++,name:"SOLARIS TERRACE",region:"sanctum",x:455,y:88.5,z:445}),n.push({x:516,y:108,z:506,kind:"boost",boostY:36,boostFwd:44}),h(568,126,556,50,50,"solid",!0),n.push({x:568,y:136,z:556,kind:"sentinel"}),n.push({x:622,y:148,z:608,kind:"boost",boostY:38,boostFwd:42}),h(675,156,655,58,58,"solid",!0);for(const d of[-1,1])for(const g of[-1,1])s.push({x:675+d*24,y:172,z:655+g*24,w:4.4,h:30,d:4.4,kind:"solid"}),s.push({x:675+d*24,y:187.5,z:655+g*24,w:4.4,h:1,d:4.4,kind:"gold"});i.push({id:a++,name:"DAWN SANCTUM",region:"sanctum",x:675,y:164.5,z:655}),c(470,92,460,660,166,642,7,14),n.push({x:-66,y:14,z:66,kind:"boost",boostY:26,boostFwd:46}),n.push({x:-175,y:18,z:175,kind:"boost",boostY:24,boostFwd:46}),n.push({x:-278,y:16,z:278,kind:"ruby"}),c(-64,16,64,-345,22,345,7,8),h(-365,14,365,56,56,"accent",!0),h(-415,-10,495,48,48,"accent",!0),n.push({x:-415,y:6,z:495,kind:"boost",boostY:46,boostFwd:38}),c(-375,18,385,-415,2,488,5,8),h(-455,22,440,58,58,"accent",!0),e.push({x:-455,y:28,z:440,w:30,h:8.8,d:.45}),i.push({id:a++,name:"CLOUDFALL REEF",region:"abyss",x:-455,y:29.5,z:440}),n.push({x:-512,y:48,z:496,kind:"boost",boostY:44,boostFwd:42}),s.push({x:-556,y:92,z:520,w:88,h:18,d:2.6,kind:"wallrun"}),n.push({x:-566,y:96,z:552,kind:"boost",boostY:44,boostFwd:42}),h(-596,128,578,44,44,"accent",!0),n.push({x:-596,y:138,z:578,kind:"sentinel"}),n.push({x:-638,y:152,z:616,kind:"boost",boostY:40,boostFwd:42}),s.push({x:-680,y:84,z:650,w:46,h:168,d:46,kind:"accent"}),s.push({x:-680,y:168.5,z:650,w:46,h:1,d:46,kind:"gold"}),e.push({x:-680,y:173.5,z:632,w:28,h:8.5,d:.45}),i.push({id:a++,name:"HORIZON NEEDLE",region:"abyss",x:-680,y:175.5,z:650}),c(-468,34,455,-666,176,638,8,18),n.push({x:0,y:194,z:-975,kind:"boost",boostY:36,boostFwd:56}),h(0,192,-1085,58,58,"solid",!0),s.push({x:0,y:196,z:-1208,w:22,h:3,d:168,kind:"solid"}),s.push({x:-20,y:208,z:-1208,w:2.8,h:20,d:136,kind:"wallrun"}),s.push({x:20,y:208,z:-1208,w:2.8,h:20,d:136,kind:"wallrun"}),e.push({x:0,y:202,z:-1150,w:20,h:9.2,d:.45}),e.push({x:0,y:202,z:-1196,w:20,h:9.2,d:.45}),e.push({x:0,y:202,z:-1242,w:20,h:9.2,d:.45}),n.push({x:0,y:206,z:-1312,kind:"boost",boostY:34,boostFwd:48}),c(0,196,-960,0,212,-1330,10,14),h(0,205,-1380,84,84,"solid",!0);for(const d of[-1,1])for(const g of[-1,1])s.push({x:d*36,y:224,z:-1380+g*36,w:6.5,h:38,d:6.5,kind:"solid"}),s.push({x:d*36,y:243.5,z:-1380+g*36,w:6.5,h:1,d:6.5,kind:"gold"});i.push({id:a++,name:"HYPERION NEXUS",region:"hyperion",x:0,y:212.5,z:-1380}),n.push({x:-88,y:216,z:-1430,kind:"boost",boostY:34,boostFwd:46}),s.push({x:-175,y:108,z:-1480,w:48,h:218,d:48,kind:"solid"}),s.push({x:-175,y:217.5,z:-1480,w:48,h:1,d:48,kind:"gold"}),i.push({id:a++,name:"NORTH STAR SPIRE",region:"hyperion",x:-175,y:224.5,z:-1480}),c(-36,214,-1400,-162,224,-1472,6,12),n.push({x:88,y:216,z:-1430,kind:"boost",boostY:34,boostFwd:46}),s.push({x:175,y:108,z:-1480,w:48,h:218,d:48,kind:"solid"}),s.push({x:175,y:217.5,z:-1480,w:48,h:1,d:48,kind:"gold"}),i.push({id:a++,name:"ORBITAL CROWN",region:"hyperion",x:175,y:224.5,z:-1480}),c(36,214,-1400,162,224,-1472,6,12),n.push({x:1030,y:198,z:8,kind:"boost",boostY:36,boostFwd:56}),h(1105,194,0,58,58,"solid",!0),s.push({x:1235,y:198,z:0,w:172,h:3,d:22,kind:"solid"}),e.push({x:1185,y:204,z:0,w:.45,h:9.2,d:20}),e.push({x:1235,y:204,z:0,w:.45,h:9.2,d:20}),e.push({x:1285,y:204,z:0,w:.45,h:9.2,d:20}),n.push({x:1345,y:208,z:0,kind:"boost",boostY:34,boostFwd:48}),c(1015,198,12,1365,215,0,10,14),h(1420,208,0,82,82,"solid",!1),s.push({x:1456,y:254,z:0,w:6.5,h:5.5,d:68,kind:"gold"}),s.push({x:1456,y:232,z:-32,w:6.5,h:42,d:6.5,kind:"solid"}),s.push({x:1456,y:232,z:32,w:6.5,h:42,d:6.5,kind:"solid"}),i.push({id:a++,name:"TITAN FORGE CORE",region:"titanforge",x:1420,y:215.5,z:0}),n.push({x:1465,y:220,z:-86,kind:"boost",boostY:34,boostFwd:46}),h(1510,221,-170,52,52,"solid",!0),i.push({id:a++,name:"SUNFORGE KILN",region:"titanforge",x:1510,y:228.5,z:-170}),c(1440,218,-36,1500,228,-158,6,12),n.push({x:1465,y:220,z:86,kind:"boost",boostY:34,boostFwd:46}),h(1510,221,170,52,52,"solid",!0),i.push({id:a++,name:"SOLAR ANVIL",region:"titanforge",x:1510,y:228.5,z:170}),c(1440,218,36,1500,228,158,6,12),n.push({x:-1030,y:200,z:-8,kind:"boost",boostY:36,boostFwd:56}),h(-1105,196,0,58,58,"accent",!0),s.push({x:-1235,y:208,z:-26,w:144,h:20,d:2.8,kind:"wallrun"}),s.push({x:-1235,y:214,z:26,w:144,h:20,d:2.8,kind:"wallrun"}),n.push({x:-1195,y:206,z:0,kind:"ruby"}),n.push({x:-1275,y:212,z:0,kind:"boost",boostY:36,boostFwd:50}),c(-1015,200,-12,-1365,217,0,10,14),h(-1420,210,0,82,82,"accent",!0);for(const d of[-34,34])s.push({x:-1454,y:230,z:d,w:12,h:40,d:12,kind:"accent"}),s.push({x:-1454,y:250.5,z:d,w:12,h:1,d:12,kind:"gold"});e.push({x:-1386,y:216,z:0,w:.45,h:9.2,d:34}),i.push({id:a++,name:"VALKYRIE KEEP",region:"valkyrie",x:-1420,y:217.5,z:0}),n.push({x:-1465,y:224,z:-86,kind:"boost",boostY:34,boostFwd:46}),s.push({x:-1510,y:112,z:-170,w:48,h:226,d:48,kind:"accent"}),s.push({x:-1510,y:225.5,z:-170,w:48,h:1,d:48,kind:"gold"}),i.push({id:a++,name:"IRON PARAPET",region:"valkyrie",x:-1510,y:232.5,z:-170}),c(-1440,220,-36,-1500,232,-158,6,12),n.push({x:-1465,y:224,z:86,kind:"boost",boostY:34,boostFwd:46}),s.push({x:-1510,y:112,z:170,w:48,h:226,d:48,kind:"accent"}),s.push({x:-1510,y:225.5,z:170,w:48,h:1,d:48,kind:"gold"}),i.push({id:a++,name:"OBSIDIAN FANG",region:"valkyrie",x:-1510,y:232.5,z:170}),c(-1440,220,36,-1500,232,158,6,12),n.push({x:0,y:196,z:975,kind:"boost",boostY:36,boostFwd:56}),h(0,192,1085,58,58,"solid",!0),h(0,198,1212,34,160,"solid",!0),e.push({x:0,y:204,z:1154,w:30,h:9.2,d:.45}),e.push({x:0,y:204,z:1192,w:30,h:9.2,d:.45}),e.push({x:0,y:204,z:1230,w:30,h:9.2,d:.45}),e.push({x:0,y:204,z:1268,w:30,h:9.2,d:.45}),n.push({x:0,y:208,z:1316,kind:"boost",boostY:34,boostFwd:48}),c(0,196,960,0,214,1332,10,14),h(0,206,1380,84,84,"solid",!0);for(const d of[-36,36])s.push({x:d,y:228,z:1414,w:8,h:44,d:8,kind:"solid"}),s.push({x:d,y:250.5,z:1414,w:8,h:1,d:8,kind:"gold"});i.push({id:a++,name:"ASTRAL ALTAR",region:"astral",x:0,y:213.5,z:1380}),n.push({x:-88,y:218,z:1430,kind:"boost",boostY:34,boostFwd:46}),s.push({x:-175,y:109,z:1480,w:46,h:220,d:46,kind:"solid"}),s.push({x:-175,y:219.5,z:1480,w:46,h:1,d:46,kind:"gold"}),i.push({id:a++,name:"SERAPH BELFRY",region:"astral",x:-175,y:226.5,z:1480}),c(-36,216,1400,-162,226,1472,6,12),n.push({x:88,y:218,z:1430,kind:"boost",boostY:34,boostFwd:46}),s.push({x:175,y:109,z:1480,w:46,h:220,d:46,kind:"solid"}),s.push({x:175,y:219.5,z:1480,w:46,h:1,d:46,kind:"gold"}),i.push({id:a++,name:"GLACIER CATHEDRA",region:"astral",x:175,y:226.5,z:1480}),c(36,216,1400,162,226,1472,6,12),h(1040,200,-1040,56,56,"solid",!0),i.push({id:a++,name:"BOREALIS WATCH",region:"hyperion",x:1040,y:207.5,z:-1040}),c(695,162,-675,1020,206,-1020,8,16),h(-1040,202,-1040,56,56,"accent",!0),i.push({id:a++,name:"ZENITH PRISM",region:"valkyrie",x:-1040,y:209.5,z:-1040}),c(-695,178,-670,-1020,208,-1020,8,16),h(1040,200,1040,56,56,"solid",!0),i.push({id:a++,name:"SOLSTICE TOWER",region:"titanforge",x:1040,y:207.5,z:1040}),c(695,170,675,1020,206,1020,8,16),h(-1040,202,1040,56,56,"accent",!0),c(-695,180,670,-1020,208,1020,8,16);const u=[[340,176,-800],[820,178,-340],[820,178,355],[340,180,805],[-340,184,805],[-820,184,355],[-820,184,-340],[-340,182,-800]];for(const[d,g,v]of u)n.push({x:d,y:g,z:v,kind:"boost",boostY:36,boostFwd:56});const f=[[540,212,-1290],[1290,214,-540],[1290,214,540],[540,212,1290],[-540,214,1290],[-1290,216,540],[-1290,216,-540],[-540,214,-1290],[855,192,-855],[-855,196,-855],[855,194,855],[-855,196,855]];for(const[d,g,v]of f)n.push({x:d,y:g,z:v,kind:"boost",boostY:38,boostFwd:66});for(const[d,g]of[[1,-1],[-1,-1],[1,1],[-1,1]])n.push({x:d*380,y:176,z:g*370,kind:"boost",boostY:42,boostFwd:52}),n.push({x:d*185,y:204,z:g*180,kind:"boost",boostY:34,boostFwd:44});return{spawn:[0,3.2,32],spawnYaw:0,cloudFloorY:-62,regions:dn,boxes:s,islands:t,glassWalls:e,crystals:n,beacons:i,orbs:o}}const $t=$u();function qu(s,t,e){if(t>=182&&Math.hypot(s,e)<165)return dn.find(o=>o.id==="stratosphere");let n=dn[0],i=1/0;for(const o of dn){if(o.id==="stratosphere")continue;const r=Math.hypot(s-o.cx,e-o.cz)/o.radius;r<i&&(i=r,n=o)}return n}function kl(){try{const s=localStorage.getItem(Qr);if(s){const t=JSON.parse(s),e=new Set(dn.map(i=>i.id)),n=Array.isArray(t.discoveredRegions)?t.discoveredRegions.filter(i=>e.has(i)):[];return n.includes("observatory")||n.unshift("observatory"),{awakenedBeacons:Array.isArray(t.awakenedBeacons)?t.awakenedBeacons:[],collectedOrbs:Array.isArray(t.collectedOrbs)?t.collectedOrbs:[],discoveredRegions:n,clearedFortresses:Array.isArray(t.clearedFortresses)?t.clearedFortresses:[],stageBestRanks:t.stageBestRanks&&typeof t.stageBestRanks=="object"?t.stageBestRanks:{},contractsCompleted:typeof t.contractsCompleted=="number"?t.contractsCompleted:0,bestScore:typeof t.bestScore=="number"?t.bestScore:0,maxChain:typeof t.maxChain=="number"?t.maxChain:0,maxSpeedKmh:typeof t.maxSpeedKmh=="number"?t.maxSpeedKmh:0,maxAltitudeM:typeof t.maxAltitudeM=="number"?t.maxAltitudeM:0,playTimeSec:typeof t.playTimeSec=="number"?t.playTimeSec:0,crownCompleted:!!t.crownCompleted,trialRecords:t.trialRecords&&typeof t.trialRecords=="object"?t.trialRecords:{}}}}catch{}return{awakenedBeacons:[],collectedOrbs:[],discoveredRegions:["observatory"],clearedFortresses:[],stageBestRanks:{},contractsCompleted:0,bestScore:0,maxChain:0,maxSpeedKmh:0,maxAltitudeM:0,playTimeSec:0,crownCompleted:!1,trialRecords:{}}}function Un(s){try{localStorage.setItem(Qr,JSON.stringify(s))}catch{}}function Ku(){try{localStorage.removeItem(Qr)}catch{}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tl="174",ju=0,zl=1,Zu=2,Ph=1,Lh=2,Vn=3,ri=0,Ke=1,xe=2,Fe=0,is=1,me=2,Ul=3,Fl=4,Ih=5,_n=100,Ju=101,Qu=102,td=103,ed=104,Ps=200,nd=201,id=202,sd=203,tr=204,er=205,nr=206,od=207,ir=208,ad=209,rd=210,ld=211,cd=212,hd=213,ud=214,sr=0,or=1,ar=2,rs=3,rr=4,lr=5,cr=6,hr=7,Dh=0,dd=1,fd=2,si=0,Nh=1,kh=2,zh=3,el=4,Uh=5,Fh=6,Bh=7,Oh=300,ls=301,cs=302,ur=303,dr=304,Ko=306,En=1e3,Tn=1001,fr=1002,je=1003,pd=1004,Ws=1005,Ln=1006,la=1007,bi=1008,Dn=1009,Gh=1010,Hh=1011,Us=1012,nl=1013,_i=1014,In=1015,xn=1016,il=1017,sl=1018,Ti=1020,Vh=35902,Wh=1021,Yh=1022,vn=1023,Xh=1024,$h=1025,ss=1026,Ei=1027,ol=1028,al=1029,qh=1030,rl=1031,ll=1033,Lo=33776,Io=33777,Do=33778,No=33779,pr=35840,mr=35841,gr=35842,vr=35843,xr=36196,yr=37492,Mr=37496,Sr=37808,br=37809,wr=37810,_r=37811,Tr=37812,Er=37813,Ar=37814,Cr=37815,Rr=37816,Pr=37817,Lr=37818,Ir=37819,Dr=37820,Nr=37821,ko=36492,kr=36494,zr=36495,Kh=36283,Ur=36284,Fr=36285,Br=36286,md=3200,gd=3201,cl=0,vd=1,Yn="",Qe="srgb",hs="srgb-linear",Uo="linear",pe="srgb",Ii=7680,Bl=519,xd=512,yd=513,Md=514,jh=515,Sd=516,bd=517,wd=518,_d=519,Or=35044,Ol="300 es",Xn=2e3,Fo=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ca=Math.PI/180,Gr=180/Math.PI;function $n(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[s&255]+Oe[s>>8&255]+Oe[s>>16&255]+Oe[s>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function Td(s,t){return(s%t+t)%t}function ha(s,t,e){return(1-e)*s+e*t}function Rn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ge(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class rt{constructor(t=0,e=0){rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qt{constructor(t,e,n,i,o,r,a,l,c){Qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],p=i[3],m=i[6],x=i[1],S=i[4],M=i[7],I=i[2],T=i[5],C=i[8];return o[0]=r*v+a*x+l*I,o[3]=r*p+a*S+l*T,o[6]=r*m+a*M+l*C,o[1]=c*v+h*x+u*I,o[4]=c*p+h*S+u*T,o[7]=c*m+h*M+u*C,o[2]=f*v+d*x+g*I,o[5]=f*p+d*S+g*T,o[8]=f*m+d*M+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,f=a*l-h*o,d=c*o-r*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*r)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*o-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ua.makeScale(t,e)),this}rotate(t){return this.premultiply(ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ua=new Qt;function Zh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Bo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ed(){const s=Bo("canvas");return s.style.display="block",s}const Gl={};function xi(s){s in Gl||(Gl[s]=!0,console.warn(s))}function Ad(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Cd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Hl=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){const s={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===pe&&(i.r=qn(i.r),i.g=qn(i.g),i.b=qn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===pe&&(i.r=os(i.r),i.g=os(i.g),i.b=os(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yn?Uo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[hs]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Hl,fromXYZ:Vl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),s}const oe=Pd();function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Di;class Ld{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=Bo("canvas")),Di.width=t.width,Di.height=t.height;const n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=qn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qn(e[n]/255)*255):e[n]=qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Id=0;class hl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(da(i[r].image)):o.push(da(i[r]))}else o=da(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function da(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ld.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dd=0;class Ve extends fs{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Tn,i=Tn,o=Ln,r=bi,a=vn,l=Dn,c=Ve.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=$n(),this.name="",this.source=new hl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Oh;Ve.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,i=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,M=(d+1)/2,I=(m+1)/2,T=(h+f)/4,C=(u+v)/4,E=(g+p)/4;return S>M&&S>I?S<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(S),i=T/n,o=C/n):M>I?M<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(M),n=T/i,o=E/i):I<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(I),n=C/o,i=E/o),this.set(n,i,o,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nd extends fs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new hl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends Nd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jh extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class kd extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ps{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=o[r+0],d=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let p=1-a;const m=l*f+c*d+h*g+u*v,x=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const I=Math.sqrt(S),T=Math.atan2(I,m*x);p=Math.sin(p*T)/I,a=Math.sin(a*T)/I}const M=a*x;if(l=l*p+f*M,c=c*p+d*M,h=h*p+g*M,u=u*p+v*M,p===1-a){const I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],f=o[r+1],d=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-a*d,t[e+2]=c*g+h*d+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),f=l(n/2),d=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(o-c)*d,this._z=(r-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(o+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(o-c)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(r-i)/d,this._x=(o+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fa=new D,Wl=new ps;class Ci{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Mn):Mn.fromBufferAttribute(o,r),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),Xs.subVectors(this.max,xs),Ni.subVectors(t.a,xs),ki.subVectors(t.b,xs),zi.subVectors(t.c,xs),Jn.subVectors(ki,Ni),Qn.subVectors(zi,ki),ui.subVectors(Ni,zi);let e=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-ui.z,ui.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,ui.z,0,-ui.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-ui.y,ui.x,0];return!pa(e,Ni,ki,zi,Xs)||(e=[1,0,0,0,1,0,0,0,1],!pa(e,Ni,ki,zi,Xs))?!1:($s.crossVectors(Jn,Qn),e=[$s.x,$s.y,$s.z],pa(e,Ni,ki,zi,Xs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new D,new D,new D,new D,new D,new D,new D,new D],Mn=new D,Ys=new Ci,Ni=new D,ki=new D,zi=new D,Jn=new D,Qn=new D,ui=new D,xs=new D,Xs=new D,$s=new D,di=new D;function pa(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){di.fromArray(s,o);const a=i.x*Math.abs(di.x)+i.y*Math.abs(di.y)+i.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const zd=new Ci,ys=new D,ma=new D;class Ri{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ys,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(ma)),this.expandByPoint(ys.copy(t.center).sub(ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new D,ga=new D,qs=new D,ti=new D,va=new D,Ks=new D,xa=new D;class ul{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ga.copy(t).add(e).multiplyScalar(.5),qs.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(ga);const o=t.distanceTo(e)*.5,r=-this.direction.dot(qs),a=ti.dot(this.direction),l=-ti.dot(qs),c=ti.lengthSq(),h=Math.abs(1-r*r);let u,f,d,g;if(h>0)if(u=r*l-a,f=r*a-l,g=o*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+r*f+2*a)+f*(r*u+f+2*l)+c}else f=o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f=-o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-o,-l),o),d=f*(f+2*l)+c):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-l),o),d=-u*u+f*(f+2*l)+c);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ga).addScaledVector(qs,f),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,o){va.subVectors(e,t),Ks.subVectors(n,t),xa.crossVectors(va,Ks);let r=this.direction.dot(xa),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ti.subVectors(this.origin,t);const l=a*this.direction.dot(Ks.crossVectors(ti,Ks));if(l<0)return null;const c=a*this.direction.dot(va.cross(ti));if(c<0||l+c>r)return null;const h=-a*ti.dot(xa);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,n,i,o,r,a,l,c,h,u,f,d,g,v,p){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,u,f,d,g,v,p)}set(t,e,n,i,o,r,a,l,c,h,u,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ui.setFromMatrixColumn(t,0).length(),o=1/Ui.setFromMatrixColumn(t,1).length(),r=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*h,d=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-d,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=d*a-g,e[6]=v+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-r*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*h,e[9]=v-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*l,d=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=r*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Fd)}lookAt(t,e,n){const i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ei.crossVectors(n,nn),ei.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ei.crossVectors(n,nn)),ei.normalize(),js.crossVectors(nn,ei),i[0]=ei.x,i[4]=js.x,i[8]=nn.x,i[1]=ei.y,i[5]=js.y,i[9]=nn.y,i[2]=ei.z,i[6]=js.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],S=n[7],M=n[11],I=n[15],T=i[0],C=i[4],E=i[8],b=i[12],y=i[1],A=i[5],N=i[9],z=i[13],U=i[2],O=i[6],G=i[10],q=i[14],B=i[3],K=i[7],ht=i[11],gt=i[15];return o[0]=r*T+a*y+l*U+c*B,o[4]=r*C+a*A+l*O+c*K,o[8]=r*E+a*N+l*G+c*ht,o[12]=r*b+a*z+l*q+c*gt,o[1]=h*T+u*y+f*U+d*B,o[5]=h*C+u*A+f*O+d*K,o[9]=h*E+u*N+f*G+d*ht,o[13]=h*b+u*z+f*q+d*gt,o[2]=g*T+v*y+p*U+m*B,o[6]=g*C+v*A+p*O+m*K,o[10]=g*E+v*N+p*G+m*ht,o[14]=g*b+v*z+p*q+m*gt,o[3]=x*T+S*y+M*U+I*B,o[7]=x*C+S*A+M*O+I*K,o[11]=x*E+S*N+M*G+I*ht,o[15]=x*b+S*z+M*q+I*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+o*l*u-i*c*u-o*a*f+n*c*f+i*a*d-n*l*d)+v*(+e*l*d-e*c*f+o*r*f-i*r*d+i*c*h-o*l*h)+p*(+e*c*u-e*a*d-o*r*u+n*r*d+o*a*h-n*c*h)+m*(-i*a*h-e*l*u+e*a*f+i*r*u-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=u*p*c-v*f*c+v*l*d-a*p*d-u*l*m+a*f*m,S=g*f*c-h*p*c-g*l*d+r*p*d+h*l*m-r*f*m,M=h*v*c-g*u*c+g*a*d-r*v*d-h*a*m+r*u*m,I=g*u*l-h*v*l-g*a*f+r*v*f+h*a*p-r*u*p,T=e*x+n*S+i*M+o*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=x*C,t[1]=(v*f*o-u*p*o-v*i*d+n*p*d+u*i*m-n*f*m)*C,t[2]=(a*p*o-v*l*o+v*i*c-n*p*c-a*i*m+n*l*m)*C,t[3]=(u*l*o-a*f*o-u*i*c+n*f*c+a*i*d-n*l*d)*C,t[4]=S*C,t[5]=(h*p*o-g*f*o+g*i*d-e*p*d-h*i*m+e*f*m)*C,t[6]=(g*l*o-r*p*o-g*i*c+e*p*c+r*i*m-e*l*m)*C,t[7]=(r*f*o-h*l*o+h*i*c-e*f*c-r*i*d+e*l*d)*C,t[8]=M*C,t[9]=(g*u*o-h*v*o-g*n*d+e*v*d+h*n*m-e*u*m)*C,t[10]=(r*v*o-g*a*o+g*n*c-e*v*c-r*n*m+e*a*m)*C,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*d-e*a*d)*C,t[12]=I*C,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*p+e*u*p)*C,t[14]=(g*a*i-r*v*i-g*n*l+e*v*l+r*n*p-e*a*p)*C,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,f=o*c,d=o*h,g=o*u,v=r*h,p=r*u,m=a*u,x=l*c,S=l*h,M=l*u,I=n.x,T=n.y,C=n.z;return i[0]=(1-(v+m))*I,i[1]=(d+M)*I,i[2]=(g-S)*I,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(f+m))*T,i[6]=(p+x)*T,i[7]=0,i[8]=(g+S)*C,i[9]=(p-x)*C,i[10]=(1-(f+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=Ui.set(i[0],i[1],i[2]).length();const r=Ui.set(i[4],i[5],i[6]).length(),a=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],Sn.copy(this);const c=1/o,h=1/r,u=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Xn){const l=this.elements,c=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,g;if(a===Xn)d=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Fo)d=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Xn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(r-o),f=(e+t)*c,d=(n+i)*h;let g,v;if(a===Xn)g=(r+o)*u,v=-2*u;else if(a===Fo)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ui=new D,Sn=new ae,Ud=new D(0,0,0),Fd=new D(1,1,1),ei=new D,js=new D,nn=new D,Yl=new ae,Xl=new ps;class rn{constructor(t=0,e=0,n=0,i=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Qh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bd=0;const $l=new D,Fi=new ps,On=new ae,Zs=new D,Ms=new D,Od=new D,Gd=new ps,ql=new D(1,0,0),Kl=new D(0,1,0),jl=new D(0,0,1),Zl={type:"added"},Hd={type:"removed"},Bi={type:"childadded",child:null},ya={type:"childremoved",child:null};class Ae extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new D,e=new rn,n=new ps,i=new D(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new Qt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Kl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return $l.copy(t).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Kl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zs.copy(t):Zs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ms,Zs,this.up):On.lookAt(Zs,Ms,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(On),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hd),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zl),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ae.DEFAULT_UP=new D(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new D,Gn=new D,Ma=new D,Hn=new D,Oi=new D,Gi=new D,Jl=new D,Sa=new D,ba=new D,wa=new D,_a=new _e,Ta=new _e,Ea=new _e;class mn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),bn.subVectors(t,e),i.cross(bn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){bn.subVectors(i,e),Gn.subVectors(n,e),Ma.subVectors(t,e);const r=bn.dot(bn),a=bn.dot(Gn),l=bn.dot(Ma),c=Gn.dot(Gn),h=Gn.dot(Ma),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,g=(r*h-a*l)*f;return o.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Hn.x),l.addScaledVector(r,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return _a.setScalar(0),Ta.setScalar(0),Ea.setScalar(0),_a.fromBufferAttribute(t,e),Ta.fromBufferAttribute(t,n),Ea.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(_a,o.x),r.addScaledVector(Ta,o.y),r.addScaledVector(Ea,o.z),r}static isFrontFacing(t,e,n,i){return bn.subVectors(n,e),Gn.subVectors(t,e),bn.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),bn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Oi.subVectors(i,n),Gi.subVectors(o,n),Sa.subVectors(t,n);const l=Oi.dot(Sa),c=Gi.dot(Sa);if(l<=0&&c<=0)return e.copy(n);ba.subVectors(t,i);const h=Oi.dot(ba),u=Gi.dot(ba);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Oi,r);wa.subVectors(t,o);const d=Oi.dot(wa),g=Gi.dot(wa);if(g>=0&&d<=g)return e.copy(o);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Gi,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Jl.subVectors(o,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Jl,a);const m=1/(p+v+f);return r=v*m,a=f*m,e.copy(n).addScaledVector(Oi,r).addScaledVector(Gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Aa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Td(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Aa(r,o,t+1/3),this.g=Aa(r,o,t),this.b=Aa(r,o,t-1/3)}return oe.toWorkingColorSpace(this,i),this}setStyle(t,e=Qe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){const n=tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return oe.fromWorkingColorSpace(Ge.copy(this),t),Math.round(ne(Ge.r*255,0,255))*65536+Math.round(ne(Ge.g*255,0,255))*256+Math.round(ne(Ge.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ge.copy(this),e);const n=Ge.r,i=Ge.g,o=Ge.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Qe){oe.fromWorkingColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,i=Ge.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(Js);const n=ha(ni.h,Js.h,e),i=ha(ni.s,Js.s,e),o=ha(ni.l,Js.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new dt;dt.NAMES=tu;let Vd=0;class Zn extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=is,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tr,this.blendDst=er,this.blendEquation=_n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tr&&(n.blendSrc=this.blendSrc),this.blendDst!==er&&(n.blendDst=this.blendDst),this.blendEquation!==_n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class He extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new D,Qs=new rt;let Wd=0;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Or,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qs.fromBufferAttribute(this,e),Qs.applyMatrix3(t),this.setXY(e,Qs.x,Qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),o=ge(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Or&&(t.usage=this.usage),t}}class eu extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nu extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yd=0;const hn=new ae,Ca=new Ae,Hi=new D,sn=new Ci,Ss=new Ci,ke=new D;class ye extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?nu:eu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Qt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return Ca.lookAt(t),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];sn.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(sn.min,Ss.min),sn.expandByPoint(ke),ke.addVectors(sn.max,Ss.max),sn.expandByPoint(ke)):(sn.expandByPoint(Ss.min),sn.expandByPoint(Ss.max))}sn.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)ke.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ke.fromBufferAttribute(a,c),l&&(Hi.fromBufferAttribute(t,c),ke.add(Hi)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new D,l[E]=new D;const c=new D,h=new D,u=new D,f=new rt,d=new rt,g=new rt,v=new D,p=new D;function m(E,b,y){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(o,E),d.fromBufferAttribute(o,b),g.fromBufferAttribute(o,y),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[E].add(v),a[b].add(v),a[y].add(v),l[E].add(p),l[b].add(p),l[y].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let E=0,b=x.length;E<b;++E){const y=x[E],A=y.start,N=y.count;for(let z=A,U=A+N;z<U;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new D,M=new D,I=new D,T=new D;function C(E){I.fromBufferAttribute(i,E),T.copy(I);const b=a[E];S.copy(b),S.sub(I.multiplyScalar(I.dot(b))).normalize(),M.crossVectors(T,b);const A=M.dot(l[E])<0?-1:1;r.setXYZW(E,S.x,S.y,S.z,A)}for(let E=0,b=x.length;E<b;++E){const y=x[E],A=y.start,N=y.count;for(let z=A,U=A+N;z<U;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new D,o=new D,r=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ql=new ae,fi=new ul,to=new Ri,tc=new D,eo=new D,no=new D,io=new D,Ra=new D,so=new D,ec=new D,oo=new D;class X extends Ae{constructor(t=new ye,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){so.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(Ra.fromBufferAttribute(u,t),r?so.addScaledVector(Ra,h):so.addScaledVector(Ra.sub(e),h))}e.add(so)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(o),fi.copy(t.ray).recast(t.near),!(to.containsPoint(fi.origin)===!1&&(fi.intersectSphere(to,tc)===null||fi.origin.distanceToSquared(tc)>(t.far-t.near)**2))&&(Ql.copy(o).invert(),fi.copy(t.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,f=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=r[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,I=S;M<I;M+=3){const T=a.getX(M),C=a.getX(M+1),E=a.getX(M+2);i=ao(this,m,t,n,c,h,u,T,C,E),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);i=ao(this,r,t,n,c,h,u,x,S,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=r[p.materialIndex],x=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,I=S;M<I;M+=3){const T=M,C=M+1,E=M+2;i=ao(this,m,t,n,c,h,u,T,C,E),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const x=p,S=p+1,M=p+2;i=ao(this,r,t,n,c,h,u,x,S,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function Xd(s,t,e,n,i,o,r,a){let l;if(t.side===Ke?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===ri,a),l===null)return null;oo.copy(a),oo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(oo);return c<e.near||c>e.far?null:{distance:c,point:oo.clone(),object:s}}function ao(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,eo),s.getVertexPosition(l,no),s.getVertexPosition(c,io);const h=Xd(s,t,e,n,eo,no,io,ec);if(h){const u=new D;mn.getBarycoord(ec,eo,no,io,u),i&&(h.uv=mn.getInterpolatedAttribute(i,a,l,c,u,new rt)),o&&(h.uv1=mn.getInterpolatedAttribute(o,a,l,c,u,new rt)),r&&(h.normal=mn.getInterpolatedAttribute(r,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};mn.getNormal(eo,no,io,f.normal),h.face=f,h.barycoord=u}return h}class Gt extends ye{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(v,p,m,x,S,M,I,T,C,E,b){const y=M/C,A=I/E,N=M/2,z=I/2,U=T/2,O=C+1,G=E+1;let q=0,B=0;const K=new D;for(let ht=0;ht<G;ht++){const gt=ht*A-z;for(let At=0;At<O;At++){const Nt=At*y-N;K[v]=Nt*x,K[p]=gt*S,K[m]=U,c.push(K.x,K.y,K.z),K[v]=0,K[p]=0,K[m]=T>0?1:-1,h.push(K.x,K.y,K.z),u.push(At/C),u.push(1-ht/E),q+=1}}for(let ht=0;ht<E;ht++)for(let gt=0;gt<C;gt++){const At=f+gt+O*ht,Nt=f+gt+O*(ht+1),et=f+(gt+1)+O*(ht+1),mt=f+(gt+1)+O*ht;l.push(At,Nt,mt),l.push(Nt,et,mt),B+=6}a.addGroup(d,B,b),d+=B,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function us(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $e(s){const t={};for(let e=0;e<s.length;e++){const n=us(s[e]);for(const i in n)t[i]=n[i]}return t}function $d(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function iu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Pn={clone:us,merge:$e};var qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class le extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class su extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ii=new D,nc=new rt,ic=new rt;class fn extends su{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,nc,ic),e.subVectors(ic,nc)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ca*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Wi=1;class jd extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new fn(Vi,Wi,t,e);i.layers=this.layers,this.add(i);const o=new fn(Vi,Wi,t,e);o.layers=this.layers,this.add(o);const r=new fn(Vi,Wi,t,e);r.layers=this.layers,this.add(r);const a=new fn(Vi,Wi,t,e);a.layers=this.layers,this.add(a);const l=new fn(Vi,Wi,t,e);l.layers=this.layers,this.add(l);const c=new fn(Vi,Wi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ou extends Ve{constructor(t,e,n,i,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ls,super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zd extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ou(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Gt(5,5,5),o=new le({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Fe});o.uniforms.tEquirect.value=e;const r=new X(i,o),a=e.minFilter;return e.minFilter===bi&&(e.minFilter=Ln),new jd(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class ve extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jd={type:"move"};class Pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class dl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new dt(t),this.near=e,this.far=n}clone(){return new dl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sc extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Or,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new D;class Oo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ge(e,this.array),n=ge(n,this.array),i=ge(i,this.array),o=ge(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Oo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class pn extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Yi;const bs=new D,Xi=new D,$i=new D,qi=new rt,ws=new rt,au=new ae,ro=new D,_s=new D,lo=new D,oc=new rt,La=new rt,ac=new rt;class an extends Ae{constructor(t=new pn){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qd(e,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new Oo(n,3,0,!1)),Yi.setAttribute("uv",new Oo(n,2,3,!1))}this.geometry=Yi,this.material=t,this.center=new rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xi.setFromMatrixScale(this.matrixWorld),au.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$i.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xi.multiplyScalar(-$i.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;co(ro.set(-.5,-.5,0),$i,r,Xi,i,o),co(_s.set(.5,-.5,0),$i,r,Xi,i,o),co(lo.set(.5,.5,0),$i,r,Xi,i,o),oc.set(0,0),La.set(1,0),ac.set(1,1);let a=t.ray.intersectTriangle(ro,_s,lo,!1,bs);if(a===null&&(co(_s.set(-.5,.5,0),$i,r,Xi,i,o),La.set(0,1),a=t.ray.intersectTriangle(ro,lo,_s,!1,bs),a===null))return;const l=t.ray.origin.distanceTo(bs);l<t.near||l>t.far||e.push({distance:l,point:bs.clone(),uv:mn.getInterpolation(bs,ro,_s,lo,oc,La,ac,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function co(s,t,e,n,i,o){qi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ws.x=o*qi.x-i*qi.y,ws.y=i*qi.x+o*qi.y):ws.copy(qi),s.copy(t),s.x+=ws.x,s.y+=ws.y,s.applyMatrix4(au)}class fl extends Ve{constructor(t=null,e=1,n=1,i,o,r,a,l,c=je,h=je,u,f){super(null,r,a,l,c,h,i,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rc extends Ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ki=new ae,lc=new ae,ho=[],cc=new Ci,tf=new ae,Ts=new X,Es=new Ri;class qe extends X{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),cc.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(cc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Es.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Es)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),t.ray.intersectsSphere(Es)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,Ki),lc.multiplyMatrices(n,Ki),Ts.matrixWorld=lc,Ts.raycast(t,ho);for(let r=0,a=ho.length;r<a;r++){const l=ho[r];l.instanceId=o,l.object=this,e.push(l)}ho.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new fl(new Float32Array(i*this.count),i,this.count,ol,In));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ia=new D,ef=new D,nf=new Qt;class yi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ia.subVectors(n,e).cross(ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||nf.getNormalMatrix(t),i=this.coplanarPoint(Ia).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Ri,uo=new D;class pl{constructor(t=new yi,e=new yi,n=new yi,i=new yi,o=new yi,r=new yi){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],p=i[11],m=i[12],x=i[13],S=i[14],M=i[15];if(n[0].setComponents(l-o,f-c,p-d,M-m).normalize(),n[1].setComponents(l+o,f+c,p+d,M+m).normalize(),n[2].setComponents(l+r,f+h,p+g,M+x).normalize(),n[3].setComponents(l-r,f-h,p-g,M-x).normalize(),n[4].setComponents(l-a,f-u,p-v,M-S).normalize(),e===Xn)n[5].setComponents(l+a,f+u,p+v,M+S).normalize();else if(e===Fo)n[5].setComponents(a,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(uo.x=i.normal.x>0?t.max.x:t.min.x,uo.y=i.normal.y>0?t.max.y:t.min.y,uo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Is extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Go=new D,Ho=new D,hc=new ae,As=new ul,fo=new Ri,Da=new D,uc=new D;class Vo extends Ae{constructor(t=new ye,e=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,o=e.count;i<o;i++)Go.fromBufferAttribute(e,i-1),Ho.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Go.distanceTo(Ho);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=o,t.ray.intersectsSphere(fo)===!1)return;hc.copy(i).invert(),As.copy(t.ray).applyMatrix4(hc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=d,p=g-1;v<p;v+=c){const m=h.getX(v),x=h.getX(v+1),S=po(this,t,As,l,m,x,v);S&&e.push(S)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(d),m=po(this,t,As,l,v,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let v=d,p=g-1;v<p;v+=c){const m=po(this,t,As,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){const v=po(this,t,As,l,g-1,d,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function po(s,t,e,n,i,o,r){const a=s.geometry.attributes.position;if(Go.fromBufferAttribute(a,i),Ho.fromBufferAttribute(a,o),e.distanceSqToSegment(Go,Ho,Da,uc)>n)return;Da.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Da);if(!(c<t.near||c>t.far))return{distance:c,point:uc.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const dc=new D,fc=new D;class ru extends Vo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,o=e.count;i<o;i+=2)dc.fromBufferAttribute(e,i),fc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dc.distanceTo(fc);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sf extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pc=new ae,Hr=new ul,mo=new Ri,go=new D;class of extends Ae{constructor(t=new ye,e=new sf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(i),mo.radius+=o,t.ray.intersectsSphere(mo)===!1)return;pc.copy(i).invert(),Hr.copy(t.ray).applyMatrix4(pc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=f,v=d;g<v;g++){const p=c.getX(g);go.fromBufferAttribute(u,p),mc(go,p,l,i,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=f,v=d;g<v;g++)go.fromBufferAttribute(u,g),mc(go,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function mc(s,t,e,n,i,o,r){const a=Hr.distanceSqToPoint(s);if(a<e){const l=new D;Hr.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class lu extends Ve{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ml extends Ve{constructor(t,e,n,i,o,r,a,l,c,h=ss){if(h!==ss&&h!==Ei)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=_i),n===void 0&&h===Ei&&(n=Ti),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],f=n[i+1]-h,d=(r-h)/f;return(i+d)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new rt:new D);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,i=[],o=[],r=[],a=new D,l=new ae;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new D)}o[0]=new D,r[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ne(i[d-1].dot(i[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,g))}r[d].crossVectors(i[d],o[d])}if(e===!0){let d=Math.acos(ne(o[0].dot(o[t]),-1,1));d/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class gl extends kn{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class af extends gl{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function vl(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let f=(r-o)/c-(a-o)/(c+h)+(a-r)/h,d=(a-r)/h-(l-r)/(h+u)+(l-a)/u;f*=h,d*=h,i(r,a,f,d)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const vo=new D,Na=new vl,ka=new vl,za=new vl;class rf extends kn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(vo.subVectors(i[0],i[1]).add(i[0]),c=vo);const u=i[a%o],f=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(vo.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=vo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Na.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,p),ka.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,p),za.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Na.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ka.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),za.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Na.calc(l),ka.calc(l),za.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gc(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function lf(s,t){const e=1-s;return e*e*t}function cf(s,t){return 2*(1-s)*s*t}function hf(s,t){return s*s*t}function Ds(s,t,e,n){return lf(s,t)+cf(s,e)+hf(s,n)}function uf(s,t){const e=1-s;return e*e*e*t}function df(s,t){const e=1-s;return 3*e*e*s*t}function ff(s,t){return 3*(1-s)*s*s*t}function pf(s,t){return s*s*s*t}function Ns(s,t,e,n,i){return uf(s,t)+df(s,e)+ff(s,n)+pf(s,i)}class cu extends kn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ns(t,i.x,o.x,r.x,a.x),Ns(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mf extends kn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ns(t,i.x,o.x,r.x,a.x),Ns(t,i.y,o.y,r.y,a.y),Ns(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hu extends kn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gf extends kn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uu extends kn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Ds(t,i.x,o.x,r.x),Ds(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vf extends kn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Ds(t,i.x,o.x,r.x),Ds(t,i.y,o.y,r.y),Ds(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(gc(a,l.x,c.x,h.x,u.x),gc(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new rt().fromArray(i))}return this}}var Vr=Object.freeze({__proto__:null,ArcCurve:af,CatmullRomCurve3:rf,CubicBezierCurve:cu,CubicBezierCurve3:mf,EllipseCurve:gl,LineCurve:hu,LineCurve3:gf,QuadraticBezierCurve:uu,QuadraticBezierCurve3:vf,SplineCurve:du});class xf extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vr[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Vr[i.type]().fromJSON(i))}return this}}class vc extends xf{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hu(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new uu(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new cu(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new du(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,o,r,a,l),this}absellipse(t,e,n,i,o,r,a,l){const c=new gl(t,e,n,i,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xl extends ye{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ne(i,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new D,f=new rt,d=new D,g=new D,v=new D;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=e;x++){const S=n+x*h*i,M=Math.sin(S),I=Math.cos(S);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*I,r.push(u.x,u.y,u.z),f.x=x/e,f.y=T/(t.length-1),a.push(f.x,f.y);const C=l[3*T+0]*M,E=l[3*T+1],b=l[3*T+0]*I;c.push(C,E,b)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){const M=S+x*t.length,I=M,T=M+t.length,C=M+t.length+1,E=M+1;o.push(I,T,E),o.push(C,E,T)}this.setIndex(o),this.setAttribute("position",new ie(r,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.points,t.segments,t.phiStart,t.phiLength)}}class Wo extends ye{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new D,h=new rt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Te extends ye{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;x(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(d,2));function x(){const M=new D,I=new D;let T=0;const C=(e-t)/n;for(let E=0;E<=o;E++){const b=[],y=E/o,A=y*(e-t)+t;for(let N=0;N<=i;N++){const z=N/i,U=z*l+a,O=Math.sin(U),G=Math.cos(U);I.x=A*O,I.y=-y*n+p,I.z=A*G,u.push(I.x,I.y,I.z),M.set(O,C,G).normalize(),f.push(M.x,M.y,M.z),d.push(z,1-y),b.push(g++)}v.push(b)}for(let E=0;E<i;E++)for(let b=0;b<o;b++){const y=v[b][E],A=v[b+1][E],N=v[b+1][E+1],z=v[b][E+1];(t>0||b!==0)&&(h.push(y,A,z),T+=3),(e>0||b!==o-1)&&(h.push(A,N,z),T+=3)}c.addGroup(m,T,0),m+=T}function S(M){const I=g,T=new rt,C=new D;let E=0;const b=M===!0?t:e,y=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),g++;const A=g;for(let N=0;N<=i;N++){const U=N/i*l+a,O=Math.cos(U),G=Math.sin(U);C.x=b*G,C.y=p*y,C.z=b*O,u.push(C.x,C.y,C.z),f.push(0,y,0),T.x=O*.5+.5,T.y=G*.5*y+.5,d.push(T.x,T.y),g++}for(let N=0;N<i;N++){const z=I+N,U=A+N;M===!0?h.push(U,U+1,z):h.push(U+1,U,z),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ks extends Te{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new ks(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jo extends ye{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(o.slice(),3)),this.setAttribute("uv",new ie(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const S=new D,M=new D,I=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],S),d(e[T+1],M),d(e[T+2],I),l(S,M,I,x)}function l(x,S,M,I){const T=I+1,C=[];for(let E=0;E<=T;E++){C[E]=[];const b=x.clone().lerp(M,E/T),y=S.clone().lerp(M,E/T),A=T-E;for(let N=0;N<=A;N++)N===0&&E===T?C[E][N]=b:C[E][N]=b.clone().lerp(y,N/A)}for(let E=0;E<T;E++)for(let b=0;b<2*(T-E)-1;b++){const y=Math.floor(b/2);b%2===0?(f(C[E][y+1]),f(C[E+1][y]),f(C[E][y])):(f(C[E][y+1]),f(C[E+1][y+1]),f(C[E+1][y]))}}function c(x){const S=new D;for(let M=0;M<o.length;M+=3)S.x=o[M+0],S.y=o[M+1],S.z=o[M+2],S.normalize().multiplyScalar(x),o[M+0]=S.x,o[M+1]=S.y,o[M+2]=S.z}function h(){const x=new D;for(let S=0;S<o.length;S+=3){x.x=o[S+0],x.y=o[S+1],x.z=o[S+2];const M=p(x)/2/Math.PI+.5,I=m(x)/Math.PI+.5;r.push(M,1-I)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const S=r[x+0],M=r[x+2],I=r[x+4],T=Math.max(S,M,I),C=Math.min(S,M,I);T>.9&&C<.1&&(S<.2&&(r[x+0]+=1),M<.2&&(r[x+2]+=1),I<.2&&(r[x+4]+=1))}}function f(x){o.push(x.x,x.y,x.z)}function d(x,S){const M=x*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function g(){const x=new D,S=new D,M=new D,I=new D,T=new rt,C=new rt,E=new rt;for(let b=0,y=0;b<o.length;b+=9,y+=6){x.set(o[b+0],o[b+1],o[b+2]),S.set(o[b+3],o[b+4],o[b+5]),M.set(o[b+6],o[b+7],o[b+8]),T.set(r[y+0],r[y+1]),C.set(r[y+2],r[y+3]),E.set(r[y+4],r[y+5]),I.copy(x).add(S).add(M).divideScalar(3);const A=p(I);v(T,y+0,x,A),v(C,y+2,S,A),v(E,y+4,M,A)}}function v(x,S,M,I){I<0&&x.x===1&&(r[S]=x.x-1),M.x===0&&M.z===0&&(r[S]=I/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jo(t.vertices,t.indices,t.radius,t.details)}}class wi extends vc{constructor(t){super(t),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new vc().fromJSON(i))}return this}}class yf{static triangulate(t,e,n=2){const i=e&&e.length,o=i?e[0]*n:t.length;let r=fu(t,0,o,n,!0);const a=[];if(!r||r.next===r.prev)return a;let l,c,h,u,f,d,g;if(i&&(r=_f(t,e,r,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let v=n;v<o;v+=n)f=t[v],d=t[v+1],f<l&&(l=f),d<c&&(c=d),f>h&&(h=f),d>u&&(u=d);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Fs(r,a,n,l,c,g,0),a}}function fu(s,t,e,n,i){let o,r;if(i===kf(s,t,e,n)>0)for(o=t;o<e;o+=n)r=xc(o,s[o],s[o+1],r);else for(o=e-n;o>=t;o-=n)r=xc(o,s[o],s[o+1],r);return r&&Zo(r,r.next)&&(Os(r),r=r.next),r}function Ai(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Zo(e,e.next)||Se(e.prev,e,e.next)===0)){if(Os(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fs(s,t,e,n,i,o,r){if(!s)return;!r&&o&&Rf(s,n,i,o);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?Sf(s,n,i,o):Mf(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Os(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=bf(Ai(s),t,e),Fs(s,t,e,n,i,o,2)):r===2&&wf(s,t,e,n,i,o):Fs(Ai(s),t,e,n,i,o,1);break}}}function Mf(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=i<o?i<r?i:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,f=i>o?i>r?i:r:o>r?o:r,d=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ts(i,a,o,l,r,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sf(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Se(i,o,r)>=0)return!1;const a=i.x,l=o.x,c=r.x,h=i.y,u=o.y,f=r.y,d=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,p=h>u?h>f?h:f:u>f?u:f,m=Wr(d,g,t,e,n),x=Wr(v,p,t,e,n);let S=s.prevZ,M=s.nextZ;for(;S&&S.z>=m&&M&&M.z<=x;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=p&&S!==i&&S!==r&&ts(a,h,l,u,c,f,S.x,S.y)&&Se(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&ts(a,h,l,u,c,f,M.x,M.y)&&Se(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=p&&S!==i&&S!==r&&ts(a,h,l,u,c,f,S.x,S.y)&&Se(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&ts(a,h,l,u,c,f,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bf(s,t,e){let n=s;do{const i=n.prev,o=n.next.next;!Zo(i,o)&&pu(i,n,n.next,o)&&Bs(i,o)&&Bs(o,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Os(n),Os(n.next),n=s=o),n=n.next}while(n!==s);return Ai(n)}function wf(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&If(r,a)){let l=mu(r,a);r=Ai(r,r.next),l=Ai(l,l.next),Fs(r,t,e,n,i,o,0),Fs(l,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function _f(s,t,e,n){const i=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:s.length,c=fu(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Lf(c));for(i.sort(Tf),o=0;o<i.length;o++)e=Ef(i[o],e);return e}function Tf(s,t){return s.x-t.x}function Ef(s,t){const e=Af(s,t);if(!e)return t;const n=mu(e,s);return Ai(n,n.next),Ai(e,e.next)}function Af(s,t){let e=t,n=-1/0,i;const o=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===o))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do o>=e.x&&e.x>=l&&o!==e.x&&ts(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Bs(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Cf(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Cf(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function Rf(s,t,e,n){let i=s;do i.z===0&&(i.z=Wr(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Pf(i)}function Pf(s){let t,e,n,i,o,r,a,l,c=1;do{for(e=s,s=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;e=n}o.nextZ=null,c*=2}while(r>1);return s}function Wr(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Lf(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ts(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function If(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Df(s,t)&&(Bs(s,t)&&Bs(t,s)&&Nf(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Zo(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Zo(s,t){return s.x===t.x&&s.y===t.y}function pu(s,t,e,n){const i=yo(Se(s,t,e)),o=yo(Se(s,t,n)),r=yo(Se(e,n,s)),a=yo(Se(e,n,t));return!!(i!==o&&r!==a||i===0&&xo(s,e,t)||o===0&&xo(s,n,t)||r===0&&xo(e,s,n)||a===0&&xo(e,t,n))}function xo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function yo(s){return s>0?1:s<0?-1:0}function Df(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&pu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Bs(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function Nf(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function mu(s,t){const e=new Yr(s.i,s.x,s.y),n=new Yr(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function xc(s,t,e,n){const i=new Yr(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Os(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Yr(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kf(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class oi{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return oi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];yc(t),Mc(n,t);let r=t.length;e.forEach(yc);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Mc(n,e[l]);const a=yf.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function yc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Mc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class as extends ye{constructor(t=new wi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new ie(i,3)),this.setAttribute("uv",new ie(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:zf;let S,M=!1,I,T,C,E;m&&(S=m.getSpacedPoints(h),M=!0,f=!1,I=m.computeFrenetFrames(h,!1),T=new D,C=new D,E=new D),f||(p=0,d=0,g=0,v=0);const b=a.extractPoints(c);let y=b.shape;const A=b.holes;if(!oi.isClockWise(y)){y=y.reverse();for(let pt=0,R=A.length;pt<R;pt++){const w=A[pt];oi.isClockWise(w)&&(A[pt]=w.reverse())}}const z=oi.triangulateShape(y,A),U=y;for(let pt=0,R=A.length;pt<R;pt++){const w=A[pt];y=y.concat(w)}function O(pt,R,w){return R||console.error("THREE.ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(R,w)}const G=y.length,q=z.length;function B(pt,R,w){let Z,V,nt;const j=pt.x-R.x,vt=pt.y-R.y,ct=w.x-pt.x,P=w.y-pt.y,_=j*j+vt*vt,H=j*P-vt*ct;if(Math.abs(H)>Number.EPSILON){const it=Math.sqrt(_),lt=Math.sqrt(ct*ct+P*P),at=R.x-vt/it,Dt=R.y+j/it,wt=w.x-P/lt,k=w.y+ct/lt,st=((wt-at)*P-(k-Dt)*ct)/(j*P-vt*ct);Z=at+j*st-pt.x,V=Dt+vt*st-pt.y;const Y=Z*Z+V*V;if(Y<=2)return new rt(Z,V);nt=Math.sqrt(Y/2)}else{let it=!1;j>Number.EPSILON?ct>Number.EPSILON&&(it=!0):j<-Number.EPSILON?ct<-Number.EPSILON&&(it=!0):Math.sign(vt)===Math.sign(P)&&(it=!0),it?(Z=-vt,V=j,nt=Math.sqrt(_)):(Z=j,V=vt,nt=Math.sqrt(_/2))}return new rt(Z/nt,V/nt)}const K=[];for(let pt=0,R=U.length,w=R-1,Z=pt+1;pt<R;pt++,w++,Z++)w===R&&(w=0),Z===R&&(Z=0),K[pt]=B(U[pt],U[w],U[Z]);const ht=[];let gt,At=K.concat();for(let pt=0,R=A.length;pt<R;pt++){const w=A[pt];gt=[];for(let Z=0,V=w.length,nt=V-1,j=Z+1;Z<V;Z++,nt++,j++)nt===V&&(nt=0),j===V&&(j=0),gt[Z]=B(w[Z],w[nt],w[j]);ht.push(gt),At=At.concat(gt)}for(let pt=0;pt<p;pt++){const R=pt/p,w=d*Math.cos(R*Math.PI/2),Z=g*Math.sin(R*Math.PI/2)+v;for(let V=0,nt=U.length;V<nt;V++){const j=O(U[V],K[V],Z);ut(j.x,j.y,-w)}for(let V=0,nt=A.length;V<nt;V++){const j=A[V];gt=ht[V];for(let vt=0,ct=j.length;vt<ct;vt++){const P=O(j[vt],gt[vt],Z);ut(P.x,P.y,-w)}}}const Nt=g+v;for(let pt=0;pt<G;pt++){const R=f?O(y[pt],At[pt],Nt):y[pt];M?(C.copy(I.normals[0]).multiplyScalar(R.x),T.copy(I.binormals[0]).multiplyScalar(R.y),E.copy(S[0]).add(C).add(T),ut(E.x,E.y,E.z)):ut(R.x,R.y,0)}for(let pt=1;pt<=h;pt++)for(let R=0;R<G;R++){const w=f?O(y[R],At[R],Nt):y[R];M?(C.copy(I.normals[pt]).multiplyScalar(w.x),T.copy(I.binormals[pt]).multiplyScalar(w.y),E.copy(S[pt]).add(C).add(T),ut(E.x,E.y,E.z)):ut(w.x,w.y,u/h*pt)}for(let pt=p-1;pt>=0;pt--){const R=pt/p,w=d*Math.cos(R*Math.PI/2),Z=g*Math.sin(R*Math.PI/2)+v;for(let V=0,nt=U.length;V<nt;V++){const j=O(U[V],K[V],Z);ut(j.x,j.y,u+w)}for(let V=0,nt=A.length;V<nt;V++){const j=A[V];gt=ht[V];for(let vt=0,ct=j.length;vt<ct;vt++){const P=O(j[vt],gt[vt],Z);M?ut(P.x,P.y+S[h-1].y,S[h-1].x+w):ut(P.x,P.y,u+w)}}}et(),mt();function et(){const pt=i.length/3;if(f){let R=0,w=G*R;for(let Z=0;Z<q;Z++){const V=z[Z];Et(V[2]+w,V[1]+w,V[0]+w)}R=h+p*2,w=G*R;for(let Z=0;Z<q;Z++){const V=z[Z];Et(V[0]+w,V[1]+w,V[2]+w)}}else{for(let R=0;R<q;R++){const w=z[R];Et(w[2],w[1],w[0])}for(let R=0;R<q;R++){const w=z[R];Et(w[0]+G*h,w[1]+G*h,w[2]+G*h)}}n.addGroup(pt,i.length/3-pt,0)}function mt(){const pt=i.length/3;let R=0;yt(U,R),R+=U.length;for(let w=0,Z=A.length;w<Z;w++){const V=A[w];yt(V,R),R+=V.length}n.addGroup(pt,i.length/3-pt,1)}function yt(pt,R){let w=pt.length;for(;--w>=0;){const Z=w;let V=w-1;V<0&&(V=pt.length-1);for(let nt=0,j=h+p*2;nt<j;nt++){const vt=G*nt,ct=G*(nt+1),P=R+Z+vt,_=R+V+vt,H=R+V+ct,it=R+Z+ct;Bt(P,_,H,it)}}}function ut(pt,R,w){l.push(pt),l.push(R),l.push(w)}function Et(pt,R,w){Tt(pt),Tt(R),Tt(w);const Z=i.length/3,V=x.generateTopUV(n,i,Z-3,Z-2,Z-1);Vt(V[0]),Vt(V[1]),Vt(V[2])}function Bt(pt,R,w,Z){Tt(pt),Tt(R),Tt(Z),Tt(R),Tt(w),Tt(Z);const V=i.length/3,nt=x.generateSideWallUV(n,i,V-6,V-3,V-2,V-1);Vt(nt[0]),Vt(nt[1]),Vt(nt[3]),Vt(nt[1]),Vt(nt[2]),Vt(nt[3])}function Tt(pt){i.push(l[pt*3+0]),i.push(l[pt*3+1]),i.push(l[pt*3+2])}function Vt(pt){o.push(pt.x),o.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Uf(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Vr[i.type]().fromJSON(i)),new as(n,t.options)}}const zf={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(o,r),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],v=t[o*3],p=t[o*3+1],m=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new rt(r,1-l),new rt(c,1-u),new rt(f,1-g),new rt(v,1-m)]:[new rt(a,1-l),new rt(h,1-u),new rt(d,1-g),new rt(p,1-m)]}};function Uf(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Jo extends jo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jo(t.radius,t.detail)}}class un extends jo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new un(t.radius,t.detail)}}class li extends ye{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const x=m*f-r;for(let S=0;S<c;S++){const M=S*u-o;g.push(M,-x,0),v.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){const S=x+c*m,M=x+c*(m+1),I=x+1+c*(m+1),T=x+1+c*m;d.push(S,M,T),d.push(M,I,T)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new li(t.width,t.height,t.widthSegments,t.heightSegments)}}class ai extends ye{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new D,g=new rt;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){const m=o+p/n*r;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<i;v++){const p=v*(n+1);for(let m=0;m<n;m++){const x=m+p,S=x,M=x+n+1,I=x+n+2,T=x+1;a.push(S,M,T),a.push(M,I,T)}}this.setIndex(a),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yl extends ye{constructor(t=new wi([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ie(i,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(r,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;oi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const x=g[p];oi.isClockWise(x)===!0&&(g[p]=x.reverse())}const v=oi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const x=g[p];d=d.concat(x)}for(let p=0,m=d.length;p<m;p++){const x=d[p];i.push(x.x,x.y,0),o.push(0,0,1),r.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){const x=v[p],S=x[0]+u,M=x[1]+u,I=x[2]+u;n.push(S,M,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ff(e,t)}static fromJSON(t,e){const n=[];for(let i=0,o=t.shapes.length;i<o;i++){const r=e[t.shapes[i]];n.push(r)}return new yl(n,t.curveSegments)}}function Ff(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class we extends ye{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],S=m/n;let M=0;m===0&&r===0?M=.5/e:m===n&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){const T=I/e;u.x=-t*Math.cos(i+T*o)*Math.sin(r+S*a),u.y=t*Math.cos(r+S*a),u.z=t*Math.sin(i+T*o)*Math.sin(r+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(T+M,1-S),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const S=h[m][x+1],M=h[m][x],I=h[m+1][x],T=h[m+1][x+1];(m!==0||r>0)&&d.push(S,M,T),(m!==n-1||l<Math.PI)&&d.push(M,I,T)}this.setIndex(d),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ee extends ye{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const v=g/i*o,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const v=(i+1)*d+g-1,p=(i+1)*(d-1)+g-1,m=(i+1)*(d-1)+g,x=(i+1)*d+g;r.push(v,p,x),r.push(p,m,x)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Bf extends ye{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,i=new D,o=new D;if(t.index!==null){const r=t.attributes.position,a=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const u=l[c],f=u.start,d=u.count;for(let g=f,v=f+d;g<v;g+=3)for(let p=0;p<3;p++){const m=a.getX(g+p),x=a.getX(g+(p+1)%3);i.fromBufferAttribute(r,m),o.fromBufferAttribute(r,x),Sc(i,o,n)===!0&&(e.push(i.x,i.y,i.z),e.push(o.x,o.y,o.z))}}}else{const r=t.attributes.position;for(let a=0,l=r.count/3;a<l;a++)for(let c=0;c<3;c++){const h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(r,h),o.fromBufferAttribute(r,u),Sc(i,o,n)===!0&&(e.push(i.x,i.y,i.z),e.push(o.x,o.y,o.z))}}this.setAttribute("position",new ie(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function Sc(s,t,e){const n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}class Of extends le{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kt extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ze extends Kt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Gf extends Zn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Hf extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vf extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class gu extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wf extends gu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ua=new ae,bc=new D,wc=new D;class Yf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pl,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(bc),wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wc),e.updateMatrixWorld(),Ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ml extends su{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Xf extends Yf{constructor(){super(new Ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fa extends gu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Xf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $f extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class qf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_c(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=_c();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function _c(){return performance.now()}function Tc(s,t,e,n){const i=Kf(n);switch(e){case Wh:return s*t;case Xh:return s*t;case $h:return s*t*2;case ol:return s*t/i.components*i.byteLength;case al:return s*t/i.components*i.byteLength;case qh:return s*t*2/i.components*i.byteLength;case rl:return s*t*2/i.components*i.byteLength;case Yh:return s*t*3/i.components*i.byteLength;case vn:return s*t*4/i.components*i.byteLength;case ll:return s*t*4/i.components*i.byteLength;case Lo:case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Do:case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mr:case vr:return Math.max(s,16)*Math.max(t,8)/4;case pr:case gr:return Math.max(s,8)*Math.max(t,8)/2;case xr:case yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case br:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case wr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _r:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Tr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Er:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Cr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Lr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ir:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Nr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ko:case kr:case zr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Kh:case Ur:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Fr:case Br:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kf(s){switch(s){case Dn:case Gh:return{byteLength:1,components:1};case Us:case Hh:case xn:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case _i:case nl:case In:return{byteLength:4,components:1};case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vu(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function jf(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,up=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,jp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,am=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,km=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ym=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,i0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,s0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,o0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,u0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,m0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,v0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,S0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,w0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,C0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:Zf,alphahash_pars_fragment:Jf,alphamap_fragment:Qf,alphamap_pars_fragment:tp,alphatest_fragment:ep,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:op,batching_vertex:ap,begin_vertex:rp,beginnormal_vertex:lp,bsdfs:cp,iridescence_fragment:hp,bumpmap_pars_fragment:up,clipping_planes_fragment:dp,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:vp,color_pars_vertex:xp,color_vertex:yp,common:Mp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:_p,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ep,colorspace_fragment:Ap,colorspace_pars_fragment:Cp,envmap_fragment:Rp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Vp,envmap_vertex:Dp,fog_vertex:Np,fog_pars_vertex:kp,fog_fragment:zp,fog_pars_fragment:Up,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Bp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:Gp,lights_pars_begin:Hp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Yp,lights_phong_fragment:Xp,lights_phong_pars_fragment:$p,lights_physical_fragment:qp,lights_physical_pars_fragment:Kp,lights_fragment_begin:jp,lights_fragment_maps:Zp,lights_fragment_end:Jp,logdepthbuf_fragment:Qp,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:om,map_particle_pars_fragment:am,metalnessmap_fragment:rm,metalnessmap_pars_fragment:lm,morphinstance_vertex:cm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:vm,normal_vertex:xm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:wm,opaque_fragment:_m,packing:Tm,premultiplied_alpha_fragment:Em,project_vertex:Am,dithering_fragment:Cm,dithering_pars_fragment:Rm,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Dm,shadowmap_vertex:Nm,shadowmask_pars_fragment:km,skinbase_vertex:zm,skinning_pars_vertex:Um,skinning_vertex:Fm,skinnormal_vertex:Bm,specularmap_fragment:Om,specularmap_pars_fragment:Gm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Vm,transmission_fragment:Wm,transmission_pars_fragment:Ym,uv_pars_fragment:Xm,uv_pars_vertex:$m,uv_vertex:qm,worldpos_vertex:Km,background_vert:jm,background_frag:Zm,backgroundCube_vert:Jm,backgroundCube_frag:Qm,cube_vert:t0,cube_frag:e0,depth_vert:n0,depth_frag:i0,distanceRGBA_vert:s0,distanceRGBA_frag:o0,equirect_vert:a0,equirect_frag:r0,linedashed_vert:l0,linedashed_frag:c0,meshbasic_vert:h0,meshbasic_frag:u0,meshlambert_vert:d0,meshlambert_frag:f0,meshmatcap_vert:p0,meshmatcap_frag:m0,meshnormal_vert:g0,meshnormal_frag:v0,meshphong_vert:x0,meshphong_frag:y0,meshphysical_vert:M0,meshphysical_frag:S0,meshtoon_vert:b0,meshtoon_frag:w0,points_vert:_0,points_frag:T0,shadow_vert:E0,shadow_frag:A0,sprite_vert:C0,sprite_frag:R0},Pt={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Cn={basic:{uniforms:$e([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:$e([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new dt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:$e([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:$e([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:$e([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new dt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:$e([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:$e([Pt.points,Pt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:$e([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:$e([Pt.common,Pt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:$e([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:$e([Pt.sprite,Pt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:$e([Pt.common,Pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:$e([Pt.lights,Pt.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Cn.physical={uniforms:$e([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Mo={r:0,b:0,g:0},mi=new rn,P0=new ae;function L0(s,t,e,n,i,o,r){const a=new dt(0);let l=o===!0?0:1,c,h,u=null,f=0,d=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?e:t).get(M)),M}function v(S){let M=!1;const I=g(S);I===null?m(a,l):I&&I.isColor&&(m(I,1),M=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(S,M){const I=g(M);I&&(I.isCubeTexture||I.mapping===Ko)?(h===void 0&&(h=new X(new Gt(1,1,1),new le({name:"BackgroundCubeMaterial",uniforms:us(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),mi.copy(M.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(P0.makeRotationFromEuler(mi)),h.material.toneMapped=oe.getTransfer(I.colorSpace)!==pe,(u!==I||f!==I.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,d=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new X(new li(2,2),new le({name:"BackgroundMaterial",uniforms:us(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=oe.getTransfer(I.colorSpace)!==pe,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=I,f=I.version,d=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,M){S.getRGB(Mo,iu(s)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,M,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:v,addToRenderList:p,dispose:x}}function I0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let o=i,r=!1;function a(y,A,N,z,U){let O=!1;const G=u(z,N,A);o!==G&&(o=G,c(o.object)),O=d(y,z,N,U),O&&g(y,z,N,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,M(y,A,N,z),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,A,N){const z=N.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let O=U[A.id];O===void 0&&(O={},U[A.id]=O);let G=O[z];return G===void 0&&(G=f(l()),O[z]=G),G}function f(y){const A=[],N=[],z=[];for(let U=0;U<e;U++)A[U]=0,N[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:N,attributeDivisors:z,object:y,attributes:{},index:null}}function d(y,A,N,z){const U=o.attributes,O=A.attributes;let G=0;const q=N.getAttributes();for(const B in q)if(q[B].location>=0){const ht=U[B];let gt=O[B];if(gt===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor)),ht===void 0||ht.attribute!==gt||gt&&ht.data!==gt.data)return!0;G++}return o.attributesNum!==G||o.index!==z}function g(y,A,N,z){const U={},O=A.attributes;let G=0;const q=N.getAttributes();for(const B in q)if(q[B].location>=0){let ht=O[B];ht===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor));const gt={};gt.attribute=ht,ht&&ht.data&&(gt.data=ht.data),U[B]=gt,G++}o.attributes=U,o.attributesNum=G,o.index=z}function v(){const y=o.newAttributes;for(let A=0,N=y.length;A<N;A++)y[A]=0}function p(y){m(y,0)}function m(y,A){const N=o.newAttributes,z=o.enabledAttributes,U=o.attributeDivisors;N[y]=1,z[y]===0&&(s.enableVertexAttribArray(y),z[y]=1),U[y]!==A&&(s.vertexAttribDivisor(y,A),U[y]=A)}function x(){const y=o.newAttributes,A=o.enabledAttributes;for(let N=0,z=A.length;N<z;N++)A[N]!==y[N]&&(s.disableVertexAttribArray(N),A[N]=0)}function S(y,A,N,z,U,O,G){G===!0?s.vertexAttribIPointer(y,A,N,U,O):s.vertexAttribPointer(y,A,N,z,U,O)}function M(y,A,N,z){v();const U=z.attributes,O=N.getAttributes(),G=A.defaultAttributeValues;for(const q in O){const B=O[q];if(B.location>=0){let K=U[q];if(K===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){const ht=K.normalized,gt=K.itemSize,At=t.get(K);if(At===void 0)continue;const Nt=At.buffer,et=At.type,mt=At.bytesPerElement,yt=et===s.INT||et===s.UNSIGNED_INT||K.gpuType===nl;if(K.isInterleavedBufferAttribute){const ut=K.data,Et=ut.stride,Bt=K.offset;if(ut.isInstancedInterleavedBuffer){for(let Tt=0;Tt<B.locationSize;Tt++)m(B.location+Tt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Tt=0;Tt<B.locationSize;Tt++)p(B.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let Tt=0;Tt<B.locationSize;Tt++)S(B.location+Tt,gt/B.locationSize,et,ht,Et*mt,(Bt+gt/B.locationSize*Tt)*mt,yt)}else{if(K.isInstancedBufferAttribute){for(let ut=0;ut<B.locationSize;ut++)m(B.location+ut,K.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ut=0;ut<B.locationSize;ut++)p(B.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Nt);for(let ut=0;ut<B.locationSize;ut++)S(B.location+ut,gt/B.locationSize,et,ht,gt*mt,gt/B.locationSize*ut*mt,yt)}}else if(G!==void 0){const ht=G[q];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(B.location,ht);break;case 3:s.vertexAttrib3fv(B.location,ht);break;case 4:s.vertexAttrib4fv(B.location,ht);break;default:s.vertexAttrib1fv(B.location,ht)}}}}x()}function I(){E();for(const y in n){const A=n[y];for(const N in A){const z=A[N];for(const U in z)h(z[U].object),delete z[U];delete A[N]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const A=n[y.id];for(const N in A){const z=A[N];for(const U in z)h(z[U].object),delete z[U];delete A[N]}delete n[y.id]}function C(y){for(const A in n){const N=n[A];if(N[y.id]===void 0)continue;const z=N[y.id];for(const U in z)h(z[U].object),delete z[U];delete N[y.id]}}function E(){b(),r=!0,o!==i&&(o=i,c(o.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function D0(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function N0(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==vn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const E=C===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Dn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==In&&!E)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:I,maxSamples:T}}function k0(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new yi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||o&&!p)o?h(null):c();else{const x=o?0:n,S=x*4;let M=m.clippingState||null;l.value=M,M=h(g,f,S,d);for(let I=0;I!==S;++I)M[I]=e[I];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const m=d+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=d;S!==v;++S,M+=4)r.copy(u[S]).applyMatrix4(x,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function z0(s){let t=new WeakMap;function e(r,a){return a===ur?r.mapping=ls:a===dr&&(r.mapping=cs),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ur||a===dr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Zd(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const es=4,Ec=[.125,.215,.35,.446,.526,.582],Si=20,Ba=new Ml,Ac=new dt;let Oa=null,Ga=0,Ha=0,Va=!1;const Mi=(1+Math.sqrt(5))/2,ji=1/Mi,Cc=[new D(-Mi,ji,0),new D(Mi,ji,0),new D(-ji,0,Mi),new D(ji,0,Mi),new D(0,Mi,-ji),new D(0,Mi,ji),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],U0=new D;class Xr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,o={}){const{size:r=256,position:a=U0}=o;Oa=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oa,Ga,Ha),this._renderer.xr.enabled=Va,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oa=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:xn,format:vn,colorSpace:hs,depthBuffer:!1},i=Rc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F0(o)),this._blurMaterial=B0(o,t,e)}return i}_compileMaterial(t){const e=new X(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,n,i,o){const l=new fn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ac),u.toneMapping=si,u.autoClear=!1;const g=new He({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),v=new X(new Gt,g);let p=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,p=!0):(g.color.copy(Ac),p=!0);for(let x=0;x<6;x++){const S=x%3;S===0?(l.up.set(0,c[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[x],o.y,o.z)):S===1?(l.up.set(0,0,c[x]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[x],o.z)):(l.up.set(0,c[x],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[x]));const M=this._cubeSize;So(i,S*M,x>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ls||t.mapping===cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pc());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new X(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;So(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Cc[(i-o-1)%Cc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new X(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*Si-1),v=o/g,p=isFinite(o)?1+Math.floor(h*v):Si;p>Si&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Si}`);const m=[];let x=0;for(let C=0;C<Si;++C){const E=C/v,b=Math.exp(-E*E/2);m.push(b),C===0?x+=b:C<p&&(x+=2*b)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const M=this._sizeLods[i],I=3*M*(i>S-es?i-S+es:0),T=4*(this._cubeSize-M);So(e,I,T,3*M,2*M),l.setRenderTarget(e),l.render(u,Ba)}}function F0(s){const t=[],e=[],n=[];let i=s;const o=s-es+1+Ec.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-es?l=Ec[r-s+es-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*d),S=new Float32Array(p*g*d),M=new Float32Array(m*g*d);for(let T=0;T<d;T++){const C=T%3*2/3-1,E=T>2?0:-1,b=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];x.set(b,v*g*T),S.set(f,p*g*T);const y=[T,T,T,T,T,T];M.set(y,m*g*T)}const I=new ye;I.setAttribute("position",new Ie(x,v)),I.setAttribute("uv",new Ie(S,p)),I.setAttribute("faceIndex",new Ie(M,m)),t.push(I),i>es&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rc(s,t,e){const n=new tn(s,t,e);return n.texture.mapping=Ko,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function B0(s,t,e){const n=new Float32Array(Si),i=new D(0,1,0);return new le({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fe,depthTest:!1,depthWrite:!1})}function Pc(){return new le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fe,depthTest:!1,depthWrite:!1})}function Lc(){return new le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fe,depthTest:!1,depthWrite:!1})}function Sl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function O0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ur||l===dr,h=l===ls||l===cs;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xr(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Xr(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function G0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&xi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function H0(s,t,e,n){const i={},o=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete i[f.id];const d=o.get(f);d&&(t.remove(d),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const x=d.array;v=d.version;for(let S=0,M=x.length;S<M;S+=3){const I=x[S+0],T=x[S+1],C=x[S+2];f.push(I,T,T,C,C,I)}}else if(g!==void 0){const x=g.array;v=g.version;for(let S=0,M=x.length/3-1;S<M;S+=3){const I=S+0,T=S+1,C=S+2;f.push(I,T,T,C,C,I)}}else return;const p=new(Zh(f)?nu:eu)(f,1);p.version=v;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function h(u){const f=o.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function V0(s,t,e){let n;function i(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,d){s.drawElements(n,d,o,f*r),e.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,o,f*r,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/r,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,o,f,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=d[x]*v[x];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function W0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Y0(s,t,e){const n=new WeakMap,i=new _e;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),p===!0&&(M=3);let I=a.attributes.position.count*M,T=1;I>t.maxTextureSize&&(T=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const C=new Float32Array(I*T*4*u),E=new Jh(C,I,T,u);E.type=In,E.needsUpdate=!0;const b=M*4;for(let A=0;A<u;A++){const N=m[A],z=x[A],U=S[A],O=I*T*4*A;for(let G=0;G<N.count;G++){const q=G*b;g===!0&&(i.fromBufferAttribute(N,G),C[O+q+0]=i.x,C[O+q+1]=i.y,C[O+q+2]=i.z,C[O+q+3]=0),v===!0&&(i.fromBufferAttribute(z,G),C[O+q+4]=i.x,C[O+q+5]=i.y,C[O+q+6]=i.z,C[O+q+7]=0),p===!0&&(i.fromBufferAttribute(U,G),C[O+q+8]=i.x,C[O+q+9]=i.y,C[O+q+10]=i.z,C[O+q+11]=U.itemSize===4?i.w:1)}}f={count:u,texture:E,size:new rt(I,T)},n.set(a,f),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:o}}function X0(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const xu=new Ve,Ic=new ml(1,1),yu=new Jh,Mu=new kd,Su=new ou,Dc=[],Nc=[],kc=new Float32Array(16),zc=new Float32Array(9),Uc=new Float32Array(4);function ms(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Dc[i];if(o===void 0&&(o=new Float32Array(i),Dc[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qo(s,t){let e=Nc[t];e===void 0&&(e=new Int32Array(t),Nc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function $0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function K0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function j0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function Z0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Uc.set(n),s.uniformMatrix2fv(this.addr,!1,Uc),Ne(e,n)}}function J0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;zc.set(n),s.uniformMatrix3fv(this.addr,!1,zc),Ne(e,n)}}function Q0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;kc.set(n),s.uniformMatrix4fv(this.addr,!1,kc),Ne(e,n)}}function tg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function eg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function ng(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function ig(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function sg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function og(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function ag(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function rg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function lg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Ic.compareFunction=jh,o=Ic):o=xu,e.setTexture2D(t||o,i)}function cg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mu,i)}function hg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Su,i)}function ug(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||yu,i)}function dg(s){switch(s){case 5126:return $0;case 35664:return q0;case 35665:return K0;case 35666:return j0;case 35674:return Z0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return og;case 36295:return ag;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function fg(s,t){s.uniform1fv(this.addr,t)}function pg(s,t){const e=ms(t,this.size,2);s.uniform2fv(this.addr,e)}function mg(s,t){const e=ms(t,this.size,3);s.uniform3fv(this.addr,e)}function gg(s,t){const e=ms(t,this.size,4);s.uniform4fv(this.addr,e)}function vg(s,t){const e=ms(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xg(s,t){const e=ms(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function yg(s,t){const e=ms(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Mg(s,t){s.uniform1iv(this.addr,t)}function Sg(s,t){s.uniform2iv(this.addr,t)}function bg(s,t){s.uniform3iv(this.addr,t)}function wg(s,t){s.uniform4iv(this.addr,t)}function _g(s,t){s.uniform1uiv(this.addr,t)}function Tg(s,t){s.uniform2uiv(this.addr,t)}function Eg(s,t){s.uniform3uiv(this.addr,t)}function Ag(s,t){s.uniform4uiv(this.addr,t)}function Cg(s,t,e){const n=this.cache,i=t.length,o=Qo(e,i);De(n,o)||(s.uniform1iv(this.addr,o),Ne(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||xu,o[r])}function Rg(s,t,e){const n=this.cache,i=t.length,o=Qo(e,i);De(n,o)||(s.uniform1iv(this.addr,o),Ne(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||Mu,o[r])}function Pg(s,t,e){const n=this.cache,i=t.length,o=Qo(e,i);De(n,o)||(s.uniform1iv(this.addr,o),Ne(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||Su,o[r])}function Lg(s,t,e){const n=this.cache,i=t.length,o=Qo(e,i);De(n,o)||(s.uniform1iv(this.addr,o),Ne(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||yu,o[r])}function Ig(s){switch(s){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return vg;case 35675:return xg;case 35676:return yg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return _g;case 36294:return Tg;case 36295:return Eg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Lg}}class Dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}}class Ng{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}}class kg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function Fc(s,t){s.seq.push(t),s.map[t.id]=t}function zg(s,t,e){const n=s.name,i=n.length;for(Wa.lastIndex=0;;){const o=Wa.exec(n),r=Wa.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Fc(e,c===void 0?new Dg(a,s,t):new Ng(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new kg(a),Fc(e,u)),e=u}}}class zo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);zg(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Bc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ug=37297;let Fg=0;function Bg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Oc=new Qt;function Og(s){oe._getMatrix(Oc,oe.workingColorSpace,s);const t=`mat3( ${Oc.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Uo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Gc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+Bg(s.getShaderSource(t),r)}else return i}function Gg(s,t){const e=Og(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hg(s,t){let e;switch(t){case Nh:e="Linear";break;case kh:e="Reinhard";break;case zh:e="Cineon";break;case el:e="ACESFilmic";break;case Fh:e="AgX";break;case Bh:e="Neutral";break;case Uh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const bo=new D;function Vg(){oe.getLuminanceCoefficients(bo);const s=bo.x.toFixed(4),t=bo.y.toFixed(4),e=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function Yg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Ls(s){return s!==""}function Hc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $g=/^[ \t]*#include +<([\w\d./]+)>/gm;function $r(s){return s.replace($g,Kg)}const qg=new Map;function Kg(s,t){let e=te[t];if(e===void 0){const n=qg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $r(e)}const jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wc(s){return s.replace(jg,Zg)}function Zg(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Yc(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Lh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case Ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function ev(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Dh:t="ENVMAP_BLENDING_MULTIPLY";break;case dd:t="ENVMAP_BLENDING_MIX";break;case fd:t="ENVMAP_BLENDING_ADD";break}return t}function nv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iv(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=Jg(e),c=Qg(e),h=tv(e),u=ev(e),f=nv(e),d=Wg(e),g=Yg(o),v=i.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ls).join(`
`),m.length>0&&(m+=`
`)):(p=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),m=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?te.tonemapping_pars_fragment:"",e.toneMapping!==si?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ls).join(`
`)),r=$r(r),r=Hc(r,e),r=Vc(r,e),a=$r(a),a=Hc(a,e),a=Vc(a,e),r=Wc(r),a=Wc(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=x+p+r,M=x+m+a,I=Bc(i,i.VERTEX_SHADER,S),T=Bc(i,i.FRAGMENT_SHADER,M);i.attachShader(v,I),i.attachShader(v,T),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(A){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(v).trim(),z=i.getShaderInfoLog(I).trim(),U=i.getShaderInfoLog(T).trim();let O=!0,G=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,I,T);else{const q=Gc(i,I,"vertex"),B=Gc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+q+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||U==="")&&(G=!1);G&&(A.diagnostics={runnable:O,programLog:N,vertexShader:{log:z,prefix:p},fragmentShader:{log:U,prefix:m}})}i.deleteShader(I),i.deleteShader(T),E=new zo(i,v),b=Xg(i,v)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,Ug)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=T,this}let sv=0;class ov{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new av(t),e.set(t,n)),n}}class av{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}}function rv(s,t,e,n,i,o,r){const a=new Qh,l=new ov,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,y,A,N,z){const U=N.fog,O=z.geometry,G=b.isMeshStandardMaterial?N.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),B=q&&q.mapping===Ko?q.image.height:null,K=g[b.type];b.precision!==null&&(d=i.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ht=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=ht!==void 0?ht.length:0;let At=0;O.morphAttributes.position!==void 0&&(At=1),O.morphAttributes.normal!==void 0&&(At=2),O.morphAttributes.color!==void 0&&(At=3);let Nt,et,mt,yt;if(K){const ce=Cn[K];Nt=ce.vertexShader,et=ce.fragmentShader}else Nt=b.vertexShader,et=b.fragmentShader,l.update(b),mt=l.getVertexShaderID(b),yt=l.getFragmentShaderID(b);const ut=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Bt=z.isInstancedMesh===!0,Tt=z.isBatchedMesh===!0,Vt=!!b.map,pt=!!b.matcap,R=!!q,w=!!b.aoMap,Z=!!b.lightMap,V=!!b.bumpMap,nt=!!b.normalMap,j=!!b.displacementMap,vt=!!b.emissiveMap,ct=!!b.metalnessMap,P=!!b.roughnessMap,_=b.anisotropy>0,H=b.clearcoat>0,it=b.dispersion>0,lt=b.iridescence>0,at=b.sheen>0,Dt=b.transmission>0,wt=_&&!!b.anisotropyMap,k=H&&!!b.clearcoatMap,st=H&&!!b.clearcoatNormalMap,Y=H&&!!b.clearcoatRoughnessMap,J=lt&&!!b.iridescenceMap,St=lt&&!!b.iridescenceThicknessMap,_t=at&&!!b.sheenColorMap,Mt=at&&!!b.sheenRoughnessMap,Ot=!!b.specularMap,Ut=!!b.specularColorMap,Xt=!!b.specularIntensityMap,F=Dt&&!!b.transmissionMap,xt=Dt&&!!b.thicknessMap,Q=!!b.gradientMap,ft=!!b.alphaMap,Lt=b.alphaTest>0,Ct=!!b.alphaHash,Zt=!!b.extensions;let ue=si;b.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ue=s.toneMapping);const Ce={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:Nt,fragmentShader:et,defines:b.defines,customVertexShaderID:mt,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&z._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&z.instanceColor!==null,instancingMorph:Bt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:hs,alphaToCoverage:!!b.alphaToCoverage,map:Vt,matcap:pt,envMap:R,envMapMode:R&&q.mapping,envMapCubeUVHeight:B,aoMap:w,lightMap:Z,bumpMap:V,normalMap:nt,displacementMap:f&&j,emissiveMap:vt,normalMapObjectSpace:nt&&b.normalMapType===vd,normalMapTangentSpace:nt&&b.normalMapType===cl,metalnessMap:ct,roughnessMap:P,anisotropy:_,anisotropyMap:wt,clearcoat:H,clearcoatMap:k,clearcoatNormalMap:st,clearcoatRoughnessMap:Y,dispersion:it,iridescence:lt,iridescenceMap:J,iridescenceThicknessMap:St,sheen:at,sheenColorMap:_t,sheenRoughnessMap:Mt,specularMap:Ot,specularColorMap:Ut,specularIntensityMap:Xt,transmission:Dt,transmissionMap:F,thicknessMap:xt,gradientMap:Q,opaque:b.transparent===!1&&b.blending===is&&b.alphaToCoverage===!1,alphaMap:ft,alphaTest:Lt,alphaHash:Ct,combine:b.combine,mapUv:Vt&&v(b.map.channel),aoMapUv:w&&v(b.aoMap.channel),lightMapUv:Z&&v(b.lightMap.channel),bumpMapUv:V&&v(b.bumpMap.channel),normalMapUv:nt&&v(b.normalMap.channel),displacementMapUv:j&&v(b.displacementMap.channel),emissiveMapUv:vt&&v(b.emissiveMap.channel),metalnessMapUv:ct&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:wt&&v(b.anisotropyMap.channel),clearcoatMapUv:k&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:st&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:St&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&v(b.sheenRoughnessMap.channel),specularMapUv:Ot&&v(b.specularMap.channel),specularColorMapUv:Ut&&v(b.specularColorMap.channel),specularIntensityMapUv:Xt&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:xt&&v(b.thicknessMap.channel),alphaMapUv:ft&&v(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(nt||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Vt||ft),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:At,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:Vt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:vt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xe,flipSided:b.side===Ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Zt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&b.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function m(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)y.push(A),y.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(x(y,b),S(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function x(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const y=g[b.type];let A;if(y){const N=Cn[y];A=Pn.clone(N.uniforms)}else A=b.uniforms;return A}function I(b,y){let A;for(let N=0,z=h.length;N<z;N++){const U=h[N];if(U.cacheKey===y){A=U,++A.usedTimes;break}}return A===void 0&&(A=new iv(s,y,b,o),h.push(A)),A}function T(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:I,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:E}}function lv(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function cv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function $c(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,f,d,g,v,p){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,f,d,g,v,p){const m=r(u,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function l(u,f,d,g,v,p){const m=r(u,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||cv),n.length>1&&n.sort(f||Xc),i.length>1&&i.sort(f||Xc)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function hv(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new $c,s.set(n,[r])):i>=o.length?(r=new $c,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function uv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new dt};break;case"SpotLight":e={position:new D,direction:new D,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":e={color:new dt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function dv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let fv=0;function pv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mv(s){const t=new uv,e=dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const i=new D,o=new ae,r=new ae;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,x=0,S=0,M=0,I=0,T=0,C=0;c.sort(pv);for(let b=0,y=c.length;b<y;b++){const A=c[b],N=A.color,z=A.intensity,U=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=N.r*z,u+=N.g*z,f+=N.b*z;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],z);C++}else if(A.isDirectionalLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const q=A.shadow,B=e.get(A);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=A.shadow.matrix,x++}n.directional[d]=G,d++}else if(A.isSpotLight){const G=t.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(N).multiplyScalar(z),G.distance=U,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[v]=G;const q=A.shadow;if(A.map&&(n.spotLightMap[I]=A.map,I++,q.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[v]=q.matrix,A.castShadow){const B=e.get(A);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.spotShadow[v]=B,n.spotShadowMap[v]=O,M++}v++}else if(A.isRectAreaLight){const G=t.get(A);G.color.copy(N).multiplyScalar(z),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=G,p++}else if(A.isPointLight){const G=t.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){const q=A.shadow,B=e.get(A);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=A.shadow.matrix,S++}n.point[g]=G,g++}else if(A.isHemisphereLight){const G=t.get(A);G.skyColor.copy(A.color).multiplyScalar(z),G.groundColor.copy(A.groundColor).multiplyScalar(z),n.hemi[m]=G,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==x||E.numPointShadows!==S||E.numSpotShadows!==M||E.numSpotMaps!==I||E.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,E.directionalLength=d,E.pointLength=g,E.spotLength=v,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=x,E.numPointShadows=S,E.numSpotShadows=M,E.numSpotMaps=I,E.numLightProbes=C,n.version=fv++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){const S=c[m];if(S.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(S.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),d++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),r.identity(),o.copy(S.matrixWorld),o.premultiply(p),r.extractRotation(o),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function qc(s){const t=new mv(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function gv(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new qc(s),t.set(i,[a])):o>=r.length?(a=new qc(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function yv(s,t,e){let n=new pl;const i=new rt,o=new rt,r=new _e,a=new Hf({depthPacking:gd}),l=new Vf,c={},h=e.maxTextureSize,u={[ri]:Ke,[Ke]:ri,[xe]:xe},f=new le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:vv,fragmentShader:xv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new X(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let m=this.type;this.render=function(T,C,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=s.getRenderTarget(),y=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Fe),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=m!==Vn&&this.type===Vn,U=m===Vn&&this.type!==Vn;for(let O=0,G=T.length;O<G;O++){const q=T[O],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const K=B.getFrameExtents();if(i.multiply(K),o.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/K.x),i.x=o.x*K.x,B.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/K.y),i.y=o.y*K.y,B.mapSize.y=o.y)),B.map===null||z===!0||U===!0){const gt=this.type!==Vn?{minFilter:je,magFilter:je}:{};B.map!==null&&B.map.dispose(),B.map=new tn(i.x,i.y,gt),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const ht=B.getViewportCount();for(let gt=0;gt<ht;gt++){const At=B.getViewport(gt);r.set(o.x*At.x,o.y*At.y,o.x*At.z,o.y*At.w),N.viewport(r),B.updateMatrices(q,gt),n=B.getFrustum(),M(C,E,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===Vn&&x(B,E),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(b,y,A)};function x(T,C){const E=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new tn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,E,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,E,d,v,null)}function S(T,C,E,b){let y=null;const A=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)y=A;else if(y=E.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const N=y.uuid,z=C.uuid;let U=c[N];U===void 0&&(U={},c[N]=U);let O=U[z];O===void 0&&(O=y.clone(),U[z]=O,C.addEventListener("dispose",I)),y=O}if(y.visible=C.visible,y.wireframe=C.wireframe,b===Vn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=s.properties.get(y);N.light=E}return y}function M(T,C,E,b,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Vn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const z=t.update(T),U=T.material;if(Array.isArray(U)){const O=z.groups;for(let G=0,q=O.length;G<q;G++){const B=O[G],K=U[B.materialIndex];if(K&&K.visible){const ht=S(T,K,b,y);T.onBeforeShadow(s,T,C,E,z,ht,B),s.renderBufferDirect(E,null,z,ht,T,B),T.onAfterShadow(s,T,C,E,z,ht,B)}}}else if(U.visible){const O=S(T,U,b,y);T.onBeforeShadow(s,T,C,E,z,O,null),s.renderBufferDirect(E,null,z,O,T,null),T.onAfterShadow(s,T,C,E,z,O,null)}}const N=T.children;for(let z=0,U=N.length;z<U;z++)M(N[z],C,E,b,y)}function I(T){T.target.removeEventListener("dispose",I);for(const E in c){const b=c[E],y=T.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const Mv={[sr]:or,[ar]:cr,[rr]:hr,[rs]:lr,[or]:sr,[cr]:ar,[hr]:rr,[lr]:rs};function Sv(s,t){function e(){let F=!1;const xt=new _e;let Q=null;const ft=new _e(0,0,0,0);return{setMask:function(Lt){Q!==Lt&&!F&&(s.colorMask(Lt,Lt,Lt,Lt),Q=Lt)},setLocked:function(Lt){F=Lt},setClear:function(Lt,Ct,Zt,ue,Ce){Ce===!0&&(Lt*=ue,Ct*=ue,Zt*=ue),xt.set(Lt,Ct,Zt,ue),ft.equals(xt)===!1&&(s.clearColor(Lt,Ct,Zt,ue),ft.copy(xt))},reset:function(){F=!1,Q=null,ft.set(-1,0,0,0)}}}function n(){let F=!1,xt=!1,Q=null,ft=null,Lt=null;return{setReversed:function(Ct){if(xt!==Ct){const Zt=t.get("EXT_clip_control");xt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);const ue=Lt;Lt=null,this.setClear(ue)}xt=Ct},getReversed:function(){return xt},setTest:function(Ct){Ct?ut(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(Ct){Q!==Ct&&!F&&(s.depthMask(Ct),Q=Ct)},setFunc:function(Ct){if(xt&&(Ct=Mv[Ct]),ft!==Ct){switch(Ct){case sr:s.depthFunc(s.NEVER);break;case or:s.depthFunc(s.ALWAYS);break;case ar:s.depthFunc(s.LESS);break;case rs:s.depthFunc(s.LEQUAL);break;case rr:s.depthFunc(s.EQUAL);break;case lr:s.depthFunc(s.GEQUAL);break;case cr:s.depthFunc(s.GREATER);break;case hr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=Ct}},setLocked:function(Ct){F=Ct},setClear:function(Ct){Lt!==Ct&&(xt&&(Ct=1-Ct),s.clearDepth(Ct),Lt=Ct)},reset:function(){F=!1,Q=null,ft=null,Lt=null,xt=!1}}}function i(){let F=!1,xt=null,Q=null,ft=null,Lt=null,Ct=null,Zt=null,ue=null,Ce=null;return{setTest:function(ce){F||(ce?ut(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(ce){xt!==ce&&!F&&(s.stencilMask(ce),xt=ce)},setFunc:function(ce,We,zn){(Q!==ce||ft!==We||Lt!==zn)&&(s.stencilFunc(ce,We,zn),Q=ce,ft=We,Lt=zn)},setOp:function(ce,We,zn){(Ct!==ce||Zt!==We||ue!==zn)&&(s.stencilOp(ce,We,zn),Ct=ce,Zt=We,ue=zn)},setLocked:function(ce){F=ce},setClear:function(ce){Ce!==ce&&(s.clearStencil(ce),Ce=ce)},reset:function(){F=!1,xt=null,Q=null,ft=null,Lt=null,Ct=null,Zt=null,ue=null,Ce=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,x=null,S=null,M=null,I=null,T=null,C=new dt(0,0,0),E=0,b=!1,y=null,A=null,N=null,z=null,U=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,q=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),G=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),G=q>=2);let K=null,ht={};const gt=s.getParameter(s.SCISSOR_BOX),At=s.getParameter(s.VIEWPORT),Nt=new _e().fromArray(gt),et=new _e().fromArray(At);function mt(F,xt,Q,ft){const Lt=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(F,Ct),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<Q;Zt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(xt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,Lt):s.texImage2D(xt+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Lt);return Ct}const yt={};yt[s.TEXTURE_2D]=mt(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),r.setFunc(rs),V(!1),nt(zl),ut(s.CULL_FACE),w(Fe);function ut(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Et(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Bt(F,xt){return u[F]!==xt?(s.bindFramebuffer(F,xt),u[F]=xt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=xt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=xt),!0):!1}function Tt(F,xt){let Q=d,ft=!1;if(F){Q=f.get(xt),Q===void 0&&(Q=[],f.set(xt,Q));const Lt=F.textures;if(Q.length!==Lt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,Zt=Lt.length;Ct<Zt;Ct++)Q[Ct]=s.COLOR_ATTACHMENT0+Ct;Q.length=Lt.length,ft=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,ft=!0);ft&&s.drawBuffers(Q)}function Vt(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const pt={[_n]:s.FUNC_ADD,[Ju]:s.FUNC_SUBTRACT,[Qu]:s.FUNC_REVERSE_SUBTRACT};pt[td]=s.MIN,pt[ed]=s.MAX;const R={[Ps]:s.ZERO,[nd]:s.ONE,[id]:s.SRC_COLOR,[tr]:s.SRC_ALPHA,[rd]:s.SRC_ALPHA_SATURATE,[ir]:s.DST_COLOR,[nr]:s.DST_ALPHA,[sd]:s.ONE_MINUS_SRC_COLOR,[er]:s.ONE_MINUS_SRC_ALPHA,[ad]:s.ONE_MINUS_DST_COLOR,[od]:s.ONE_MINUS_DST_ALPHA,[ld]:s.CONSTANT_COLOR,[cd]:s.ONE_MINUS_CONSTANT_COLOR,[hd]:s.CONSTANT_ALPHA,[ud]:s.ONE_MINUS_CONSTANT_ALPHA};function w(F,xt,Q,ft,Lt,Ct,Zt,ue,Ce,ce){if(F===Fe){v===!0&&(Et(s.BLEND),v=!1);return}if(v===!1&&(ut(s.BLEND),v=!0),F!==Ih){if(F!==p||ce!==b){if((m!==_n||M!==_n)&&(s.blendEquation(s.FUNC_ADD),m=_n,M=_n),ce)switch(F){case is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case me:s.blendFunc(s.ONE,s.ONE);break;case Ul:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case me:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ul:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Fl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,S=null,I=null,T=null,C.set(0,0,0),E=0,p=F,b=ce}return}Lt=Lt||xt,Ct=Ct||Q,Zt=Zt||ft,(xt!==m||Lt!==M)&&(s.blendEquationSeparate(pt[xt],pt[Lt]),m=xt,M=Lt),(Q!==x||ft!==S||Ct!==I||Zt!==T)&&(s.blendFuncSeparate(R[Q],R[ft],R[Ct],R[Zt]),x=Q,S=ft,I=Ct,T=Zt),(ue.equals(C)===!1||Ce!==E)&&(s.blendColor(ue.r,ue.g,ue.b,Ce),C.copy(ue),E=Ce),p=F,b=!1}function Z(F,xt){F.side===xe?Et(s.CULL_FACE):ut(s.CULL_FACE);let Q=F.side===Ke;xt&&(Q=!Q),V(Q),F.blending===is&&F.transparent===!1?w(Fe):w(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),o.setMask(F.colorWrite);const ft=F.stencilWrite;a.setTest(ft),ft&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),vt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function V(F){y!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),y=F)}function nt(F){F!==ju?(ut(s.CULL_FACE),F!==A&&(F===zl?s.cullFace(s.BACK):F===Zu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),A=F}function j(F){F!==N&&(G&&s.lineWidth(F),N=F)}function vt(F,xt,Q){F?(ut(s.POLYGON_OFFSET_FILL),(z!==xt||U!==Q)&&(s.polygonOffset(xt,Q),z=xt,U=Q)):Et(s.POLYGON_OFFSET_FILL)}function ct(F){F?ut(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function P(F){F===void 0&&(F=s.TEXTURE0+O-1),K!==F&&(s.activeTexture(F),K=F)}function _(F,xt,Q){Q===void 0&&(K===null?Q=s.TEXTURE0+O-1:Q=K);let ft=ht[Q];ft===void 0&&(ft={type:void 0,texture:void 0},ht[Q]=ft),(ft.type!==F||ft.texture!==xt)&&(K!==Q&&(s.activeTexture(Q),K=Q),s.bindTexture(F,xt||yt[F]),ft.type=F,ft.texture=xt)}function H(){const F=ht[K];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function k(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(F){Nt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Nt.copy(F))}function Mt(F){et.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),et.copy(F))}function Ot(F,xt){let Q=c.get(xt);Q===void 0&&(Q=new WeakMap,c.set(xt,Q));let ft=Q.get(F);ft===void 0&&(ft=s.getUniformBlockIndex(xt,F.name),Q.set(F,ft))}function Ut(F,xt){const ft=c.get(xt).get(F);l.get(xt)!==ft&&(s.uniformBlockBinding(xt,ft,F.__bindingPointIndex),l.set(xt,ft))}function Xt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},K=null,ht={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,x=null,S=null,M=null,I=null,T=null,C=new dt(0,0,0),E=0,b=!1,y=null,A=null,N=null,z=null,U=null,Nt.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ut,disable:Et,bindFramebuffer:Bt,drawBuffers:Tt,useProgram:Vt,setBlending:w,setMaterial:Z,setFlipSided:V,setCullFace:nt,setLineWidth:j,setPolygonOffset:vt,setScissorTest:ct,activeTexture:P,bindTexture:_,unbindTexture:H,compressedTexImage2D:it,compressedTexImage3D:lt,texImage2D:J,texImage3D:St,updateUBOMapping:Ot,uniformBlockBinding:Ut,texStorage2D:st,texStorage3D:Y,texSubImage2D:at,texSubImage3D:Dt,compressedTexSubImage2D:wt,compressedTexSubImage3D:k,scissor:_t,viewport:Mt,reset:Xt}}function bv(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,_){return d?new OffscreenCanvas(P,_):Bo("canvas")}function v(P,_,H){let it=1;const lt=ct(P);if((lt.width>H||lt.height>H)&&(it=H/Math.max(lt.width,lt.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const at=Math.floor(it*lt.width),Dt=Math.floor(it*lt.height);u===void 0&&(u=g(at,Dt));const wt=_?g(at,Dt):u;return wt.width=at,wt.height=Dt,wt.getContext("2d").drawImage(P,0,0,at,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+at+"x"+Dt+")."),wt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,_,H,it,lt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let at=_;if(_===s.RED&&(H===s.FLOAT&&(at=s.R32F),H===s.HALF_FLOAT&&(at=s.R16F),H===s.UNSIGNED_BYTE&&(at=s.R8)),_===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(at=s.R8UI),H===s.UNSIGNED_SHORT&&(at=s.R16UI),H===s.UNSIGNED_INT&&(at=s.R32UI),H===s.BYTE&&(at=s.R8I),H===s.SHORT&&(at=s.R16I),H===s.INT&&(at=s.R32I)),_===s.RG&&(H===s.FLOAT&&(at=s.RG32F),H===s.HALF_FLOAT&&(at=s.RG16F),H===s.UNSIGNED_BYTE&&(at=s.RG8)),_===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(at=s.RG8UI),H===s.UNSIGNED_SHORT&&(at=s.RG16UI),H===s.UNSIGNED_INT&&(at=s.RG32UI),H===s.BYTE&&(at=s.RG8I),H===s.SHORT&&(at=s.RG16I),H===s.INT&&(at=s.RG32I)),_===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(at=s.RGB8UI),H===s.UNSIGNED_SHORT&&(at=s.RGB16UI),H===s.UNSIGNED_INT&&(at=s.RGB32UI),H===s.BYTE&&(at=s.RGB8I),H===s.SHORT&&(at=s.RGB16I),H===s.INT&&(at=s.RGB32I)),_===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(at=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(at=s.RGBA16UI),H===s.UNSIGNED_INT&&(at=s.RGBA32UI),H===s.BYTE&&(at=s.RGBA8I),H===s.SHORT&&(at=s.RGBA16I),H===s.INT&&(at=s.RGBA32I)),_===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(at=s.RGB9_E5),_===s.RGBA){const Dt=lt?Uo:oe.getTransfer(it);H===s.FLOAT&&(at=s.RGBA32F),H===s.HALF_FLOAT&&(at=s.RGBA16F),H===s.UNSIGNED_BYTE&&(at=Dt===pe?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(at=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(at=s.RGB5_A1)}return(at===s.R16F||at===s.R32F||at===s.RG16F||at===s.RG32F||at===s.RGBA16F||at===s.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function M(P,_){let H;return P?_===null||_===_i||_===Ti?H=s.DEPTH24_STENCIL8:_===In?H=s.DEPTH32F_STENCIL8:_===Us&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===_i||_===Ti?H=s.DEPTH_COMPONENT24:_===In?H=s.DEPTH_COMPONENT32F:_===Us&&(H=s.DEPTH_COMPONENT16),H}function I(P,_){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==je&&P.minFilter!==Ln?Math.log2(Math.max(_.width,_.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?_.mipmaps.length:1}function T(P){const _=P.target;_.removeEventListener("dispose",T),E(_),_.isVideoTexture&&h.delete(_)}function C(P){const _=P.target;_.removeEventListener("dispose",C),y(_)}function E(P){const _=n.get(P);if(_.__webglInit===void 0)return;const H=P.source,it=f.get(H);if(it){const lt=it[_.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(P),Object.keys(it).length===0&&f.delete(H)}n.remove(P)}function b(P){const _=n.get(P);s.deleteTexture(_.__webglTexture);const H=P.source,it=f.get(H);delete it[_.__cacheKey],r.memory.textures--}function y(P){const _=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(_.__webglFramebuffer[it]))for(let lt=0;lt<_.__webglFramebuffer[it].length;lt++)s.deleteFramebuffer(_.__webglFramebuffer[it][lt]);else s.deleteFramebuffer(_.__webglFramebuffer[it]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[it])}else{if(Array.isArray(_.__webglFramebuffer))for(let it=0;it<_.__webglFramebuffer.length;it++)s.deleteFramebuffer(_.__webglFramebuffer[it]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let it=0;it<_.__webglColorRenderbuffer.length;it++)_.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[it]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const H=P.textures;for(let it=0,lt=H.length;it<lt;it++){const at=n.get(H[it]);at.__webglTexture&&(s.deleteTexture(at.__webglTexture),r.memory.textures--),n.remove(H[it])}n.remove(P)}let A=0;function N(){A=0}function z(){const P=A;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),A+=1,P}function U(P){const _=[];return _.push(P.wrapS),_.push(P.wrapT),_.push(P.wrapR||0),_.push(P.magFilter),_.push(P.minFilter),_.push(P.anisotropy),_.push(P.internalFormat),_.push(P.format),_.push(P.type),_.push(P.generateMipmaps),_.push(P.premultiplyAlpha),_.push(P.flipY),_.push(P.unpackAlignment),_.push(P.colorSpace),_.join()}function O(P,_){const H=n.get(P);if(P.isVideoTexture&&j(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){const it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(H,P,_);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+_)}function G(P,_){const H=n.get(P);if(P.version>0&&H.__version!==P.version){et(H,P,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+_)}function q(P,_){const H=n.get(P);if(P.version>0&&H.__version!==P.version){et(H,P,_);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+_)}function B(P,_){const H=n.get(P);if(P.version>0&&H.__version!==P.version){mt(H,P,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+_)}const K={[En]:s.REPEAT,[Tn]:s.CLAMP_TO_EDGE,[fr]:s.MIRRORED_REPEAT},ht={[je]:s.NEAREST,[pd]:s.NEAREST_MIPMAP_NEAREST,[Ws]:s.NEAREST_MIPMAP_LINEAR,[Ln]:s.LINEAR,[la]:s.LINEAR_MIPMAP_NEAREST,[bi]:s.LINEAR_MIPMAP_LINEAR},gt={[xd]:s.NEVER,[_d]:s.ALWAYS,[yd]:s.LESS,[jh]:s.LEQUAL,[Md]:s.EQUAL,[wd]:s.GEQUAL,[Sd]:s.GREATER,[bd]:s.NOTEQUAL};function At(P,_){if(_.type===In&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ln||_.magFilter===la||_.magFilter===Ws||_.magFilter===bi||_.minFilter===Ln||_.minFilter===la||_.minFilter===Ws||_.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,K[_.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,K[_.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,K[_.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ht[_.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ht[_.minFilter]),_.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,gt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===je||_.minFilter!==Ws&&_.minFilter!==bi||_.type===In&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Nt(P,_){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,_.addEventListener("dispose",T));const it=_.source;let lt=f.get(it);lt===void 0&&(lt={},f.set(it,lt));const at=U(_);if(at!==P.__cacheKey){lt[at]===void 0&&(lt[at]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,H=!0),lt[at].usedTimes++;const Dt=lt[P.__cacheKey];Dt!==void 0&&(lt[P.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(_)),P.__cacheKey=at,P.__webglTexture=lt[at].texture}return H}function et(P,_,H){let it=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(it=s.TEXTURE_3D);const lt=Nt(P,_),at=_.source;e.bindTexture(it,P.__webglTexture,s.TEXTURE0+H);const Dt=n.get(at);if(at.version!==Dt.__version||lt===!0){e.activeTexture(s.TEXTURE0+H);const wt=oe.getPrimaries(oe.workingColorSpace),k=_.colorSpace===Yn?null:oe.getPrimaries(_.colorSpace),st=_.colorSpace===Yn||wt===k?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Y=v(_.image,!1,i.maxTextureSize);Y=vt(_,Y);const J=o.convert(_.format,_.colorSpace),St=o.convert(_.type);let _t=S(_.internalFormat,J,St,_.colorSpace,_.isVideoTexture);At(it,_);let Mt;const Ot=_.mipmaps,Ut=_.isVideoTexture!==!0,Xt=Dt.__version===void 0||lt===!0,F=at.dataReady,xt=I(_,Y);if(_.isDepthTexture)_t=M(_.format===Ei,_.type),Xt&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,_t,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,_t,Y.width,Y.height,0,J,St,null));else if(_.isDataTexture)if(Ot.length>0){Ut&&Xt&&e.texStorage2D(s.TEXTURE_2D,xt,_t,Ot[0].width,Ot[0].height);for(let Q=0,ft=Ot.length;Q<ft;Q++)Mt=Ot[Q],Ut?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Mt.width,Mt.height,J,St,Mt.data):e.texImage2D(s.TEXTURE_2D,Q,_t,Mt.width,Mt.height,0,J,St,Mt.data);_.generateMipmaps=!1}else Ut?(Xt&&e.texStorage2D(s.TEXTURE_2D,xt,_t,Y.width,Y.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Y.width,Y.height,J,St,Y.data)):e.texImage2D(s.TEXTURE_2D,0,_t,Y.width,Y.height,0,J,St,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ut&&Xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,_t,Ot[0].width,Ot[0].height,Y.depth);for(let Q=0,ft=Ot.length;Q<ft;Q++)if(Mt=Ot[Q],_.format!==vn)if(J!==null)if(Ut){if(F)if(_.layerUpdates.size>0){const Lt=Tc(Mt.width,Mt.height,_.format,_.type);for(const Ct of _.layerUpdates){const Zt=Mt.data.subarray(Ct*Lt/Mt.data.BYTES_PER_ELEMENT,(Ct+1)*Lt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,Ct,Mt.width,Mt.height,1,J,Zt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Mt.width,Mt.height,Y.depth,J,Mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,_t,Mt.width,Mt.height,Y.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,Mt.width,Mt.height,Y.depth,J,St,Mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,_t,Mt.width,Mt.height,Y.depth,0,J,St,Mt.data)}else{Ut&&Xt&&e.texStorage2D(s.TEXTURE_2D,xt,_t,Ot[0].width,Ot[0].height);for(let Q=0,ft=Ot.length;Q<ft;Q++)Mt=Ot[Q],_.format!==vn?J!==null?Ut?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,Mt.width,Mt.height,J,Mt.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,_t,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,Mt.width,Mt.height,J,St,Mt.data):e.texImage2D(s.TEXTURE_2D,Q,_t,Mt.width,Mt.height,0,J,St,Mt.data)}else if(_.isDataArrayTexture)if(Ut){if(Xt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,xt,_t,Y.width,Y.height,Y.depth),F)if(_.layerUpdates.size>0){const Q=Tc(Y.width,Y.height,_.format,_.type);for(const ft of _.layerUpdates){const Lt=Y.data.subarray(ft*Q/Y.data.BYTES_PER_ELEMENT,(ft+1)*Q/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ft,Y.width,Y.height,1,J,St,Lt)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,J,St,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,_t,Y.width,Y.height,Y.depth,0,J,St,Y.data);else if(_.isData3DTexture)Ut?(Xt&&e.texStorage3D(s.TEXTURE_3D,xt,_t,Y.width,Y.height,Y.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,J,St,Y.data)):e.texImage3D(s.TEXTURE_3D,0,_t,Y.width,Y.height,Y.depth,0,J,St,Y.data);else if(_.isFramebufferTexture){if(Xt)if(Ut)e.texStorage2D(s.TEXTURE_2D,xt,_t,Y.width,Y.height);else{let Q=Y.width,ft=Y.height;for(let Lt=0;Lt<xt;Lt++)e.texImage2D(s.TEXTURE_2D,Lt,_t,Q,ft,0,J,St,null),Q>>=1,ft>>=1}}else if(Ot.length>0){if(Ut&&Xt){const Q=ct(Ot[0]);e.texStorage2D(s.TEXTURE_2D,xt,_t,Q.width,Q.height)}for(let Q=0,ft=Ot.length;Q<ft;Q++)Mt=Ot[Q],Ut?F&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,J,St,Mt):e.texImage2D(s.TEXTURE_2D,Q,_t,J,St,Mt);_.generateMipmaps=!1}else if(Ut){if(Xt){const Q=ct(Y);e.texStorage2D(s.TEXTURE_2D,xt,_t,Q.width,Q.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,J,St,Y)}else e.texImage2D(s.TEXTURE_2D,0,_t,J,St,Y);p(_)&&m(it),Dt.__version=at.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function mt(P,_,H){if(_.image.length!==6)return;const it=Nt(P,_),lt=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);const at=n.get(lt);if(lt.version!==at.__version||it===!0){e.activeTexture(s.TEXTURE0+H);const Dt=oe.getPrimaries(oe.workingColorSpace),wt=_.colorSpace===Yn?null:oe.getPrimaries(_.colorSpace),k=_.colorSpace===Yn||Dt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);const st=_.isCompressedTexture||_.image[0].isCompressedTexture,Y=_.image[0]&&_.image[0].isDataTexture,J=[];for(let ft=0;ft<6;ft++)!st&&!Y?J[ft]=v(_.image[ft],!0,i.maxCubemapSize):J[ft]=Y?_.image[ft].image:_.image[ft],J[ft]=vt(_,J[ft]);const St=J[0],_t=o.convert(_.format,_.colorSpace),Mt=o.convert(_.type),Ot=S(_.internalFormat,_t,Mt,_.colorSpace),Ut=_.isVideoTexture!==!0,Xt=at.__version===void 0||it===!0,F=lt.dataReady;let xt=I(_,St);At(s.TEXTURE_CUBE_MAP,_);let Q;if(st){Ut&&Xt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,Ot,St.width,St.height);for(let ft=0;ft<6;ft++){Q=J[ft].mipmaps;for(let Lt=0;Lt<Q.length;Lt++){const Ct=Q[Lt];_.format!==vn?_t!==null?Ut?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt,0,0,Ct.width,Ct.height,_t,Ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt,Ot,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt,0,0,Ct.width,Ct.height,_t,Mt,Ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt,Ot,Ct.width,Ct.height,0,_t,Mt,Ct.data)}}}else{if(Q=_.mipmaps,Ut&&Xt){Q.length>0&&xt++;const ft=ct(J[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,xt,Ot,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Y){Ut?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,J[ft].width,J[ft].height,_t,Mt,J[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ot,J[ft].width,J[ft].height,0,_t,Mt,J[ft].data);for(let Lt=0;Lt<Q.length;Lt++){const Zt=Q[Lt].image[ft].image;Ut?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt+1,0,0,Zt.width,Zt.height,_t,Mt,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt+1,Ot,Zt.width,Zt.height,0,_t,Mt,Zt.data)}}else{Ut?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,_t,Mt,J[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,Ot,_t,Mt,J[ft]);for(let Lt=0;Lt<Q.length;Lt++){const Ct=Q[Lt];Ut?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt+1,0,0,_t,Mt,Ct.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt+1,Ot,_t,Mt,Ct.image[ft])}}}p(_)&&m(s.TEXTURE_CUBE_MAP),at.__version=lt.version,_.onUpdate&&_.onUpdate(_)}P.__version=_.version}function yt(P,_,H,it,lt,at){const Dt=o.convert(H.format,H.colorSpace),wt=o.convert(H.type),k=S(H.internalFormat,Dt,wt,H.colorSpace),st=n.get(_),Y=n.get(H);if(Y.__renderTarget=_,!st.__hasExternalTextures){const J=Math.max(1,_.width>>at),St=Math.max(1,_.height>>at);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,at,k,J,St,_.depth,0,Dt,wt,null):e.texImage2D(lt,at,k,J,St,0,Dt,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),nt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,lt,Y.__webglTexture,0,V(_)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,lt,Y.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(P,_,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),_.depthBuffer){const it=_.depthTexture,lt=it&&it.isDepthTexture?it.type:null,at=M(_.stencilBuffer,lt),Dt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=V(_);nt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,at,_.width,_.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,at,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,at,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,P)}else{const it=_.textures;for(let lt=0;lt<it.length;lt++){const at=it[lt],Dt=o.convert(at.format,at.colorSpace),wt=o.convert(at.type),k=S(at.internalFormat,Dt,wt,at.colorSpace),st=V(_);H&&nt(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,k,_.width,_.height):nt(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,k,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,k,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(P,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(_.depthTexture);it.__renderTarget=_,(!it.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),O(_.depthTexture,0);const lt=it.__webglTexture,at=V(_);if(_.depthTexture.format===ss)nt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,lt,0);else if(_.depthTexture.format===Ei)nt(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0,at):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Bt(P){const _=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==P.depthTexture){const it=P.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),it){const lt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,it.removeEventListener("dispose",lt)};it.addEventListener("dispose",lt),_.__depthDisposeCallback=lt}_.__boundDepthTexture=it}if(P.depthTexture&&!_.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Et(_.__webglFramebuffer,P)}else if(H){_.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[it]),_.__webglDepthbuffer[it]===void 0)_.__webglDepthbuffer[it]=s.createRenderbuffer(),ut(_.__webglDepthbuffer[it],P,!1);else{const lt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=_.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,at)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),ut(_.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(P,_,H){const it=n.get(P);_!==void 0&&yt(it.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Bt(P)}function Vt(P){const _=P.texture,H=n.get(P),it=n.get(_);P.addEventListener("dispose",C);const lt=P.textures,at=P.isWebGLCubeRenderTarget===!0,Dt=lt.length>1;if(Dt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=_.version,r.memory.textures++),at){H.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer[wt]=[];for(let k=0;k<_.mipmaps.length;k++)H.__webglFramebuffer[wt][k]=s.createFramebuffer()}else H.__webglFramebuffer[wt]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){H.__webglFramebuffer=[];for(let wt=0;wt<_.mipmaps.length;wt++)H.__webglFramebuffer[wt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let wt=0,k=lt.length;wt<k;wt++){const st=n.get(lt[wt]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&nt(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let wt=0;wt<lt.length;wt++){const k=lt[wt];H.__webglColorRenderbuffer[wt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[wt]);const st=o.convert(k.format,k.colorSpace),Y=o.convert(k.type),J=S(k.internalFormat,st,Y,k.colorSpace,P.isXRRenderTarget===!0),St=V(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,St,J,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,H.__webglColorRenderbuffer[wt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),At(s.TEXTURE_CUBE_MAP,_);for(let wt=0;wt<6;wt++)if(_.mipmaps&&_.mipmaps.length>0)for(let k=0;k<_.mipmaps.length;k++)yt(H.__webglFramebuffer[wt][k],P,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,k);else yt(H.__webglFramebuffer[wt],P,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);p(_)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let wt=0,k=lt.length;wt<k;wt++){const st=lt[wt],Y=n.get(st);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture),At(s.TEXTURE_2D,st),yt(H.__webglFramebuffer,P,st,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,0),p(st)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let wt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(wt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,it.__webglTexture),At(wt,_),_.mipmaps&&_.mipmaps.length>0)for(let k=0;k<_.mipmaps.length;k++)yt(H.__webglFramebuffer[k],P,_,s.COLOR_ATTACHMENT0,wt,k);else yt(H.__webglFramebuffer,P,_,s.COLOR_ATTACHMENT0,wt,0);p(_)&&m(wt),e.unbindTexture()}P.depthBuffer&&Bt(P)}function pt(P){const _=P.textures;for(let H=0,it=_.length;H<it;H++){const lt=_[H];if(p(lt)){const at=x(P),Dt=n.get(lt).__webglTexture;e.bindTexture(at,Dt),m(at),e.unbindTexture()}}}const R=[],w=[];function Z(P){if(P.samples>0){if(nt(P)===!1){const _=P.textures,H=P.width,it=P.height;let lt=s.COLOR_BUFFER_BIT;const at=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(P),wt=_.length>1;if(wt)for(let k=0;k<_.length;k++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+k,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+k,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let k=0;k<_.length;k++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),wt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[k]);const st=n.get(_[k]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,lt,s.NEAREST),l===!0&&(R.length=0,w.length=0,R.push(s.COLOR_ATTACHMENT0+k),P.depthBuffer&&P.resolveDepthBuffer===!1&&(R.push(at),w.push(at),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,w)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,R))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),wt)for(let k=0;k<_.length;k++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+k,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[k]);const st=n.get(_[k]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+k,s.TEXTURE_2D,st,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const _=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function V(P){return Math.min(i.maxSamples,P.samples)}function nt(P){const _=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function j(P){const _=r.render.frame;h.get(P)!==_&&(h.set(P,_),P.update())}function vt(P,_){const H=P.colorSpace,it=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==hs&&H!==Yn&&(oe.getTransfer(H)===pe?(it!==vn||lt!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),_}function ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=q,this.setTextureCube=B,this.rebindTextures=Tt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=nt}function wv(s,t){function e(n,i=Yn){let o;const r=oe.getTransfer(i);if(n===Dn)return s.UNSIGNED_BYTE;if(n===il)return s.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return s.BYTE;if(n===Hh)return s.SHORT;if(n===Us)return s.UNSIGNED_SHORT;if(n===nl)return s.INT;if(n===_i)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===xn)return s.HALF_FLOAT;if(n===Wh)return s.ALPHA;if(n===Yh)return s.RGB;if(n===vn)return s.RGBA;if(n===Xh)return s.LUMINANCE;if(n===$h)return s.LUMINANCE_ALPHA;if(n===ss)return s.DEPTH_COMPONENT;if(n===Ei)return s.DEPTH_STENCIL;if(n===ol)return s.RED;if(n===al)return s.RED_INTEGER;if(n===qh)return s.RG;if(n===rl)return s.RG_INTEGER;if(n===ll)return s.RGBA_INTEGER;if(n===Lo||n===Io||n===Do||n===No)if(r===pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Lo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Lo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pr||n===mr||n===gr||n===vr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===pr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xr||n===yr||n===Mr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===xr||n===yr)return r===pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Mr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sr||n===br||n===wr||n===_r||n===Tr||n===Er||n===Ar||n===Cr||n===Rr||n===Pr||n===Lr||n===Ir||n===Dr||n===Nr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Sr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===br)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_r)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Er)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ar)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ir)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nr)return r===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===kr||n===zr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ko)return r===pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===Ur||n===Fr||n===Br)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ko)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ur)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Br)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new le({vertexShader:_v,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new X(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Av extends fs{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new Ev,p=e.getContextAttributes();let m=null,x=null;const S=[],M=[],I=new rt;let T=null;const C=new fn;C.viewport=new _e;const E=new fn;E.viewport=new _e;const b=[C,E],y=new $f;let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let mt=S[et];return mt===void 0&&(mt=new Pa,S[et]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(et){let mt=S[et];return mt===void 0&&(mt=new Pa,S[et]=mt),mt.getGripSpace()},this.getHand=function(et){let mt=S[et];return mt===void 0&&(mt=new Pa,S[et]=mt),mt.getHandSpace()};function z(et){const mt=M.indexOf(et.inputSource);if(mt===-1)return;const yt=S[mt];yt!==void 0&&(yt.update(et.inputSource,et.frame,c||r),yt.dispatchEvent({type:et.type,data:et.inputSource}))}function U(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",O);for(let et=0;et<S.length;et++){const mt=M[et];mt!==null&&(M[et]=null,S[et].disconnect(mt))}A=null,N=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,i=null,x=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){o=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",U),i.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,ut=null,Et=null;p.depth&&(Et=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=p.stencil?Ei:ss,ut=p.stencil?Ti:_i);const Bt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:o};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Bt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new tn(f.textureWidth,f.textureHeight,{format:vn,type:Dn,depthTexture:new ml(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const yt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new tn(d.framebufferWidth,d.framebufferHeight,{format:vn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),Nt.setContext(i),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(et){for(let mt=0;mt<et.removed.length;mt++){const yt=et.removed[mt],ut=M.indexOf(yt);ut>=0&&(M[ut]=null,S[ut].disconnect(yt))}for(let mt=0;mt<et.added.length;mt++){const yt=et.added[mt];let ut=M.indexOf(yt);if(ut===-1){for(let Bt=0;Bt<S.length;Bt++)if(Bt>=M.length){M.push(yt),ut=Bt;break}else if(M[Bt]===null){M[Bt]=yt,ut=Bt;break}if(ut===-1)break}const Et=S[ut];Et&&Et.connect(yt)}}const G=new D,q=new D;function B(et,mt,yt){G.setFromMatrixPosition(mt.matrixWorld),q.setFromMatrixPosition(yt.matrixWorld);const ut=G.distanceTo(q),Et=mt.projectionMatrix.elements,Bt=yt.projectionMatrix.elements,Tt=Et[14]/(Et[10]-1),Vt=Et[14]/(Et[10]+1),pt=(Et[9]+1)/Et[5],R=(Et[9]-1)/Et[5],w=(Et[8]-1)/Et[0],Z=(Bt[8]+1)/Bt[0],V=Tt*w,nt=Tt*Z,j=ut/(-w+Z),vt=j*-w;if(mt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(vt),et.translateZ(j),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Et[10]===-1)et.projectionMatrix.copy(mt.projectionMatrix),et.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{const ct=Tt+j,P=Vt+j,_=V-vt,H=nt+(ut-vt),it=pt*Vt/P*ct,lt=R*Vt/P*ct;et.projectionMatrix.makePerspective(_,H,it,lt,ct,P),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function K(et,mt){mt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(mt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let mt=et.near,yt=et.far;v.texture!==null&&(v.depthNear>0&&(mt=v.depthNear),v.depthFar>0&&(yt=v.depthFar)),y.near=E.near=C.near=mt,y.far=E.far=C.far=yt,(A!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,N=y.far),C.layers.mask=et.layers.mask|2,E.layers.mask=et.layers.mask|4,y.layers.mask=C.layers.mask|E.layers.mask;const ut=et.parent,Et=y.cameras;K(y,ut);for(let Bt=0;Bt<Et.length;Bt++)K(Et[Bt],ut);Et.length===2?B(y,C,E):y.projectionMatrix.copy(C.projectionMatrix),ht(et,y,ut)};function ht(et,mt,yt){yt===null?et.matrix.copy(mt.matrixWorld):(et.matrix.copy(yt.matrixWorld),et.matrix.invert(),et.matrix.multiply(mt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(mt.projectionMatrix),et.projectionMatrixInverse.copy(mt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Gr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(et){l=et,f!==null&&(f.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let gt=null;function At(et,mt){if(h=mt.getViewerPose(c||r),g=mt,h!==null){const yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let ut=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let Tt=0;Tt<yt.length;Tt++){const Vt=yt[Tt];let pt=null;if(d!==null)pt=d.getViewport(Vt);else{const w=u.getViewSubImage(f,Vt);pt=w.viewport,Tt===0&&(t.setRenderTargetTextures(x,w.colorTexture,f.ignoreDepthValues?void 0:w.depthStencilTexture),t.setRenderTarget(x))}let R=b[Tt];R===void 0&&(R=new fn,R.layers.enable(Tt),R.viewport=new _e,b[Tt]=R),R.matrix.fromArray(Vt.transform.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale),R.projectionMatrix.fromArray(Vt.projectionMatrix),R.projectionMatrixInverse.copy(R.projectionMatrix).invert(),R.viewport.set(pt.x,pt.y,pt.width,pt.height),Tt===0&&(y.matrix.copy(R.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(R)}const Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const Tt=u.getDepthInformation(yt[0]);Tt&&Tt.isValid&&Tt.texture&&v.init(t,Tt,i.renderState)}}for(let yt=0;yt<S.length;yt++){const ut=M[yt],Et=S[yt];ut!==null&&Et!==void 0&&Et.update(ut,mt,c||r)}gt&&gt(et,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),g=null}const Nt=new vu;Nt.setAnimationLoop(At),this.setAnimationLoop=function(et){gt=et},this.dispose=function(){}}}const gi=new rn,Cv=new ae;function Rv(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,iu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,S,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ke&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ke&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),S=x.envMap,M=x.envMapRotation;S&&(p.envMap.value=S,gi.copy(M),gi.x*=-1,gi.y*=-1,gi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),p.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(gi)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Pv(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){const M=S.program;n.uniformBlockBinding(x,M)}function c(x,S){let M=i[x.id];M===void 0&&(g(x),M=h(x),i[x.id]=M,x.addEventListener("dispose",p));const I=S.program;n.updateUBOMapping(x,I);const T=t.render.frame;o[x.id]!==T&&(f(x),o[x.id]=T)}function h(x){const S=u();x.__bindingPointIndex=S;const M=s.createBuffer(),I=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,I,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,M),M}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const S=i[x.id],M=x.uniforms,I=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let T=0,C=M.length;T<C;T++){const E=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,y=E.length;b<y;b++){const A=E[b];if(d(A,T,b,I)===!0){const N=A.__offset,z=Array.isArray(A.value)?A.value:[A.value];let U=0;for(let O=0;O<z.length;O++){const G=z[O],q=v(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,N+U,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,S,M,I){const T=x.value,C=S+"_"+M;if(I[C]===void 0)return typeof T=="number"||typeof T=="boolean"?I[C]=T:I[C]=T.clone(),!0;{const E=I[C];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return I[C]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(x){const S=x.uniforms;let M=0;const I=16;for(let C=0,E=S.length;C<E;C++){const b=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,A=b.length;y<A;y++){const N=b[y],z=Array.isArray(N.value)?N.value:[N.value];for(let U=0,O=z.length;U<O;U++){const G=z[U],q=v(G),B=M%I,K=B%q.boundary,ht=B+K;M+=K,ht!==0&&I-ht<q.storage&&(M+=I-ht),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=q.storage}}}const T=M%I;return T>0&&(M+=I-T),x.__size=M,x.__cache={},this}function v(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){const S=x.target;S.removeEventListener("dispose",p);const M=r.indexOf(S.__bindingPointIndex);r.splice(M,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete o[S.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);r=[],i={},o={}}return{bind:l,update:c,dispose:m}}class Lv{constructor(t={}){const{canvas:e=Ed(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qe,this.toneMapping=si,this.toneMappingExposure=1;const M=this;let I=!1,T=0,C=0,E=null,b=-1,y=null;const A=new _e,N=new _e;let z=null;const U=new dt(0);let O=0,G=e.width,q=e.height,B=1,K=null,ht=null;const gt=new _e(0,0,G,q),At=new _e(0,0,G,q);let Nt=!1;const et=new pl;let mt=!1,yt=!1;this.transmissionResolutionScale=1;const ut=new ae,Et=new ae,Bt=new D,Tt=new _e,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function R(){return E===null?B:1}let w=n;function Z(L,W){return e.getContext(L,W)}try{const L={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${tl}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),w===null){const W="webgl2";if(w=Z(W,L),w===null)throw Z(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let V,nt,j,vt,ct,P,_,H,it,lt,at,Dt,wt,k,st,Y,J,St,_t,Mt,Ot,Ut,Xt,F;function xt(){V=new G0(w),V.init(),Ut=new wv(w,V),nt=new N0(w,V,t,Ut),j=new Sv(w,V),nt.reverseDepthBuffer&&f&&j.buffers.depth.setReversed(!0),vt=new W0(w),ct=new lv,P=new bv(w,V,j,ct,nt,Ut,vt),_=new z0(M),H=new O0(M),it=new jf(w),Xt=new I0(w,it),lt=new H0(w,it,vt,Xt),at=new X0(w,lt,it,vt),_t=new Y0(w,nt,P),Y=new k0(ct),Dt=new rv(M,_,H,V,nt,Xt,Y),wt=new Rv(M,ct),k=new hv,st=new gv(V),St=new L0(M,_,H,j,at,d,l),J=new yv(M,at,nt),F=new Pv(w,vt,nt,j),Mt=new D0(w,V,vt),Ot=new V0(w,V,vt),vt.programs=Dt.programs,M.capabilities=nt,M.extensions=V,M.properties=ct,M.renderLists=k,M.shadowMap=J,M.state=j,M.info=vt}xt();const Q=new Av(M,w);this.xr=Q,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const L=V.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=V.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(L){L!==void 0&&(B=L,this.setSize(G,q,!1))},this.getSize=function(L){return L.set(G,q)},this.setSize=function(L,W,tt=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=L,q=W,e.width=Math.floor(L*B),e.height=Math.floor(W*B),tt===!0&&(e.style.width=L+"px",e.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(G*B,q*B).floor()},this.setDrawingBufferSize=function(L,W,tt){G=L,q=W,B=tt,e.width=Math.floor(L*tt),e.height=Math.floor(W*tt),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(A)},this.getViewport=function(L){return L.copy(gt)},this.setViewport=function(L,W,tt,ot){L.isVector4?gt.set(L.x,L.y,L.z,L.w):gt.set(L,W,tt,ot),j.viewport(A.copy(gt).multiplyScalar(B).round())},this.getScissor=function(L){return L.copy(At)},this.setScissor=function(L,W,tt,ot){L.isVector4?At.set(L.x,L.y,L.z,L.w):At.set(L,W,tt,ot),j.scissor(N.copy(At).multiplyScalar(B).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(L){j.setScissorTest(Nt=L)},this.setOpaqueSort=function(L){K=L},this.setTransparentSort=function(L){ht=L},this.getClearColor=function(L){return L.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,tt=!0){let ot=0;if(L){let $=!1;if(E!==null){const bt=E.texture.format;$=bt===ll||bt===rl||bt===al}if($){const bt=E.texture.type,It=bt===Dn||bt===_i||bt===Us||bt===Ti||bt===il||bt===sl,kt=St.getClearColor(),Ft=St.getClearAlpha(),jt=kt.r,Jt=kt.g,Wt=kt.b;It?(g[0]=jt,g[1]=Jt,g[2]=Wt,g[3]=Ft,w.clearBufferuiv(w.COLOR,0,g)):(v[0]=jt,v[1]=Jt,v[2]=Wt,v[3]=Ft,w.clearBufferiv(w.COLOR,0,v))}else ot|=w.COLOR_BUFFER_BIT}W&&(ot|=w.DEPTH_BUFFER_BIT),tt&&(ot|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),St.dispose(),k.dispose(),st.dispose(),ct.dispose(),_.dispose(),H.dispose(),at.dispose(),Xt.dispose(),F.dispose(),Dt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Cl),Q.removeEventListener("sessionend",Rl),ci.stop()};function ft(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const L=vt.autoReset,W=J.enabled,tt=J.autoUpdate,ot=J.needsUpdate,$=J.type;xt(),vt.autoReset=L,J.enabled=W,J.autoUpdate=tt,J.needsUpdate=ot,J.type=$}function Ct(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Zt(L){const W=L.target;W.removeEventListener("dispose",Zt),ue(W)}function ue(L){Ce(L),ct.remove(L)}function Ce(L){const W=ct.get(L).programs;W!==void 0&&(W.forEach(function(tt){Dt.releaseProgram(tt)}),L.isShaderMaterial&&Dt.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,tt,ot,$,bt){W===null&&(W=Vt);const It=$.isMesh&&$.matrixWorld.determinant()<0,kt=Bu(L,W,tt,ot,$);j.setMaterial(ot,It);let Ft=tt.index,jt=1;if(ot.wireframe===!0){if(Ft=lt.getWireframeAttribute(tt),Ft===void 0)return;jt=2}const Jt=tt.drawRange,Wt=tt.attributes.position;let se=Jt.start*jt,de=(Jt.start+Jt.count)*jt;bt!==null&&(se=Math.max(se,bt.start*jt),de=Math.min(de,(bt.start+bt.count)*jt)),Ft!==null?(se=Math.max(se,0),de=Math.min(de,Ft.count)):Wt!=null&&(se=Math.max(se,0),de=Math.min(de,Wt.count));const Re=de-se;if(Re<0||Re===1/0)return;Xt.setup($,ot,kt,tt,Ft);let be,re=Mt;if(Ft!==null&&(be=it.get(Ft),re=Ot,re.setIndex(be)),$.isMesh)ot.wireframe===!0?(j.setLineWidth(ot.wireframeLinewidth*R()),re.setMode(w.LINES)):re.setMode(w.TRIANGLES);else if($.isLine){let Yt=ot.linewidth;Yt===void 0&&(Yt=1),j.setLineWidth(Yt*R()),$.isLineSegments?re.setMode(w.LINES):$.isLineLoop?re.setMode(w.LINE_LOOP):re.setMode(w.LINE_STRIP)}else $.isPoints?re.setMode(w.POINTS):$.isSprite&&re.setMode(w.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)xi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),re.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))re.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Yt=$._multiDrawStarts,Ue=$._multiDrawCounts,fe=$._multiDrawCount,yn=Ft?it.get(Ft).bytesPerElement:1,Li=ct.get(ot).currentProgram.getUniforms();for(let en=0;en<fe;en++)Li.setValue(w,"_gl_DrawID",en),re.render(Yt[en]/yn,Ue[en])}else if($.isInstancedMesh)re.renderInstances(se,Re,$.count);else if(tt.isInstancedBufferGeometry){const Yt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Ue=Math.min(tt.instanceCount,Yt);re.renderInstances(se,Re,Ue)}else re.render(se,Re)};function ce(L,W,tt){L.transparent===!0&&L.side===xe&&L.forceSinglePass===!1?(L.side=Ke,L.needsUpdate=!0,Vs(L,W,tt),L.side=ri,L.needsUpdate=!0,Vs(L,W,tt),L.side=xe):Vs(L,W,tt)}this.compile=function(L,W,tt=null){tt===null&&(tt=L),m=st.get(tt),m.init(W),S.push(m),tt.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),L!==tt&&L.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();const ot=new Set;return L.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const bt=$.material;if(bt)if(Array.isArray(bt))for(let It=0;It<bt.length;It++){const kt=bt[It];ce(kt,tt,$),ot.add(kt)}else ce(bt,tt,$),ot.add(bt)}),m=S.pop(),ot},this.compileAsync=function(L,W,tt=null){const ot=this.compile(L,W,tt);return new Promise($=>{function bt(){if(ot.forEach(function(It){ct.get(It).currentProgram.isReady()&&ot.delete(It)}),ot.size===0){$(L);return}setTimeout(bt,10)}V.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let We=null;function zn(L){We&&We(L)}function Cl(){ci.stop()}function Rl(){ci.start()}const ci=new vu;ci.setAnimationLoop(zn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(L){We=L,Q.setAnimationLoop(L),L===null?ci.stop():ci.start()},Q.addEventListener("sessionstart",Cl),Q.addEventListener("sessionend",Rl),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(W),W=Q.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,W,E),m=st.get(L,S.length),m.init(W),S.push(m),Et.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),et.setFromProjectionMatrix(Et),yt=this.localClippingEnabled,mt=Y.init(this.clippingPlanes,yt),p=k.get(L,x.length),p.init(),x.push(p),Q.enabled===!0&&Q.isPresenting===!0){const bt=M.xr.getDepthSensingMesh();bt!==null&&aa(bt,W,-1/0,M.sortObjects)}aa(L,W,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(K,ht),pt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,pt&&St.addToRenderList(p,L),this.info.render.frame++,mt===!0&&Y.beginShadows();const tt=m.state.shadowsArray;J.render(tt,L,W),mt===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=p.opaque,$=p.transmissive;if(m.setupLights(),W.isArrayCamera){const bt=W.cameras;if($.length>0)for(let It=0,kt=bt.length;It<kt;It++){const Ft=bt[It];Ll(ot,$,L,Ft)}pt&&St.render(L);for(let It=0,kt=bt.length;It<kt;It++){const Ft=bt[It];Pl(p,L,Ft,Ft.viewport)}}else $.length>0&&Ll(ot,$,L,W),pt&&St.render(L),Pl(p,L,W);E!==null&&C===0&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(M,L,W),Xt.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],mt===!0&&Y.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function aa(L,W,tt,ot){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)tt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||et.intersectsSprite(L)){ot&&Tt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Et);const It=at.update(L),kt=L.material;kt.visible&&p.push(L,It,kt,tt,Tt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||et.intersectsObject(L))){const It=at.update(L),kt=L.material;if(ot&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Tt.copy(L.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Tt.copy(It.boundingSphere.center)),Tt.applyMatrix4(L.matrixWorld).applyMatrix4(Et)),Array.isArray(kt)){const Ft=It.groups;for(let jt=0,Jt=Ft.length;jt<Jt;jt++){const Wt=Ft[jt],se=kt[Wt.materialIndex];se&&se.visible&&p.push(L,It,se,tt,Tt.z,Wt)}}else kt.visible&&p.push(L,It,kt,tt,Tt.z,null)}}const bt=L.children;for(let It=0,kt=bt.length;It<kt;It++)aa(bt[It],W,tt,ot)}function Pl(L,W,tt,ot){const $=L.opaque,bt=L.transmissive,It=L.transparent;m.setupLightsView(tt),mt===!0&&Y.setGlobalState(M.clippingPlanes,tt),ot&&j.viewport(A.copy(ot)),$.length>0&&Hs($,W,tt),bt.length>0&&Hs(bt,W,tt),It.length>0&&Hs(It,W,tt),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Ll(L,W,tt,ot){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ot.id]===void 0&&(m.state.transmissionRenderTarget[ot.id]=new tn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?xn:Dn,minFilter:bi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const bt=m.state.transmissionRenderTarget[ot.id],It=ot.viewport||A;bt.setSize(It.z*M.transmissionResolutionScale,It.w*M.transmissionResolutionScale);const kt=M.getRenderTarget();M.setRenderTarget(bt),M.getClearColor(U),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),pt&&St.render(tt);const Ft=M.toneMapping;M.toneMapping=si;const jt=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),m.setupLightsView(ot),mt===!0&&Y.setGlobalState(M.clippingPlanes,ot),Hs(L,tt,ot),P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt),V.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Wt=0,se=W.length;Wt<se;Wt++){const de=W[Wt],Re=de.object,be=de.geometry,re=de.material,Yt=de.group;if(re.side===xe&&Re.layers.test(ot.layers)){const Ue=re.side;re.side=Ke,re.needsUpdate=!0,Il(Re,tt,ot,be,re,Yt),re.side=Ue,re.needsUpdate=!0,Jt=!0}}Jt===!0&&(P.updateMultisampleRenderTarget(bt),P.updateRenderTargetMipmap(bt))}M.setRenderTarget(kt),M.setClearColor(U,O),jt!==void 0&&(ot.viewport=jt),M.toneMapping=Ft}function Hs(L,W,tt){const ot=W.isScene===!0?W.overrideMaterial:null;for(let $=0,bt=L.length;$<bt;$++){const It=L[$],kt=It.object,Ft=It.geometry,jt=ot===null?It.material:ot,Jt=It.group;kt.layers.test(tt.layers)&&Il(kt,W,tt,Ft,jt,Jt)}}function Il(L,W,tt,ot,$,bt){L.onBeforeRender(M,W,tt,ot,$,bt),L.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),$.onBeforeRender(M,W,tt,ot,L,bt),$.transparent===!0&&$.side===xe&&$.forceSinglePass===!1?($.side=Ke,$.needsUpdate=!0,M.renderBufferDirect(tt,W,ot,$,L,bt),$.side=ri,$.needsUpdate=!0,M.renderBufferDirect(tt,W,ot,$,L,bt),$.side=xe):M.renderBufferDirect(tt,W,ot,$,L,bt),L.onAfterRender(M,W,tt,ot,$,bt)}function Vs(L,W,tt){W.isScene!==!0&&(W=Vt);const ot=ct.get(L),$=m.state.lights,bt=m.state.shadowsArray,It=$.state.version,kt=Dt.getParameters(L,$.state,bt,W,tt),Ft=Dt.getProgramCacheKey(kt);let jt=ot.programs;ot.environment=L.isMeshStandardMaterial?W.environment:null,ot.fog=W.fog,ot.envMap=(L.isMeshStandardMaterial?H:_).get(L.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,jt===void 0&&(L.addEventListener("dispose",Zt),jt=new Map,ot.programs=jt);let Jt=jt.get(Ft);if(Jt!==void 0){if(ot.currentProgram===Jt&&ot.lightsStateVersion===It)return Nl(L,kt),Jt}else kt.uniforms=Dt.getUniforms(L),L.onBeforeCompile(kt,M),Jt=Dt.acquireProgram(kt,Ft),jt.set(Ft,Jt),ot.uniforms=kt.uniforms;const Wt=ot.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Wt.clippingPlanes=Y.uniform),Nl(L,kt),ot.needsLights=Gu(L),ot.lightsStateVersion=It,ot.needsLights&&(Wt.ambientLightColor.value=$.state.ambient,Wt.lightProbe.value=$.state.probe,Wt.directionalLights.value=$.state.directional,Wt.directionalLightShadows.value=$.state.directionalShadow,Wt.spotLights.value=$.state.spot,Wt.spotLightShadows.value=$.state.spotShadow,Wt.rectAreaLights.value=$.state.rectArea,Wt.ltc_1.value=$.state.rectAreaLTC1,Wt.ltc_2.value=$.state.rectAreaLTC2,Wt.pointLights.value=$.state.point,Wt.pointLightShadows.value=$.state.pointShadow,Wt.hemisphereLights.value=$.state.hemi,Wt.directionalShadowMap.value=$.state.directionalShadowMap,Wt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Wt.spotShadowMap.value=$.state.spotShadowMap,Wt.spotLightMatrix.value=$.state.spotLightMatrix,Wt.spotLightMap.value=$.state.spotLightMap,Wt.pointShadowMap.value=$.state.pointShadowMap,Wt.pointShadowMatrix.value=$.state.pointShadowMatrix),ot.currentProgram=Jt,ot.uniformsList=null,Jt}function Dl(L){if(L.uniformsList===null){const W=L.currentProgram.getUniforms();L.uniformsList=zo.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function Nl(L,W){const tt=ct.get(L);tt.outputColorSpace=W.outputColorSpace,tt.batching=W.batching,tt.batchingColor=W.batchingColor,tt.instancing=W.instancing,tt.instancingColor=W.instancingColor,tt.instancingMorph=W.instancingMorph,tt.skinning=W.skinning,tt.morphTargets=W.morphTargets,tt.morphNormals=W.morphNormals,tt.morphColors=W.morphColors,tt.morphTargetsCount=W.morphTargetsCount,tt.numClippingPlanes=W.numClippingPlanes,tt.numIntersection=W.numClipIntersection,tt.vertexAlphas=W.vertexAlphas,tt.vertexTangents=W.vertexTangents,tt.toneMapping=W.toneMapping}function Bu(L,W,tt,ot,$){W.isScene!==!0&&(W=Vt),P.resetTextureUnits();const bt=W.fog,It=ot.isMeshStandardMaterial?W.environment:null,kt=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:hs,Ft=(ot.isMeshStandardMaterial?H:_).get(ot.envMap||It),jt=ot.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Jt=!!tt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Wt=!!tt.morphAttributes.position,se=!!tt.morphAttributes.normal,de=!!tt.morphAttributes.color;let Re=si;ot.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Re=M.toneMapping);const be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,re=be!==void 0?be.length:0,Yt=ct.get(ot),Ue=m.state.lights;if(mt===!0&&(yt===!0||L!==y)){const Ye=L===y&&ot.id===b;Y.setState(ot,L,Ye)}let fe=!1;ot.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ue.state.version||Yt.outputColorSpace!==kt||$.isBatchedMesh&&Yt.batching===!1||!$.isBatchedMesh&&Yt.batching===!0||$.isBatchedMesh&&Yt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Yt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Yt.instancing===!1||!$.isInstancedMesh&&Yt.instancing===!0||$.isSkinnedMesh&&Yt.skinning===!1||!$.isSkinnedMesh&&Yt.skinning===!0||$.isInstancedMesh&&Yt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Yt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Yt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Yt.instancingMorph===!1&&$.morphTexture!==null||Yt.envMap!==Ft||ot.fog===!0&&Yt.fog!==bt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Y.numPlanes||Yt.numIntersection!==Y.numIntersection)||Yt.vertexAlphas!==jt||Yt.vertexTangents!==Jt||Yt.morphTargets!==Wt||Yt.morphNormals!==se||Yt.morphColors!==de||Yt.toneMapping!==Re||Yt.morphTargetsCount!==re)&&(fe=!0):(fe=!0,Yt.__version=ot.version);let yn=Yt.currentProgram;fe===!0&&(yn=Vs(ot,W,$));let Li=!1,en=!1,vs=!1;const Me=yn.getUniforms(),ln=Yt.uniforms;if(j.useProgram(yn.program)&&(Li=!0,en=!0,vs=!0),ot.id!==b&&(b=ot.id,en=!0),Li||y!==L){j.buffers.depth.getReversed()?(ut.copy(L.projectionMatrix),Cd(ut),Rd(ut),Me.setValue(w,"projectionMatrix",ut)):Me.setValue(w,"projectionMatrix",L.projectionMatrix),Me.setValue(w,"viewMatrix",L.matrixWorldInverse);const Je=Me.map.cameraPosition;Je!==void 0&&Je.setValue(w,Bt.setFromMatrixPosition(L.matrixWorld)),nt.logarithmicDepthBuffer&&Me.setValue(w,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Me.setValue(w,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,en=!0,vs=!0)}if($.isSkinnedMesh){Me.setOptional(w,$,"bindMatrix"),Me.setOptional(w,$,"bindMatrixInverse");const Ye=$.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Me.setValue(w,"boneTexture",Ye.boneTexture,P))}$.isBatchedMesh&&(Me.setOptional(w,$,"batchingTexture"),Me.setValue(w,"batchingTexture",$._matricesTexture,P),Me.setOptional(w,$,"batchingIdTexture"),Me.setValue(w,"batchingIdTexture",$._indirectTexture,P),Me.setOptional(w,$,"batchingColorTexture"),$._colorsTexture!==null&&Me.setValue(w,"batchingColorTexture",$._colorsTexture,P));const cn=tt.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&_t.update($,tt,yn),(en||Yt.receiveShadow!==$.receiveShadow)&&(Yt.receiveShadow=$.receiveShadow,Me.setValue(w,"receiveShadow",$.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(ln.envMap.value=Ft,ln.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&W.environment!==null&&(ln.envMapIntensity.value=W.environmentIntensity),en&&(Me.setValue(w,"toneMappingExposure",M.toneMappingExposure),Yt.needsLights&&Ou(ln,vs),bt&&ot.fog===!0&&wt.refreshFogUniforms(ln,bt),wt.refreshMaterialUniforms(ln,ot,B,q,m.state.transmissionRenderTarget[L.id]),zo.upload(w,Dl(Yt),ln,P)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(zo.upload(w,Dl(Yt),ln,P),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Me.setValue(w,"center",$.center),Me.setValue(w,"modelViewMatrix",$.modelViewMatrix),Me.setValue(w,"normalMatrix",$.normalMatrix),Me.setValue(w,"modelMatrix",$.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Ye=ot.uniformsGroups;for(let Je=0,ra=Ye.length;Je<ra;Je++){const hi=Ye[Je];F.update(hi,yn),F.bind(hi,yn)}}return yn}function Ou(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function Gu(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,W,tt){ct.get(L.texture).__webglTexture=W,ct.get(L.depthTexture).__webglTexture=tt;const ot=ct.get(L);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=tt===void 0,ot.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,W){const tt=ct.get(L);tt.__webglFramebuffer=W,tt.__useDefaultFramebuffer=W===void 0};const Hu=w.createFramebuffer();this.setRenderTarget=function(L,W=0,tt=0){E=L,T=W,C=tt;let ot=!0,$=null,bt=!1,It=!1;if(L){const Ft=ct.get(L);if(Ft.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(w.FRAMEBUFFER,null),ot=!1;else if(Ft.__webglFramebuffer===void 0)P.setupRenderTarget(L);else if(Ft.__hasExternalTextures)P.rebindTextures(L,ct.get(L.texture).__webglTexture,ct.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Wt=L.depthTexture;if(Ft.__boundDepthTexture!==Wt){if(Wt!==null&&ct.has(Wt)&&(L.width!==Wt.image.width||L.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(L)}}const jt=L.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(It=!0);const Jt=ct.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Jt[W])?$=Jt[W][tt]:$=Jt[W],bt=!0):L.samples>0&&P.useMultisampledRTT(L)===!1?$=ct.get(L).__webglMultisampledFramebuffer:Array.isArray(Jt)?$=Jt[tt]:$=Jt,A.copy(L.viewport),N.copy(L.scissor),z=L.scissorTest}else A.copy(gt).multiplyScalar(B).floor(),N.copy(At).multiplyScalar(B).floor(),z=Nt;if(tt!==0&&($=Hu),j.bindFramebuffer(w.FRAMEBUFFER,$)&&ot&&j.drawBuffers(L,$),j.viewport(A),j.scissor(N),j.setScissorTest(z),bt){const Ft=ct.get(L.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ft.__webglTexture,tt)}else if(It){const Ft=ct.get(L.texture),jt=W;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ft.__webglTexture,tt,jt)}else if(L!==null&&tt!==0){const Ft=ct.get(L.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ft.__webglTexture,tt)}b=-1},this.readRenderTargetPixels=function(L,W,tt,ot,$,bt,It){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){j.bindFramebuffer(w.FRAMEBUFFER,kt);try{const Ft=L.texture,jt=Ft.format,Jt=Ft.type;if(!nt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-ot&&tt>=0&&tt<=L.height-$&&w.readPixels(W,tt,ot,$,Ut.convert(jt),Ut.convert(Jt),bt)}finally{const Ft=E!==null?ct.get(E).__webglFramebuffer:null;j.bindFramebuffer(w.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(L,W,tt,ot,$,bt,It){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&It!==void 0&&(kt=kt[It]),kt){const Ft=L.texture,jt=Ft.format,Jt=Ft.type;if(!nt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=L.width-ot&&tt>=0&&tt<=L.height-$){j.bindFramebuffer(w.FRAMEBUFFER,kt);const Wt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,Wt),w.bufferData(w.PIXEL_PACK_BUFFER,bt.byteLength,w.STREAM_READ),w.readPixels(W,tt,ot,$,Ut.convert(jt),Ut.convert(Jt),0);const se=E!==null?ct.get(E).__webglFramebuffer:null;j.bindFramebuffer(w.FRAMEBUFFER,se);const de=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Ad(w,de,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Wt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,bt),w.deleteBuffer(Wt),w.deleteSync(de),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,W=null,tt=0){L.isTexture!==!0&&(xi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,L=arguments[1]);const ot=Math.pow(2,-tt),$=Math.floor(L.image.width*ot),bt=Math.floor(L.image.height*ot),It=W!==null?W.x:0,kt=W!==null?W.y:0;P.setTexture2D(L,0),w.copyTexSubImage2D(w.TEXTURE_2D,tt,0,0,It,kt,$,bt),j.unbindTexture()};const Vu=w.createFramebuffer(),Wu=w.createFramebuffer();this.copyTextureToTexture=function(L,W,tt=null,ot=null,$=0,bt=null){L.isTexture!==!0&&(xi("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,L=arguments[1],W=arguments[2],bt=arguments[3]||0,tt=null),bt===null&&($!==0?(xi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=$,$=0):bt=0);let It,kt,Ft,jt,Jt,Wt,se,de,Re;const be=L.isCompressedTexture?L.mipmaps[bt]:L.image;if(tt!==null)It=tt.max.x-tt.min.x,kt=tt.max.y-tt.min.y,Ft=tt.isBox3?tt.max.z-tt.min.z:1,jt=tt.min.x,Jt=tt.min.y,Wt=tt.isBox3?tt.min.z:0;else{const cn=Math.pow(2,-$);It=Math.floor(be.width*cn),kt=Math.floor(be.height*cn),L.isDataArrayTexture?Ft=be.depth:L.isData3DTexture?Ft=Math.floor(be.depth*cn):Ft=1,jt=0,Jt=0,Wt=0}ot!==null?(se=ot.x,de=ot.y,Re=ot.z):(se=0,de=0,Re=0);const re=Ut.convert(W.format),Yt=Ut.convert(W.type);let Ue;W.isData3DTexture?(P.setTexture3D(W,0),Ue=w.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(P.setTexture2DArray(W,0),Ue=w.TEXTURE_2D_ARRAY):(P.setTexture2D(W,0),Ue=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,W.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,W.unpackAlignment);const fe=w.getParameter(w.UNPACK_ROW_LENGTH),yn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Li=w.getParameter(w.UNPACK_SKIP_PIXELS),en=w.getParameter(w.UNPACK_SKIP_ROWS),vs=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,be.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,be.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,jt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Jt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Wt);const Me=L.isDataArrayTexture||L.isData3DTexture,ln=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){const cn=ct.get(L),Ye=ct.get(W),Je=ct.get(cn.__renderTarget),ra=ct.get(Ye.__renderTarget);j.bindFramebuffer(w.READ_FRAMEBUFFER,Je.__webglFramebuffer),j.bindFramebuffer(w.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let hi=0;hi<Ft;hi++)Me&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ct.get(L).__webglTexture,$,Wt+hi),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ct.get(W).__webglTexture,bt,Re+hi)),w.blitFramebuffer(jt,Jt,It,kt,se,de,It,kt,w.DEPTH_BUFFER_BIT,w.NEAREST);j.bindFramebuffer(w.READ_FRAMEBUFFER,null),j.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if($!==0||L.isRenderTargetTexture||ct.has(L)){const cn=ct.get(L),Ye=ct.get(W);j.bindFramebuffer(w.READ_FRAMEBUFFER,Vu),j.bindFramebuffer(w.DRAW_FRAMEBUFFER,Wu);for(let Je=0;Je<Ft;Je++)Me?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,cn.__webglTexture,$,Wt+Je):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,cn.__webglTexture,$),ln?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ye.__webglTexture,bt,Re+Je):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ye.__webglTexture,bt),$!==0?w.blitFramebuffer(jt,Jt,It,kt,se,de,It,kt,w.COLOR_BUFFER_BIT,w.NEAREST):ln?w.copyTexSubImage3D(Ue,bt,se,de,Re+Je,jt,Jt,It,kt):w.copyTexSubImage2D(Ue,bt,se,de,jt,Jt,It,kt);j.bindFramebuffer(w.READ_FRAMEBUFFER,null),j.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else ln?L.isDataTexture||L.isData3DTexture?w.texSubImage3D(Ue,bt,se,de,Re,It,kt,Ft,re,Yt,be.data):W.isCompressedArrayTexture?w.compressedTexSubImage3D(Ue,bt,se,de,Re,It,kt,Ft,re,be.data):w.texSubImage3D(Ue,bt,se,de,Re,It,kt,Ft,re,Yt,be):L.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,bt,se,de,It,kt,re,Yt,be.data):L.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,bt,se,de,be.width,be.height,re,be.data):w.texSubImage2D(w.TEXTURE_2D,bt,se,de,It,kt,re,Yt,be);w.pixelStorei(w.UNPACK_ROW_LENGTH,fe),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,yn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Li),w.pixelStorei(w.UNPACK_SKIP_ROWS,en),w.pixelStorei(w.UNPACK_SKIP_IMAGES,vs),bt===0&&W.generateMipmaps&&w.generateMipmap(Ue),j.unbindTexture()},this.copyTextureToTexture3D=function(L,W,tt=null,ot=null,$=0){return L.isTexture!==!0&&(xi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,ot=arguments[1]||null,L=arguments[2],W=arguments[3],$=arguments[4]||0),xi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,W,tt,ot,$)},this.initRenderTarget=function(L){ct.get(L).__webglFramebuffer===void 0&&P.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),j.unbindTexture()},this.resetState=function(){T=0,C=0,E=null,j.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}function bl(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Be(s,t,e,n,i,o=.5){const r=new Float32Array(s*s),a=bl(i);let l=1,c=0;for(let h=0;h<n;h++){const u=Math.max(1,Math.round(t*(1<<h))),f=Math.max(1,Math.round(e*(1<<h))),d=new Float32Array(u*f);for(let g=0;g<d.length;g++)d[g]=a();for(let g=0;g<s;g++){const v=g*f/s,p=Math.floor(v),m=v-p,x=m*m*(3-2*m),S=p%f*u,M=(p+1)%f*u;for(let I=0;I<s;I++){const T=I*u/s,C=Math.floor(T),E=T-C,b=E*E*(3-2*E),y=C%u,A=(C+1)%u,N=d[S+y]+(d[S+A]-d[S+y])*b,z=d[M+y]+(d[M+A]-d[M+y])*b;r[g*s+I]+=(N+(z-N)*x)*l}}c+=l,l*=o}for(let h=0;h<r.length;h++)r[h]/=c;return r}function on(s,t,e,n=8){const i=document.createElement("canvas");i.width=s,i.height=s;const o=i.getContext("2d"),r=o.createImageData(s,s);r.data.set(t),o.putImageData(r,0,0);const a=new lu(i);return a.colorSpace=e?Qe:Yn,a.wrapS=En,a.wrapT=En,a.anisotropy=n,a.needsUpdate=!0,a}function Wn(s,t,e){const n=new Uint8ClampedArray(t*t*4);for(let i=0;i<t;i++){const o=(i-1+t)%t*t,r=(i+1)%t*t;for(let a=0;a<t;a++){const l=(a-1+t)%t,c=(a+1)%t,h=(s[i*t+c]-s[i*t+l])*e,u=(s[r+a]-s[o+a])*e,f=Math.hypot(h,u,1),d=(i*t+a)*4;n[d]=(-h/f*.5+.5)*255,n[d+1]=(u/f*.5+.5)*255,n[d+2]=(1/f*.5+.5)*255,n[d+3]=255}}return on(t,n,!1)}function wo(s,t,e=!0,n=!1){const i=document.createElement("canvas");i.width=s,i.height=s;const o=i.getContext("2d");t(o,s);const r=new lu(i);return e&&(r.colorSpace=Qe),r.wrapS=n?Tn:En,r.wrapT=n?Tn:En,r.anisotropy=8,r.needsUpdate=!0,r}const he=s=>s<0?0:s>1?1:s;function Iv(){const t=Be(1024,4,4,6,11,.56),e=Be(1024,96,96,3,12,.52),n=Be(1024,64,2,4,13,.5),i=Be(1024,3,3,4,14,.5),r=1024/4,a=new Float32Array(1024*1024),l=new Uint8ClampedArray(1024*1024*4),c=new Uint8ClampedArray(1024*1024*4);for(let h=0;h<1024;h++){const u=Math.floor(h/r),f=h-u*r;for(let d=0;d<1024;d++){const g=Math.floor(d/r),v=d-g*r,p=h*1024+d,m=Math.min(v,r-v,f,r-f),x=m<2.2?1:m<4.6?.42:0,S=m>=4.6&&m<8.5?.065:0,M=m<14?(1-m/14)*.045:0;let I=0,T=0;for(const O of[r*.14,r*.86])for(const G of[r*.14,r*.86]){const q=Math.hypot(v-O,f-G);q<4.2?I=Math.max(I,1-q/4.2):q<6.5&&(T=Math.max(T,1-(q-4.2)/2.3))}const C=((g*17+u*31)%7-3)*.014,E=f/r,b=he((n[p]-.5)*2.8)*(1-E)*.65,y=e[p]<.2?(.2-e[p])*.85:0,A=t[p];let N=.86+C+(A-.5)*.12+(e[p]-.5)*.055+S;N-=b*.075,N-=he((i[p]-.58)*2.2)*.045,N-=x*.24+M,N-=I*.22+T*.04,N-=y*.26,N=he(N),a[p]=A*.48+e[p]*.42+S*2.8-x*1.25-I*.85-y*.7;const z=p*4;l[z]=N*255*1,l[z+1]=N*255*.992,l[z+2]=N*255*.974,l[z+3]=255;const U=he(.58+(e[p]-.5)*.22-b*.24-C*2.2+x*.24);c[z]=255,c[z+1]=U*255,c[z+2]=0,c[z+3]=255}}return{map:on(1024,l,!0,16),normal:Wn(a,1024,3.2),rough:on(1024,c,!1,16)}}function Dv(){const o=bl(77),r=[],a=[],l=[],c=[];for(let v=0;v<128;v++)r.push(o()),a.push(o()),l.push(o()),c.push(o());const h=Be(1024,4,8,5,78,.5),u=Be(1024,24,24,3,79,.5),f=new Uint8ClampedArray(1024*1024*4),d=new Uint8ClampedArray(1024*1024*4),g=new Float32Array(1024*1024);for(let v=0;v<1024;v++){const p=Math.floor(v/64),m=v-p*64;for(let x=0;x<1024;x++){const S=Math.floor(x/128),M=x-S*128,I=v*1024+x,T=I*4,C=p*8+S;let E,b,y,A,N,z;const U=64*.27,O=M<5||M>123,G=m>=U&&m<U+4.5,q=m<U;if(O||G){const B=M<2.2||M>125.8?.54:.36;E=B*.96,b=B*.99,y=B*1.05,A=.28,N=.92,z=O?1.15:.95}else if(q){const B=h[I],K=m<3?.14:m>U-3.5?.08:0,ht=.78+(B-.5)*.11-K;E=ht,b=ht*.99,y=ht*.975,A=.58+(B-.5)*.18,N=.22,z=.78}else{const B=r[C],K=(M-5)/118,ht=(m-(U+4.5))/(64-(U+4.5));let gt=.17+B*.09+(1-ht)*.05,At=0;const Nt=ht<.14?(1-ht/.14)*.11:0;if(gt-=Nt,a[C]>.72&&ht>.12&&ht<.3&&K>.12&&K<.88){const et=Math.sin(K*Math.PI*3)>-.2?1:.25;gt+=.26*et,At=c[C]>.45?.18:.04}if(l[C]>.62&&ht<l[C]-.22){const et=(m|0)%4===0?.07:.17;gt+=et}K>.46&&K<.54&&r[C]>.5&&(gt*=.82),E=gt*(.84+At),b=gt*(.98+At*.45),y=gt*(1.18-At*.35),A=.032+B*.045+(u[I]-.5)*.025,N=.76,z=.15+(u[I]-.5)*.08}f[T]=he(E)*255,f[T+1]=he(b)*255,f[T+2]=he(y)*255,f[T+3]=255,d[T]=255,d[T+1]=he(A)*255,d[T+2]=he(N)*255,d[T+3]=255,g[I]=z}}return{map:on(1024,f,!0,16),orm:on(1024,d,!1,16),normal:Wn(g,1024,3.8)}}function Nv(){const t=Be(512,4,4,5,31,.54),e=Be(512,2,18,4,32,.5),n=Be(512,24,24,3,33,.5),i=new Uint8ClampedArray(512*512*4),o=new Float32Array(512*512);for(let r=0;r<512;r++)for(let a=0;a<512;a++){const l=r*512+a,c=Math.sin(r/512*Math.PI*14+t[l]*7.5)*.5+.5,h=he(1-Math.abs(n[l]-.5)*14),u=h*h*(3-2*h);let f=.37+t[l]*.21+(e[l]-.5)*.16+c*.055-u*.075;f=he(f);const d=.5+(t[l]-.5)*.55,g=l*4;i[g]=f*(.98+d*.08)*255,i[g+1]=f*.94*255,i[g+2]=f*(.87-d*.04)*255,i[g+3]=255,o[l]=t[l]*.65+e[l]*.45+c*.2-u*.22}return{map:on(512,i,!0),normal:Wn(o,512,2.2)}}function kv(){const s=Iv(),t=Dv(),e=Nv(),n=Be(256,6,6,5,41,.55),i=new Uint8ClampedArray(256*256*4);for(let R=0;R<256*256;R++){const w=.11+n[R]*.08;i[R*4]=w*255,i[R*4+1]=w*1.04*255,i[R*4+2]=w*1.14*255,i[R*4+3]=255}const o=on(256,i,!0),r=Wn(n,256,1.6),a=512,l=Be(a,32,32,3,51,.5),c=Be(a,6,6,3,52,.5),h=new Uint8ClampedArray(a*a*4),u=new Uint8ClampedArray(a*a*4),f=new Float32Array(a*a),d=a/2;for(let R=0;R<a;R++){const w=R%d;for(let Z=0;Z<a;Z++){const V=Z%d,nt=R*a+Z,j=Math.min(V,d-V,w,d-w),vt=j<3.5,ct=j>=3.5&&j<10,P=Math.abs(V-d*.5)/(d*.5),_=Math.abs(w-d*.5)/(d*.5),H=P+_,it=Math.abs(H-.72)<.022,lt=H<.7,at=(l[nt]-.5)*.045+(c[nt]-.5)*.04,Dt=ct?.075:0,wt=vt?-.32:it?-.22:0,k=lt?.045:0,st=he(.96+at+Dt+wt+k);h[nt*4]=he(st*1)*255,h[nt*4+1]=he(st*.87)*255,h[nt*4+2]=he(st*.58)*255,h[nt*4+3]=255;const Y=vt||it?.58:ct?.16:lt?.21+(l[nt]-.5)*.08:.29+(l[nt]-.5)*.1;u[nt*4]=255,u[nt*4+1]=he(Y)*255,u[nt*4+2]=255,u[nt*4+3]=255,f[nt]=vt?.12:it?.34:ct?.88:lt?.78+l[nt]*.08:.68+l[nt]*.1}}const g=on(a,h,!0,16),v=on(a,u,!1,16),p=Wn(f,a,2.8),m=wo(512,(R,w)=>{R.clearRect(0,0,w,w);const Z=bl(314159);R.strokeStyle="#4e3f32",R.lineCap="round",R.lineWidth=6,R.beginPath(),R.moveTo(w*.5,w*.94),R.quadraticCurveTo(w*.48,w*.55,w*.51,w*.16),R.stroke();const V=[[.5,.76,.22,.54],[.5,.74,.78,.52],[.49,.54,.18,.3],[.51,.52,.82,.28],[.5,.36,.3,.14],[.5,.34,.72,.14]];R.lineWidth=3.5;for(const[nt,j,vt,ct]of V)R.beginPath(),R.moveTo(w*nt,w*j),R.quadraticCurveTo(w*((nt+vt)*.5),w*((j+ct)*.5+.05),w*vt,w*ct),R.stroke();for(let nt=0;nt<85;nt++){const j=Z()*Math.PI*2,vt=Math.pow(Z(),.62)*.4,ct=w*(.5+Math.cos(j)*vt*1.05),P=w*(.48+Math.sin(j)*vt*1.02),_=Math.atan2(P-w*.75,ct-w*.5)+(Z()-.5)*1.15,H=w*(.065+Z()*.055),it=H*(.34+Z()*.18),lt=1-P/w*.48+(Z()-.5)*.28,at=Math.round(he(.2+lt*.22)*255),Dt=Math.round(he(.34+lt*.29)*255),wt=Math.round(he(.15+lt*.13)*255);R.save(),R.translate(ct,P),R.rotate(_);const k=R.createLinearGradient(-H*.5,0,H*.5,0);k.addColorStop(0,`rgb(${Math.round(at*.72)},${Math.round(Dt*.76)},${Math.round(wt*.72)})`),k.addColorStop(.55,`rgb(${at},${Dt},${wt})`),k.addColorStop(1,`rgb(${Math.min(255,Math.round(at*1.24))},${Math.min(255,Math.round(Dt*1.22))},${Math.min(255,Math.round(wt*1.1))})`),R.fillStyle=k,R.beginPath(),R.moveTo(-H*.5,0),R.quadraticCurveTo(0,-it,H*.55,0),R.quadraticCurveTo(0,it,-H*.5,0),R.closePath(),R.fill(),R.strokeStyle="rgba(215, 240, 170, 0.28)",R.lineWidth=1.1,R.beginPath(),R.moveTo(-H*.42,0),R.lineTo(H*.45,0),R.stroke(),R.restore()}},!0,!0),x=Be(256,12,12,3,314,.5),S=Wn(x,256,1.8),M=wo(512,(R,w)=>{const Z=R.createLinearGradient(0,0,0,w);Z.addColorStop(0,"#075985"),Z.addColorStop(.5,"#0284c7"),Z.addColorStop(1,"#0c4a6e"),R.fillStyle=Z,R.fillRect(0,0,w,w),R.fillStyle="rgba(255, 255, 255, 0.06)";for(let V=0;V<w;V+=32)R.fillRect(0,V,w,4);R.strokeStyle="rgba(224, 242, 254, 0.82)",R.lineWidth=16,R.lineCap="square";for(let V=-64;V<w+128;V+=128)R.beginPath(),R.moveTo(V,w*.24),R.lineTo(V+62,w*.5),R.lineTo(V,w*.76),R.stroke();R.fillStyle="#cbd5e1",R.fillRect(0,0,w,12),R.fillRect(0,w-12,w,12)}),I=wo(512,(R,w)=>{const Z=R.createLinearGradient(0,0,w,w);Z.addColorStop(0,"rgba(200, 228, 240, 0.40)"),Z.addColorStop(.5,"rgba(232, 244, 250, 0.26)"),Z.addColorStop(1,"rgba(170, 210, 230, 0.44)"),R.fillStyle=Z,R.fillRect(0,0,w,w),R.strokeStyle="rgba(40, 48, 58, 0.85)",R.lineWidth=10,R.strokeRect(5,5,w-10,w-10);const V=w*.5,nt=w*.5;R.strokeStyle="rgba(255, 36, 66, 0.8)",R.lineWidth=6,R.beginPath(),R.moveTo(V,nt-54),R.lineTo(V+54,nt),R.lineTo(V,nt+54),R.lineTo(V-54,nt),R.closePath(),R.stroke(),R.fillStyle="rgba(255, 36, 66, 0.18)",R.fill()},!0,!0),T=wo(256,(R,w)=>{R.clearRect(0,0,w,w);const Z=w*.5,V=R.createRadialGradient(Z,Z,2,Z,Z,Z);V.addColorStop(0,"rgba(255, 255, 255, 1.0)"),V.addColorStop(.28,"rgba(255, 255, 255, 0.55)"),V.addColorStop(.65,"rgba(255, 255, 255, 0.14)"),V.addColorStop(1,"rgba(255, 255, 255, 0.0)"),R.fillStyle=V,R.fillRect(0,0,w,w)},!0,!0),C=256,E=Be(C,4,4,6,61,.55),b=new Uint8ClampedArray(C*C*4);for(let R=0;R<C;R++)for(let w=0;w<C;w++){const Z=R*C+w,V=(w/C-.5)*2,nt=(R/C-.54)*2,j=Math.hypot(V*1.04,nt*1.48),vt=Math.max(Math.abs(V),Math.abs((R/C-.5)*2)),ct=he((.92-vt)/.28),P=ct*ct*(3-2*ct),_=R/C>.66?he(1-(R/C-.66)*5.2):1,H=he((1-j)*1.42+(E[Z]-.5)*1.05)*_,it=he((H-.22)*1.85)*P,lt=.7+(1-R/C)*.3+(E[Z]-.5)*.1,at=Z*4;b[at]=he(lt*1)*255,b[at+1]=he(lt*1)*255,b[at+2]=he(lt*1.03+.02)*255,b[at+3]=it*255}const y=on(C,b,!0,4);y.wrapS=Tn,y.wrapT=Tn;const A=512,N=Be(A,4,24,5,91,.56),z=Be(A,96,6,2,92,.5),U=new Uint8ClampedArray(A*A*4),O=new Float32Array(A*A);for(let R=0;R<A;R++){const w=R/A;for(let Z=0;Z<A;Z++){const V=Z/A,nt=R*A+Z,j=Math.sin(w*Math.PI*28+N[nt]*16)*.5+.5,vt=.24+Math.sin(V*Math.PI*14)*.038+(N[nt]-.5)*.04,ct=w<vt?1:Math.max(0,1-(w-vt)*26),P=ct*.14,_=he(.72+j*.15+(z[nt]-.5)*.07+P);U[nt*4]=_*244,U[nt*4+1]=_*249,U[nt*4+2]=_*255,U[nt*4+3]=255,O[nt]=j*.58+z[nt]*.3+ct*.22}}const G=on(A,U,!0,16),q=Wn(O,A,1.45),B=256,K=new Uint8ClampedArray(B*B*4),ht=new Float32Array(B*B);for(let R=0;R<B;R++)for(let w=0;w<B;w++){const Z=R*B+w,V=w>>3&3,nt=R>>3&3,j=(w&7)/8,vt=(R&7)/8,ct=(V+nt&3)<2,P=Math.sin(ct?j*Math.PI:vt*Math.PI),_=ct?Math.sin(vt*Math.PI*4)*.04:Math.sin(j*Math.PI*4)*.04,H=he(.085+P*(ct?.095:.055)+_);K[Z*4]=H*240,K[Z*4+1]=H*246,K[Z*4+2]=H*255,K[Z*4+3]=255,ht[Z]=P*.8+_*1.5}const gt=on(B,K,!0,8),At=Wn(ht,B,2.2),Nt=512,et=Be(Nt,12,12,3,97,.5),mt=new Uint8ClampedArray(Nt*Nt*4),yt=new Float32Array(Nt*Nt),ut=8,Et=16,Bt=Nt/ut,Tt=Nt/Et;for(let R=0;R<Nt;R++){const w=R%Tt;for(let Z=0;Z<Nt;Z++){const V=Z%Bt,nt=R*Nt+Z,j=V<2.5||V>Bt-2.5||w<2||w>Tt-2,vt=Math.abs(V-Bt*.33)<1.1||Math.abs(V-Bt*.67)<1.1,ct=(w|0)%6===0;let P,_,H,it;if(j)P=.72,_=.76,H=.82,it=.25;else if(vt)P=.64,_=.7,H=.78,it=.78;else{const lt=(et[nt]-.5)*.06,at=ct?.045:0;P=.045+lt+at,_=.115+lt+at,H=.275+lt*1.4+at,it=.62}mt[nt*4]=he(P)*255,mt[nt*4+1]=he(_)*255,mt[nt*4+2]=he(H)*255,mt[nt*4+3]=255,yt[nt]=it}}const Vt=on(Nt,mt,!0,16),pt=Wn(yt,Nt,2);return{concreteMap:s.map,concreteNormal:s.normal,concreteRough:s.rough,wallRunMap:M,glassMap:I,goldMap:g,goldRough:v,goldNormal:p,accentMap:o,accentNormal:r,skylineMap:t.map,skylineORM:t.orm,skylineNormal:t.normal,rockMap:e.map,rockNormal:e.normal,bladeMap:G,bladeNormal:q,carbonMap:gt,carbonNormal:At,solarPanelMap:Vt,solarPanelNormal:pt,foliageMap:m,foliageNormal:S,glowHaloMap:T,cloudMap:y}}function _o(s){return s==="alpine"?{zenith:new dt("#09378a"),mid:new dt("#348de2"),horizon:new dt("#e6f3fc"),sunDir:new D(.45,.52,-.72).normalize(),sunColor:new dt("#fffaf0"),fogColor:new dt("#cbe3f8"),hemiSky:"#b8dbfa",hemiGround:"#59718c",dirColor:"#fff8ec",cloudShadow:new dt("#7798be")}:s==="golden"?{zenith:new dt("#143e8a"),mid:new dt("#5294d6"),horizon:new dt("#fce2bc"),sunDir:new D(.58,.32,-.73).normalize(),sunColor:new dt("#ffe0a0"),fogColor:new dt("#ecd9be"),hemiSky:"#f5dec0",hemiGround:"#6b5952",dirColor:"#ffd792",cloudShadow:new dt("#96837c")}:s==="sunset"?{zenith:new dt("#191f56"),mid:new dt("#a65078"),horizon:new dt("#ffba74"),sunDir:new D(.5,.15,-.85).normalize(),sunColor:new dt("#ffad5c"),fogColor:new dt("#e49e84"),hemiSky:"#eba88c",hemiGround:"#3e3250",dirColor:"#ffa960",cloudShadow:new dt("#6f5372")}:{zenith:new dt("#0d44a4"),mid:new dt("#4298e8"),horizon:new dt("#eef6fc"),sunDir:new D(.46,.54,-.7).normalize(),sunColor:new dt("#fff5e0"),fogColor:new dt("#cde4f8"),hemiSky:"#c6e2fc",hemiGround:"#7590b0",dirColor:"#fff2d8",cloudShadow:new dt("#7b98bd")}}const bu=`
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
               mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm5(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 r = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) {
      v += a * vnoise(p);
      p = r * p;
      a *= 0.5;
    }
    return v;
  }
`;function Kc(s){const t=new we(520,48,24),e=new le({side:Ke,depthWrite:!1,uniforms:{uZenith:{value:s.zenith.clone()},uMid:{value:s.mid.clone()},uHorizon:{value:s.horizon.clone()},uSunDir:{value:s.sunDir.clone()},uSunColor:{value:s.sunColor.clone()},uTime:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uTime;
      varying vec3 vDir;
      ${bu}

      void main() {
        vec3 d = normalize(vDir);
        vec3 s = normalize(uSunDir);
        float h = d.y;
        float hp = max(h, 0.0);
        float mu = dot(d, s);

        // Optical-depth shaped gradient (thicker atmosphere toward the horizon)
        vec3 sky = mix(uZenith, uMid, pow(1.0 - hp, 2.6));
        float horizonW = pow(1.0 - hp, 9.0);
        sky = mix(sky, uHorizon, horizonW);

        // Rayleigh phase brightening + Mie forward-scattering glow around the sun
        float rayleigh = 0.75 * (1.0 + mu * mu);
        sky *= 0.82 + 0.18 * rayleigh;
        float g = 0.78;
        float hg = (1.0 - g * g) / pow(max(1.0 + g * g - 2.0 * g * mu, 1e-4), 1.5);
        sky += uSunColor * hg * 0.018 * (0.55 + horizonW * 1.6);

        // Multi-layer Volumetric Atmospheric Sky Clouds:
        // 1) 4-slice Raymarched 3D Volumetric Cumulus Strata with Beer-Powder multiple scattering & sunlit anvil crowns!
        // 2) High-altitude windswept wispy cirrus streaks
        if (h > 0.0) {
          vec2 windDrift = vec2(uTime * 0.0046, uTime * 0.0020);
          vec2 sunOff = normalize(s.xz + vec2(1e-4)) * 0.095;
          float accumDens = 0.0;
          float accumLit = 0.0;
          float trans = 1.0;

          // 4 volumetric altitude slices marching upward through billowing cumulus decks
          for (int k = 0; k < 4; k++) {
            float fk = float(k);
            float sliceH = h + 0.115 + fk * 0.042;
            vec2 cuv = (d.xz / sliceH) * (0.64 + fk * 0.06) + windDrift * (1.0 + fk * 0.18) + vec2(fk * 0.17, -fk * 0.11);
            float cBase = fbm5(cuv * 1.12);
            float cDetail = fbm5(cuv * 3.15 + vec2(7.3, -4.1));
            float cErode = fbm5(cuv * 6.8 - vec2(uTime * 0.003, 0.0));
            float thresh = 0.45 + fk * 0.045;
            float dens = smoothstep(thresh, 0.80, cBase * 0.62 + cDetail * 0.28 + cErode * 0.10);

            if (dens > 0.005) {
              float cSunSample = fbm5((cuv + sunOff) * 1.12) * 0.68 + fbm5((cuv + sunOff) * 3.15 + vec2(7.3, -4.1)) * 0.32;
              float sunShadow = clamp(0.46 + (cBase * 0.68 + cDetail * 0.32 - cSunSample) * 4.8 + fk * 0.16, 0.08, 1.0);
              float stepAlpha = dens * (0.58 - fk * 0.06);
              accumLit += trans * stepAlpha * sunShadow;
              accumDens += trans * stepAlpha;
              trans *= (1.0 - stepAlpha * 0.68);
            }
          }

          float cumMask = clamp(accumDens * 1.25, 0.0, 1.0) * smoothstep(0.012, 0.19, h) * 0.90;
          float litRatio = accumDens > 0.001 ? clamp(accumLit / accumDens, 0.0, 1.0) : 0.5;
          float powder = (1.0 - exp(-accumDens * 2.8)) * (0.35 + 0.65 * litRatio);
          float silver = pow(max(mu, 0.0), 7.0) * (1.0 - cumMask * 0.45) + pow(max(mu, 0.0), 28.0) * 0.65;

          vec3 cloudBelly = mix(uZenith * 0.85, uMid * 0.92, 0.52);
          vec3 cloudCrown = mix(vec3(0.98, 0.99, 1.0), uSunColor * 1.14, 0.62);
          vec3 cumCol = mix(cloudBelly, cloudCrown, smoothstep(0.14, 0.86, powder));
          cumCol += uSunColor * silver * 1.35;
          sky = mix(sky, cumCol, cumMask);

          // Layer B: High-altitude fibrous cirrus wisps streaking across the upper zenith
          vec2 cirUv = d.xz / (h + 0.24) * 1.45;
          cirUv = vec2(cirUv.x * 2.1 + cirUv.y * 0.4, cirUv.y * 0.65) + vec2(uTime * 0.0022, 0.0);
          float cir = fbm5(cirUv) * 0.65 + fbm5(cirUv * 2.8 + 4.2) * 0.35;
          float cirMask = smoothstep(0.56, 0.84, cir) * smoothstep(0.08, 0.36, h) * (1.0 - cumMask * 0.72) * 0.46;
          vec3 cirCol = mix(vec3(0.96, 0.98, 1.0), uSunColor * 1.16, 0.35 + pow(max(mu, 0.0), 4.0) * 0.52);
          sky = mix(sky, cirCol, cirMask);

          // Crisp radiant atmospheric horizon band (clean luminous skylight without muddy beige wash)
          float lowHaze = exp(-h * 13.5);
          sky = mix(sky, mix(uHorizon, uSunColor * 1.05, pow(max(mu, 0.0), 4.0) * 0.42), lowHaze * 0.54);
        } else {
          sky = mix(uHorizon, uHorizon * vec3(0.84, 0.91, 0.98), clamp(-h * 5.0, 0.0, 1.0));
        }

        // HDR solar disc + delicate realistic solar aureole (drives bloom & specular IBL highlights)
        float corona = pow(max(mu, 0.0), 140.0) * 1.4;
        float disc = smoothstep(0.99962, 0.99982, mu);
        sky += uSunColor * (disc * 28.0 + corona);

        gl_FragColor = vec4(sky, 1.0);
      }
    `}),n=new X(t,e);return n.renderOrder=-10,n.frustumCulled=!1,n}function zv(s){const t=new li(24e3,24e3,1,1);t.rotateX(-Math.PI*.5);const e=new le({uniforms:{uTime:{value:0},uSunDir:{value:s.sunDir.clone()},uSunColor:{value:s.sunColor.clone()},uShadow:{value:s.cloudShadow.clone()},uHorizon:{value:s.horizon.clone()},uCamPos:{value:new D}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uShadow;
      uniform vec3 uHorizon;
      uniform vec3 uCamPos;
      varying vec3 vWorld;
      ${bu}

      float dens(vec2 p) {
        float a = fbm5(p);
        float b = fbm5(p * 2.6 + vec2(5.3, -2.8));
        float ridge = 1.0 - abs(b * 2.0 - 1.0);
        return a * 0.68 + b * 0.22 + ridge * 0.14;
      }

      void main() {
        vec3 toFrag = vWorld - uCamPos;
        float fragDist = length(toFrag);
        vec3 v = toFrag / max(fragDist, 0.001);
        vec3 s = normalize(uSunDir);

        // 4-slice volumetric parallax relief raycast through the cloud sea deck for genuine 3D billowing depth!
        vec2 parallaxStep = (v.xz / max(-v.y, 0.22)) * 0.095;
        vec2 baseP = vWorld.xz * 0.0062 + vec2(uTime * 0.011, uTime * 0.0045);

        float dTop = dens(baseP);
        float dMid1 = dens(baseP + parallaxStep * 0.33 + vec2(0.4, -0.3));
        float dMid2 = dens(baseP + parallaxStep * 0.68 + vec2(-0.5, 0.6));
        float dDeep = dens(baseP + parallaxStep * 1.15);

        float heightVal = max(dTop, max(dMid1 * 0.92, dMid2 * 0.82));
        float thickness = (dTop + dMid1 + dMid2 + dDeep) * 0.25;

        // Directional sun-offset self-shadowing across cloud crests
        vec2 sunStep = normalize(s.xz + vec2(1e-4)) * 0.068;
        float dSun = dens(baseP + sunStep);
        float e = 0.032;
        float dx = dens(baseP + vec2(e, 0.0)) - dTop;
        float dz = dens(baseP + vec2(0.0, e)) - dTop;
        vec3 n = normalize(vec3(-dx * 26.0, 1.0, -dz * 26.0));

        float diff = clamp(dot(n, s) * 0.58 + 0.42, 0.0, 1.0);
        float sunOccl = clamp(0.62 + (dTop - dSun) * 3.8, 0.18, 1.25);
        float crest = smoothstep(0.44, 0.82, heightVal);

        // Deep sculptural cerulean-azure troughs vs luminous sunlit ivory-white cumulus domes
        vec3 valleyCol = uShadow * vec3(0.74, 0.84, 1.06);
        vec3 litCol = mix(vec3(0.97, 0.985, 1.0), uSunColor * 1.15, 0.58);
        vec3 col = mix(valleyCol, litCol, clamp(diff * sunOccl * (0.44 + crest * 0.64), 0.0, 1.0));
        col *= mix(0.62, 1.12, smoothstep(0.24, 0.80, thickness));

        // Forward-scattered Mie silver lining along sunlit cloud ridges
        float silver = pow(max(dot(v, s), 0.0), 7.0) * crest;
        col += uSunColor * silver * 0.72;

        float dist = length(vWorld.xz - uCamPos.xz);
        float haze = smoothstep(750.0, 9200.0, dist);
        vec3 horCol = mix(uHorizon, uSunColor * 1.06, pow(max(dot(v, s), 0.0), 4.0) * 0.38);
        col = mix(col, horCol, haze);

        gl_FragColor = vec4(col, 1.0);
      }
    `}),n=new X(t,e);return n.frustumCulled=!1,n}function Uv(s,t,e,n){return{uAtmoCamPos:{value:new D},uAtmoSunDir:{value:s.clone()},uAtmoSunColor:{value:t.clone()},uAtmoRayleigh:{value:e.clone()},uAtmoMistColor:{value:n.clone()},uAtmoDensity:{value:22e-5},uAtmoMistBase:{value:-68}}}const ta=`
uniform vec3 uAtmoCamPos;
uniform vec3 uAtmoSunDir;
uniform vec3 uAtmoSunColor;
uniform vec3 uAtmoRayleigh;
uniform vec3 uAtmoMistColor;
uniform float uAtmoDensity;
uniform float uAtmoMistBase;
varying vec3 vAtmoWorldPos;
varying vec3 vAtmoWorldNorm;
`,ea=`#ifdef USE_FOG
  vec3 atmoToFrag = vAtmoWorldPos - uAtmoCamPos;
  float atmoDist = length(atmoToFrag);
  vec3 atmoDir = atmoToFrag / max(atmoDist, 0.0001);

  // 1. Beer-Lambert exponential aerial perspective (keeps mid-distance skyscrapers rich & crisp, softens far horizon naturally)
  float distHaze = 1.0 - exp(-max(0.0, atmoDist - 75.0) * uAtmoDensity);

  // 2. Cloud-sea altitude mist hugging only lower island bedrock bases & deep cloud sea (never washes out upper towers!)
  float avgAlt = mix(uAtmoCamPos.y, vAtmoWorldPos.y, 0.78);
  float altMask = exp(-max(0.0, avgAlt - uAtmoMistBase) * 0.052);
  float lowMist = (1.0 - exp(-max(0.0, atmoDist - 36.0) * 0.0040)) * altMask * 0.80;

  // 3. Directional Mie warm solar in-scattering vs cool Rayleigh sky aerial tint (balanced to preserve glass contrast!)
  float sunAlign = max(dot(atmoDir, normalize(uAtmoSunDir)), 0.0);
  float mieGlow = pow(sunAlign, 5.0) * 0.26 + pow(sunAlign, 24.0) * 0.28;
  float horizonLift = clamp(1.0 - abs(atmoDir.y) * 1.4, 0.0, 1.0);
  vec3 aerialColor = mix(uAtmoRayleigh, uAtmoMistColor, clamp(altMask * 0.48 + horizonLift * 0.24, 0.0, 1.0));
  aerialColor += uAtmoSunColor * mieGlow * (0.28 + 0.72 * distHaze);

  float totalAtmo = clamp(1.0 - (1.0 - distHaze) * (1.0 - lowMist), 0.0, 0.80);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, aerialColor, totalAtmo);
#endif`;function na(s,t){s.uniforms.uAtmoCamPos=t.uAtmoCamPos,s.uniforms.uAtmoSunDir=t.uAtmoSunDir,s.uniforms.uAtmoSunColor=t.uAtmoSunColor,s.uniforms.uAtmoRayleigh=t.uAtmoRayleigh,s.uniforms.uAtmoMistColor=t.uAtmoMistColor,s.uniforms.uAtmoDensity=t.uAtmoDensity,s.uniforms.uAtmoMistBase=t.uAtmoMistBase}const ia=`
vec4 _atmoWp = vec4(transformed, 1.0);
vec3 _atmoWn = objectNormal;
#ifdef USE_INSTANCING
  _atmoWp = instanceMatrix * _atmoWp;
  _atmoWn = mat3(instanceMatrix) * _atmoWn;
#endif
vAtmoWorldPos = (modelMatrix * _atmoWp).xyz;
vAtmoWorldNorm = normalize(mat3(modelMatrix) * _atmoWn);
#include <project_vertex>`;function Le(s,t){s.customProgramCacheKey=()=>"atmo-scattering-v3",s.onBeforeCompile=e=>{na(e,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAtmoWorldPos;
varying vec3 vAtmoWorldNorm;`).replace("#include <project_vertex>",ia),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${ta}`).replace("#include <fog_fragment>",ea)},s.needsUpdate=!0}function jc(s,t){s.customProgramCacheKey=()=>"parallax-facade-v1",s.onBeforeCompile=e=>{na(e,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAtmoWorldPos;
varying vec3 vAtmoWorldNorm;
varying vec2 vFacadeUv;`).replace("#include <project_vertex>",`vFacadeUv = uv;
${ia}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${ta}
varying vec2 vFacadeUv;
float facHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  vec3 wn = normalize(vAtmoWorldNorm);
  if (abs(wn.y) < 0.5) {
    vec2 gridUv = vFacadeUv * vec2(8.0, 16.0);
    vec2 cellId = floor(gridUv);
    vec2 fuv = fract(gridUv);
    // Window glass opening sits below the top spandrel/transom band (OpenGL v=1 is top of canvas)
    if (fuv.x > 0.045 && fuv.x < 0.955 && fuv.y > 0.035 && fuv.y < 0.675) {
      vec2 wuv = vec2((fuv.x - 0.045) / 0.91, (fuv.y - 0.035) / 0.64);
      vec3 viewW = normalize(vAtmoWorldPos - uAtmoCamPos);
      vec3 upAx = vec3(0.0, 1.0, 0.0);
      vec3 rightAx = normalize(cross(upAx, wn));

      // Local ray stepping inward (+z) into the 3D office room behind this glass pane
      float rx = dot(viewW, rightAx);
      float ry = dot(viewW, upAx);
      float rz = max(-dot(viewW, wn), 0.09);

      float roomDepth = 0.85;
      float tx = rx > 0.0001 ? (1.0 - wuv.x) / rx : (rx < -0.0001 ? -wuv.x / rx : 1e5);
      float ty = ry > 0.0001 ? (1.0 - wuv.y) / ry : (ry < -0.0001 ? -wuv.y / ry : 1e5);
      float tz = roomDepth / rz;
      float tHit = min(min(tx, ty), tz);

      vec3 hitP = vec3(wuv.x + rx * tHit, wuv.y + ry * tHit, rz * tHit);
      float rndRoom = facHash(cellId + floor(vAtmoWorldPos.xz * 0.03));
      float rndLit = facHash(cellId * 1.7 + vec2(19.3, 41.7));
      float rndWarm = facHash(cellId * 2.3 + vec2(7.1, 13.9));
      float isLit = smoothstep(0.56, 0.74, rndLit);

      // Room ambient light + warm/neutral architectural LED ceiling illumination
      vec3 roomTint = mix(vec3(0.42, 0.50, 0.60), mix(vec3(1.0, 0.88, 0.72), vec3(0.86, 0.93, 1.0), rndWarm), isLit);
      float depthShade = mix(0.96, 0.42, clamp(hitP.z / roomDepth, 0.0, 1.0));
      vec3 roomCol;

      if (tHit == tz) {
        // Back interior office wall with structural pillar & acoustic dado shading
        float pillar = step(0.45, hitP.x) * step(hitP.x, 0.55) * step(0.42, rndRoom);
        float wallGrad = mix(0.62, 0.94, hitP.y);
        roomCol = roomTint * wallGrad * (1.0 - pillar * 0.34);
      } else if (tHit == ty) {
        if (ry > 0.0) {
          // Recessed acoustic ceiling with linear architectural LED troffers!
          float stripX = smoothstep(0.14, 0.24, hitP.x) * (1.0 - smoothstep(0.76, 0.86, hitP.x));
          float stripZ = sin(hitP.z * 14.0) * 0.5 + 0.5;
          float lamp = stripX * smoothstep(0.42, 0.78, stripZ) * (0.28 + isLit * 1.25);
          roomCol = roomTint * 0.72 + mix(vec3(1.0, 0.92, 0.76), vec3(0.9, 0.96, 1.0), rndWarm) * lamp;
        } else {
          // Warm oak / slate office floor with faint workstation depth silhouette
          float deskBand = smoothstep(0.28, 0.46, hitP.z) * (1.0 - smoothstep(0.58, 0.72, hitP.z));
          roomCol = roomTint * mix(0.36, 0.22, deskBand);
        }
      } else {
        // Side drywall office partitions
        roomCol = roomTint * (0.56 + hitP.y * 0.22);
      }

      // Soft interior corner ambient occlusion & realistic top overhang shadow
      float edgeAO = smoothstep(0.0, 0.12, wuv.x) * smoothstep(1.0, 0.88, wuv.x) * smoothstep(1.0, 0.84, wuv.y);
      roomCol *= depthShade * (0.58 + 0.42 * edgeAO);

      // Venetian blind slats on select office windows
      float blindDrop = rndRoom > 0.62 ? (0.45 + rndRoom * 0.45) : 1.05;
      if (wuv.y > blindDrop) {
        float slat = 0.68 + 0.32 * sin(wuv.y * 90.0);
        roomCol = mix(roomCol, vec3(0.76, 0.80, 0.85) * slat * (0.55 + isLit * 0.45), 0.72);
      }

      // Physical Fresnel transmission: interiors clearly visible head-on, pure mirror sky at glancing angles!
      float ndotv = clamp(dot(-viewW, wn), 0.0, 1.0);
      float fresnel = 0.08 + 0.92 * pow(1.0 - ndotv, 3.6);
      float distFade = 1.0 - smoothstep(180.0, 520.0, length(vAtmoWorldPos - uAtmoCamPos));
      totalEmissiveRadiance += roomCol * (1.0 - fresnel * 0.82) * (0.32 + isLit * 0.42) * (0.35 + 0.65 * distFade);
    }
  }
}`).replace("#include <fog_fragment>",ea)},s.needsUpdate=!0}function Ya(s,t){s.customProgramCacheKey=()=>"arch-concrete-v1",s.onBeforeCompile=e=>{na(e,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAtmoWorldPos;
varying vec3 vAtmoWorldNorm;`).replace("#include <project_vertex>",ia),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${ta}
float cHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float cNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(cHash(i), cHash(i + vec2(1.0, 0.0)), u.x),
             mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float cFbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  mat2 r = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 3; i++) { v += a * cNoise(p); p = r * p; a *= 0.5; }
  return v;
}`).replace("#include <map_fragment>",`#include <map_fragment>
{
  vec2 wp = abs(vAtmoWorldNorm.y) > 0.5 ? vAtmoWorldPos.xz : vec2(vAtmoWorldPos.x + vAtmoWorldPos.z, vAtmoWorldPos.y);
  float macro = cFbm(wp * 0.045);
  float stain = cFbm(wp * 0.14 + vec2(13.7, -8.2));
  // Subtle organic architectural limestone drift + weathered rainwater darkening
  float toneMod = 0.91 + macro * 0.16 - smoothstep(0.55, 0.85, stain) * 0.09;
  vec3 warmCool = mix(vec3(0.97, 0.985, 1.015), vec3(1.025, 1.005, 0.975), macro);
  diffuseColor.rgb *= toneMod * warmCool;
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{
  if (vAtmoWorldNorm.y > 0.65) {
    // Organic rain-washed satin marble-limestone mineral sheen patches catching sunlit sky reflections!
    float sheenField = cFbm(vAtmoWorldPos.xz * 0.072 + vec2(4.2, 9.1));
    float dampPatch = smoothstep(0.50, 0.76, sheenField);
    roughnessFactor = mix(roughnessFactor, 0.19, dampPatch * 0.68);
  }
}`).replace("#include <fog_fragment>",ea)},s.needsUpdate=!0}function wu(s,t){s.customProgramCacheKey=()=>"stratified-rock-v1",s.onBeforeCompile=e=>{na(e,t),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAtmoWorldPos;
varying vec3 vAtmoWorldNorm;`).replace("#include <project_vertex>",ia),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${ta}`).replace("#include <map_fragment>",`#include <map_fragment>
{
  float warp = sin(vAtmoWorldPos.x * 0.15 + vAtmoWorldPos.z * 0.12) * 1.2;
  float strata = sin((vAtmoWorldPos.y + warp) * 0.95) * 0.5 + 0.5;
  float fineBand = sin((vAtmoWorldPos.y + warp * 0.5) * 2.6) * 0.5 + 0.5;
  vec3 strataCol = mix(vec3(0.84, 0.82, 0.80), vec3(1.09, 1.05, 0.98), strata * 0.72 + fineBand * 0.28);
  diffuseColor.rgb *= strataCol;
  // Subtle sunlit alpine moss / mineral dust on upward-facing fractured ledges
  float upMask = smoothstep(0.45, 0.85, vAtmoWorldNorm.y);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.32, 0.40, 0.28), upMask * 0.42);
  // Deep cool atmospheric shadow tint on overhanging rock undersides
  float underMask = smoothstep(-0.05, -0.65, vAtmoWorldNorm.y);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.64, 0.74), underMask);
}`).replace("#include <fog_fragment>",ea)},s.needsUpdate=!0}const _u=`
  float aHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float aNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(aHash(i), aHash(i + vec2(1.0, 0.0)), u.x),
               mix(aHash(i + vec2(0.0, 1.0)), aHash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float aFbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 4; i++) {
      v += a * aNoise(p);
      p = rot * p;
      a *= 0.5;
    }
    return v;
  }
`;function Fv(s,t,e){const n=new li(2e4,2e4,1,1);n.rotateX(-Math.PI*.5);const i=new le({transparent:!0,depthWrite:!1,side:xe,uniforms:{uTime:{value:0},uCamPos:{value:new D},uSunDir:{value:s.clone()},uSunColor:{value:t.clone()},uMistColor:{value:e.clone()}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uCamPos;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uMistColor;
      varying vec3 vWorld;
      ${_u}

      void main() {
        vec2 p1 = vWorld.xz * 0.0085 + vec2(uTime * 0.024, uTime * 0.011);
        vec2 p2 = vWorld.xz * 0.019 - vec2(uTime * 0.014, -uTime * 0.018);
        float wisp = aFbm(p1) * 0.68 + aFbm(p2) * 0.32;
        float alpha = smoothstep(0.46, 0.78, wisp);

        vec3 toFrag = vWorld - uCamPos;
        float dist = length(toFrag);
        vec3 vDir = toFrag / max(dist, 0.001);

        // Fade cleanly near camera (never harsh clipping) and softly into distant horizon
        float nearFade = smoothstep(22.0, 88.0, dist);
        float farFade = 1.0 - smoothstep(2800.0, 8200.0, dist);
        // Also soften when looking almost straight down so islands below remain legible
        float angleSoft = mix(0.45, 1.0, smoothstep(0.05, 0.55, 1.0 - abs(vDir.y)));

        float sunAlign = pow(max(dot(vDir, normalize(uSunDir)), 0.0), 5.0);
        vec3 col = mix(uMistColor, uSunColor * 1.15, 0.28 + sunAlign * 0.58);

        float finalA = alpha * nearFade * farFade * angleSoft * 0.36;
        if (finalA < 0.004) discard;
        gl_FragColor = vec4(col, finalA);
      }
    `}),o=new X(n,i);return o.frustumCulled=!1,o.renderOrder=2,o}function Bv(s,t){const e=new ve,n=new le({transparent:!0,depthWrite:!1,blending:me,side:xe,uniforms:{uTime:{value:0},uSunColor:{value:t.clone()}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunColor;
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        // Ultra-soft Fresnel edge so cylinder silhouette completely disappears
        float fresnel = pow(abs(dot(normalize(vWorldNormal), viewDir)), 2.2);
        // Smooth top-and-bottom taper along shaft length
        float vFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
        // Subtle sunlit dust curtain ribbons drifting across the beam
        float rayA = sin(vUv.x * 18.8495 + uTime * 0.22) * 0.5 + 0.5;
        float rayB = sin(vUv.x * 31.4159 - uTime * 0.14 + vUv.y * 2.5) * 0.5 + 0.5;
        float curtain = 0.55 + 0.45 * (rayA * 0.65 + rayB * 0.35);
        // Fade gently if player flies straight into the shaft so it never washes out the view
        float dist = length(cameraPosition - vWorldPos);
        float nearFade = smoothstep(24.0, 95.0, dist);
        float farFade = 1.0 - smoothstep(2600.0, 6200.0, dist);

        float intensity = fresnel * vFade * curtain * nearFade * farFade * 0.145;
        if (intensity < 0.002) discard;
        gl_FragColor = vec4(uSunColor * 1.15, intensity);
      }
    `}),i=[[68,65,-78,26,360],[-76,62,-84,30,380],[35,95,-310,36,440],[-145,92,-390,34,420],[145,88,-430,34,420],[25,165,-830,46,520],[295,76,-34,36,420],[480,115,-18,40,460],[870,170,15,48,520],[-295,72,-30,36,420],[-485,110,-28,40,460],[-870,175,-18,48,520],[55,84,310,36,440],[-95,96,470,36,440],[20,170,845,46,520],[450,118,-445,44,500],[665,165,-640,46,520],[-465,128,-455,44,500],[-665,175,-635,46,520],[475,122,465,44,500],[-465,95,455,44,500],[0,210,-40,44,420],[0,225,-1380,56,580],[1390,228,0,56,580],[-1390,228,0,56,580],[0,225,1380,56,580],[1040,215,-1040,52,560],[-1040,215,-1040,52,560],[1040,215,1040,52,560],[-1040,215,1040,52,560]],o=[];for(const[h,u,f,d,g]of i){const v=new Te(d*.55,d*1.45,g,18,1,!0),p=new X(v,n);p.position.set(h,u,f),p.renderOrder=3,e.add(p),o.push(p)}const r=new D(0,1,0),a=new ps,l=new D,c=(h,u,f)=>{n.uniforms.uTime.value=f,n.uniforms.uSunColor.value.copy(u),l.copy(h).normalize(),a.setFromUnitVectors(r,l);for(const d of o)d.quaternion.copy(a)};return c(s,t,0),{group:e,material:n,syncSunDir:c}}function Ov(s,t){const i=new Float32Array(1680),o=new Float32Array(560*3);let r=918273;const a=()=>(r=r*1664525+1013904223>>>0,r/4294967296);for(let u=0;u<560;u++)i[u*3]=a()*64,i[u*3+1]=a()*64,i[u*3+2]=a()*64,o[u*3]=a()*Math.PI*2,o[u*3+1]=.55+a()*1.15,o[u*3+2]=.35+a()*.65;const l=new ye;l.setAttribute("position",new Ie(i,3)),l.setAttribute("aSeed",new Ie(o,3));const c=new le({transparent:!0,depthWrite:!1,blending:me,uniforms:{uTime:{value:0},uCamPos:{value:new D},uSunDir:{value:s.clone()},uSunColor:{value:t.clone()},uSpan:{value:64},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,1.5)}},vertexShader:`
      attribute vec3 aSeed;
      uniform float uTime;
      uniform vec3 uCamPos;
      uniform vec3 uSunDir;
      uniform float uSpan;
      uniform float uPixelRatio;
      varying float vAlpha;
      varying float vSunLit;

      void main() {
        float halfSpan = uSpan * 0.5;
        // Gentle sunlit breeze drift + toroidal wrap around camera (zero popping!)
        vec3 drifted = position + vec3(
          uTime * (0.95 + aSeed.y * 0.45) + sin(uTime * 0.45 + aSeed.x) * 1.6,
          sin(uTime * 0.38 + aSeed.x * 1.7) * 1.1 + uTime * 0.14,
          cos(uTime * 0.33 + aSeed.x) * 1.3 + uTime * 0.35
        );
        vec3 rel = mod(drifted - uCamPos + halfSpan, uSpan) - halfSpan;
        vec3 worldPos = uCamPos + rel;

        float dist = length(rel);
        // Smooth radial envelope so motes never pop in/out at box boundaries or right in your eyes
        float edgeFade = smoothstep(halfSpan, halfSpan * 0.58, dist) * smoothstep(2.2, 7.5, dist);
        float twinkle = 0.72 + 0.28 * sin(uTime * 1.9 + aSeed.x * 3.0);

        vec3 toMote = rel / max(dist, 0.001);
        vSunLit = pow(max(dot(toMote, normalize(uSunDir)), 0.0), 3.0);
        vAlpha = edgeFade * twinkle * aSeed.z * (0.28 + vSunLit * 0.55);

        vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
        gl_Position = projectionMatrix * mvPos;
        gl_PointSize = clamp((24.0 * aSeed.y * uPixelRatio) / max(-mvPos.z, 1.0), 1.4, 9.0);
      }
    `,fragmentShader:`
      uniform vec3 uSunColor;
      varying float vAlpha;
      varying float vSunLit;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float r2 = dot(c, c);
        if (r2 > 0.25) discard;
        // Soft bokeh circle
        float soft = exp(-r2 * 16.0);
        vec3 col = mix(vec3(0.92, 0.96, 1.0), uSunColor * 1.35, 0.45 + vSunLit * 0.55);
        gl_FragColor = vec4(col, soft * vAlpha);
      }
    `}),h=new of(l,c);return h.frustumCulled=!1,h.renderOrder=4,{points:h,material:c}}function Gv(){const e=new Float32Array(252),n=new Float32Array(252);let i=445566;const o=()=>(i=i*1664525+1013904223>>>0,i/4294967296);for(let c=0;c<42;c++){const h=o()*52,u=o()*52,f=o()*52,d=o()*6.283,g=3.2+o()*4.5;for(let v=0;v<2;v++){const p=(c*2+v)*3;e[p]=h,e[p+1]=u,e[p+2]=f,n[p]=v,n[p+1]=d,n[p+2]=g}}const r=new ye;r.setAttribute("position",new Ie(e,3)),r.setAttribute("aMeta",new Ie(n,3));const a=new le({transparent:!0,depthWrite:!1,blending:me,uniforms:{uCamPos:{value:new D},uVelDir:{value:new D(0,0,-1)},uSpeedAlpha:{value:0},uSpan:{value:52}},vertexShader:`
      attribute vec3 aMeta;
      uniform vec3 uCamPos;
      uniform vec3 uVelDir;
      uniform float uSpeedAlpha;
      uniform float uSpan;
      varying float vFade;

      void main() {
        float halfSpan = uSpan * 0.5;
        vec3 rel = mod(position - uCamPos + halfSpan, uSpan) - halfSpan;
        vec3 worldPos = uCamPos + rel + uVelDir * (aMeta.x * aMeta.z);
        float dist = length(rel);
        // Keep clear of center crosshair tunnel so streaks frame peripheral vision naturally
        float edgeFade = smoothstep(halfSpan, halfSpan * 0.55, dist) * smoothstep(3.5, 9.0, dist);
        vFade = edgeFade * uSpeedAlpha * (aMeta.x > 0.5 ? 0.15 : 0.9);
        gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
      }
    `,fragmentShader:`
      varying float vFade;
      void main() {
        if (vFade < 0.004) discard;
        gl_FragColor = vec4(0.92, 0.97, 1.0, vFade * 0.32);
      }
    `}),l=new ru(r,a);return l.frustumCulled=!1,l.renderOrder=4,{lines:l,material:a}}function Hv(s,t,e,n){return new le({transparent:!1,uniforms:{uTime:{value:0},uSunDir:{value:s.clone()},uSunColor:{value:t.clone()},uZenith:{value:e.clone()},uHorizon:{value:n.clone()}},vertexShader:`
      varying vec3 vWorld;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      varying vec3 vWorld;
      varying vec2 vUv;
      ${_u}

      void main() {
        vec2 p = vWorld.xz * 0.95;
        vec2 t1 = vec2(uTime * 0.38, uTime * 0.21);
        vec2 t2 = vec2(-uTime * 0.26, uTime * 0.34);

        // Two-scale capillary wind wave heightfield for analytic ripple normal
        float e = 0.06;
        float h0 = aFbm(p + t1) * 0.65 + aFbm(p * 2.3 + t2) * 0.35;
        float hx = aFbm(p + vec2(e, 0.0) + t1) * 0.65 + aFbm((p + vec2(e, 0.0)) * 2.3 + t2) * 0.35;
        float hz = aFbm(p + vec2(0.0, e) + t1) * 0.65 + aFbm((p + vec2(0.0, e)) * 2.3 + t2) * 0.35;
        vec3 n = normalize(vec3((h0 - hx) * 1.45, 1.0, (h0 - hz) * 1.45));

        vec3 vDir = normalize(cameraPosition - vWorld);
        vec3 sDir = normalize(uSunDir);
        vec3 refl = reflect(-vDir, n);

        // Reflected sunlit sky dome + horizon cloud band
        float ry = clamp(refl.y, 0.0, 1.0);
        vec3 skyRefl = mix(uHorizon * 1.05, uZenith * 1.15, pow(ry, 0.68));
        float cloudRefl = smoothstep(0.46, 0.78, aFbm(refl.xz / (ry + 0.22) * 0.9 + vec2(uTime * 0.01, 0.0)));
        skyRefl = mix(skyRefl, mix(uHorizon, vec3(1.0), 0.72), cloudRefl * 0.55);

        // Shallow refracted dark slate architectural basin tiles + subtle sunlight caustics
        vec2 tileUv = fract(vWorld.xz * 0.8);
        float grout = smoothstep(0.03, 0.07, tileUv.x) * smoothstep(0.03, 0.07, tileUv.y);
        float caustic = pow(clamp(aFbm(p * 1.8 - t1 * 1.4), 0.0, 1.0), 2.4) * 0.42;
        vec3 basinCol = vec3(0.045, 0.095, 0.14) * (0.78 + 0.22 * grout) + uSunColor * caustic * 0.26;

        // Crisp water Schlick Fresnel (F0 = 0.035)
        float ndotv = clamp(dot(n, vDir), 0.0, 1.0);
        float fresnel = 0.035 + 0.965 * pow(1.0 - ndotv, 4.4);
        vec3 col = mix(basinCol, skyRefl, clamp(fresnel * 1.18, 0.14, 0.98));

        // Sun specular sparkle on ripples (tight HDR highlight triggers subtle bloom!)
        vec3 halfV = normalize(sDir + vDir);
        float specTight = pow(max(dot(n, halfV), 0.0), 420.0) * 5.2;
        float specBroad = pow(max(dot(n, halfV), 0.0), 48.0) * 0.45;
        col += uSunColor * (specTight + specBroad);

        // Subtle recessed coping shadow along pool rim
        float rim = smoothstep(0.0, 0.07, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
        col *= mix(0.68, 1.0, rim);

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function Vv(s,t,e,n,i){const o=new Kt({color:"#c7d2df",roughness:.28,metalness:.92,envMapIntensity:1.5});Le(o,i);const r=new Kt({color:"#1e2632",roughness:.52,metalness:.65});Le(r,i);const a=new Kt({color:"#cbd5e1",roughness:.55,metalness:.25});Le(a,i);const l=new Kt({color:"#ff2040",emissive:new dt("#ff1a3a"),emissiveIntensity:3.2,roughness:.2}),c=new Ae,h=new Gt(1,1,1),u=new qe(h,o,t.length*4);let f=0;const d=new qe(h,r,t.length),g=new qe(h,a,t.length*2);let v=0;const p=new we(1.15,8,6),m=[];for(let x=0;x<t.length;x++){const S=t[x],M=S.y+S.h*.5+2.2,I=Math.max(1.1,Math.min(2.2,Math.min(S.w,S.d)*.06));for(const C of[-1,1])for(const E of[-1,1])c.position.set(S.x+C*(S.w*.5+I*.12),S.y,S.z+E*(S.d*.5+I*.12)),c.rotation.set(0,0,0),c.scale.set(I,S.h+1.8,I),c.updateMatrix(),u.setMatrixAt(f++,c.matrix);c.position.set(S.x,S.y+S.h*.18,S.z),c.rotation.set(0,0,0),c.scale.set(S.w+.55,3.8,S.d+.55),c.updateMatrix(),d.setMatrixAt(x,c.matrix);let T=M;if(x%2===0){const C=S.w*.64,E=S.d*.64,b=14+x%4*7,y=new X(new Gt(C,b,E),[e[x%e.length],e[x%e.length],n,n,e[x%e.length],e[x%e.length]]);y.position.set(S.x,M+b*.5,S.z),s.add(y),T=M+b}c.position.set(S.x-S.w*.12,T+2.6,S.z+S.d*.08),c.scale.set(S.w*.36,5.2,S.d*.32),c.updateMatrix(),g.setMatrixAt(v++,c.matrix),c.position.set(S.x+S.w*.18,T+1.6,S.z-S.d*.14),c.scale.set(S.w*.22,3.2,S.d*.22),c.updateMatrix(),g.setMatrixAt(v++,c.matrix),x%3===1&&m.push(new D(S.x,S.y+S.h*.5+34.5,S.z))}if(u.instanceMatrix.needsUpdate=!0,d.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,s.add(u,d,g),m.length>0){const x=new qe(p,l,m.length);for(let S=0;S<m.length;S++)c.position.copy(m[S]),c.rotation.set(0,0,0),c.scale.setScalar(1),c.updateMatrix(),x.setMatrixAt(S,c.matrix);x.instanceMatrix.needsUpdate=!0,s.add(x)}return l}function Wv(s,t,e,n,i,o){const r=new Kt({color:"#2b3340",roughness:.34,metalness:.88,envMapIntensity:1.35});Le(r,i);const a=new Kt({color:"#dce4ee",roughness:.22,metalness:.94,envMapIntensity:1.6});Le(a,i);const l=new ze({color:"#d4ecfa",roughness:.05,metalness:.05,ior:1.5,clearcoat:1,envMapIntensity:1.8,transparent:!0,opacity:.34,side:xe,depthWrite:!1}),c=new Kt({color:"#fff7e6",emissive:new dt("#ffdfa0"),emissiveIntensity:1.85,roughness:.2}),h=new Kt({color:"#e0f7ff",emissive:new dt("#38bdf8"),emissiveIntensity:2.1,roughness:.2}),u=new Kt({map:n.rockMap,normalMap:n.rockNormal,normalScale:new rt(1.25,1.25),color:"#d6cdc0",roughness:.9,metalness:0});wu(u,i);const f=new ze({map:n.solarPanelMap,normalMap:n.solarPanelNormal,normalScale:new rt(.85,.85),color:"#ffffff",roughness:.14,metalness:.45,ior:1.54,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:2.1});Le(f,i);const d=new Kt({map:n.concreteMap,normalMap:n.concreteNormal,color:"#cfd6df",roughness:.48,metalness:.42,envMapIntensity:1.1});Le(d,i);const g=new Kt({color:"#171d26",roughness:.62,metalness:.72});Le(g,i);const v=new Kt({map:n.concreteMap,normalMap:n.concreteNormal,color:"#e5e0d8",roughness:.72,metalness:0});Le(v,i);const p=new Kt({map:n.rockMap,normalMap:n.rockNormal,color:"#342c24",roughness:.96,metalness:0});Le(p,i);const m=new Kt({map:n.rockMap,normalMap:n.rockNormal,color:"#5a4a3c",roughness:.92,metalness:0});Le(m,i);const x={value:0},S={value:i.uAtmoSunDir.value.clone()},M={value:i.uAtmoSunColor.value.clone()},I=new Kt({map:n.foliageMap,normalMap:n.foliageNormal,normalScale:new rt(.65,.65),color:"#d8ecc8",roughness:.58,metalness:0,alphaTest:.36,side:xe,envMapIntensity:.95});I.customProgramCacheKey=()=>"botanical-foliage-sss-v1",I.onBeforeCompile=k=>{k.uniforms.uFoliageTime=x,k.uniforms.uFoliageSunDir=S,k.uniforms.uFoliageSunColor=M,k.uniforms.uAtmoCamPos=i.uAtmoCamPos,k.uniforms.uAtmoSunDir=i.uAtmoSunDir,k.uniforms.uAtmoSunColor=i.uAtmoSunColor,k.uniforms.uAtmoRayleigh=i.uAtmoRayleigh,k.uniforms.uAtmoMistColor=i.uAtmoMistColor,k.uniforms.uAtmoDensity=i.uAtmoDensity,k.uniforms.uAtmoMistBase=i.uAtmoMistBase,k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
uniform float uFoliageTime;
varying vec3 vAtmoWorldPos;
varying vec3 vLeafUv;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vLeafUv = vec3(uv, position.y);
        vec4 _fWp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          _fWp = instanceMatrix * _fWp;
        #endif
        vec3 _fWorld = (modelMatrix * _fWp).xyz;
        float swayMask = clamp(uv.y * 0.85 + 0.15, 0.0, 1.0);
        float breeze = sin(uFoliageTime * 2.1 + _fWorld.x * 0.42 + _fWorld.z * 0.36) * 0.095
                     + sin(uFoliageTime * 4.3 + _fWorld.y * 1.4) * 0.032;
        transformed.x += breeze * swayMask;
        transformed.z += breeze * 0.65 * swayMask;`).replace("#include <project_vertex>",`vec4 _lWp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          _lWp = instanceMatrix * _lWp;
        #endif
        vAtmoWorldPos = (modelMatrix * _lWp).xyz;
        #include <project_vertex>`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uFoliageSunDir;
        uniform vec3 uFoliageSunColor;
        uniform vec3 uAtmoCamPos;
        uniform vec3 uAtmoSunDir;
        uniform vec3 uAtmoSunColor;
        uniform vec3 uAtmoRayleigh;
        uniform vec3 uAtmoMistColor;
        uniform float uAtmoDensity;
        uniform float uAtmoMistBase;
        varying vec3 vAtmoWorldPos;
        varying vec3 vLeafUv;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {
          vec3 vDir = normalize(vAtmoWorldPos - uAtmoCamPos);
          float backLit = pow(max(dot(vDir, normalize(uFoliageSunDir)), 0.0), 3.0);
          float crownSun = smoothstep(0.15, 0.95, vLeafUv.y);
          // Warm sunlit botanical subsurface leaf translucency!
          totalEmissiveRadiance += vec3(0.32, 0.56, 0.14) * uFoliageSunColor * (0.14 * crownSun + backLit * 0.48);
        }`)};const T=Hv(i.uAtmoSunDir.value,i.uAtmoSunColor.value,new dt("#0d44a4"),i.uAtmoMistColor.value),C=new ze({map:n.goldMap,roughnessMap:n.goldRough,normalMap:n.goldNormal,normalScale:new rt(.7,.7),color:"#ffe5a3",emissive:new dt("#d97706"),emissiveIntensity:.14,roughness:.34,metalness:.78,clearcoat:.55,clearcoatRoughness:.16,envMapIntensity:1.9});Le(C,i);const E=new Ae,b=t.filter(k=>(k.kind==="solid"||k.kind==="accent")&&k.h>=14&&Math.min(k.w,k.d)>=10);if(b.length>0){const k=new Gt(1,1,1),st=new qe(k,a,b.length*4),Y=new qe(k,r,b.length);let J=0;for(let St=0;St<b.length;St++){const _t=b[St];for(const Mt of[-1,1])for(const Ot of[-1,1])E.position.set(_t.x+Mt*(_t.w*.5+.16),_t.y,_t.z+Ot*(_t.d*.5+.16)),E.rotation.set(0,0,0),E.scale.set(.75,_t.h+.3,.75),E.updateMatrix(),st.setMatrixAt(J++,E.matrix);E.position.set(_t.x,_t.y+_t.h*.5-.65,_t.z),E.rotation.set(0,0,0),E.scale.set(_t.w+.55,.9,_t.d+.55),E.updateMatrix(),Y.setMatrixAt(St,E.matrix)}st.instanceMatrix.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0,s.add(st,Y)}const y=t.filter(k=>k.kind==="solid"&&k.h>=24&&Math.max(k.w,k.d)<=9.5&&Math.min(k.w,k.d)>=4);for(const k of y){const st=k.w*.5,Y=k.d*.5,J=k.y+k.h*.5,St=new Gt(.55,k.h+1.2,.55);for(const Xt of[-1,1])for(const F of[-1,1]){const xt=new X(St,a);xt.position.set(k.x+Xt*(st+.14),k.y+.4,k.z+F*(Y+.14)),xt.castShadow=!0,s.add(xt)}const _t=new Gt(.32,k.h*.84,.16),Mt=new Gt(.16,k.h*.84,.32);for(const Xt of[-1,1]){const F=new X(_t,h);F.position.set(k.x,k.y+1.2,k.z+Xt*(Y+.08)),s.add(F);const xt=new X(Mt,h);xt.position.set(k.x+Xt*(st+.08),k.y+1.2,k.z),s.add(xt)}for(const Xt of[.28,.58,.88]){const F=new X(new Gt(k.w+.72,.55,k.d+.72),C);F.position.set(k.x,k.y-k.h*.5+k.h*Xt,k.z),F.castShadow=!0,s.add(F)}const Ot=new X(new Te(.08,.34,9.5,8),a);Ot.position.set(k.x,J+5.2,k.z),s.add(Ot);const Ut=new X(new we(.38,12,10),c);Ut.position.set(k.x,J+10.1,k.z),s.add(Ut)}const A=new ve;A.position.set(0,36,0);const N=new X(new ee(17.5,.42,14,72),C);N.rotation.x=Math.PI*.5;const z=new X(new ee(17,.1,8,72),h);z.rotation.x=Math.PI*.5;for(let k=0;k<8;k++){const st=k/8*Math.PI*2,Y=new X(new Gt(1.1,.9,1.3),r);Y.position.set(Math.cos(st)*17.5,0,Math.sin(st)*17.5),Y.rotation.y=-st,N.add(Y)}const U=new X(new ee(12.6,.28,12,64),a);U.rotation.x=Math.PI*.36;const O=new X(new ee(12.1,.12,8,64),c);U.add(O),A.add(N,z,U),s.add(A);const G=[],q=[];for(const k of e){const st=k.y-1.5,Y=k.w*.5,J=k.d*.5;q.push({pos:new D(k.x,k.y+1.38,k.z-J-.1),scale:new D(k.w+.4,.24,.26)},{pos:new D(k.x,k.y+1.38,k.z+J+.1),scale:new D(k.w+.4,.24,.26)},{pos:new D(k.x-Y-.1,k.y+1.38,k.z),scale:new D(.26,.24,k.d+.4)},{pos:new D(k.x+Y+.1,k.y+1.38,k.z),scale:new D(.26,.24,k.d+.4)});const St=[[Y*.96,0,0,-.34],[-Y*.96,0,0,.34],[0,J*.96,.34,0],[0,-J*.96,-.34,0],[Y*.8,J*.8,.28,-.28],[-Y*.8,J*.8,.28,.28],[Y*.8,-J*.8,-.28,-.28],[-Y*.8,-J*.8,-.28,.28]];for(const[_t,Mt,Ot,Ut]of St){const Xt=Math.min(6.4,Math.max(3.6,Math.min(k.w,k.d)*.18));G.push({pos:new D(k.x+_t*.92,st-Xt*.42,k.z+Mt*.92),rot:new rn(Ot,0,Ut),scale:new D(.56,Xt,.56)})}}const B=new Gt(1,1,1);if(G.length>0){const k=new qe(B,r,G.length);k.castShadow=!0,k.receiveShadow=!0;for(let st=0;st<G.length;st++)E.position.copy(G[st].pos),E.rotation.copy(G[st].rot),E.scale.copy(G[st].scale),E.updateMatrix(),k.setMatrixAt(st,E.matrix);k.instanceMatrix.needsUpdate=!0,s.add(k)}if(q.length>0){const k=new qe(B,a,q.length);k.receiveShadow=!0;for(let st=0;st<q.length;st++)E.position.copy(q[st].pos),E.rotation.set(0,0,0),E.scale.copy(q[st].scale),E.updateMatrix(),k.setMatrixAt(st,E.matrix);k.instanceMatrix.needsUpdate=!0,s.add(k)}for(const k of[-54,-92,-128]){const st=new ve,Y=new Gt(1.15,13.5,1.55),J=new X(Y,a);J.position.set(-8.1,7.8,0),J.castShadow=!0;const St=new X(Y,a);St.position.set(8.1,7.8,0),St.castShadow=!0;const _t=new X(new Gt(17.8,1.05,1.7),a);_t.position.set(0,14.6,0),_t.castShadow=!0;const Mt=new X(new Gt(15.2,.16,.28),h);Mt.position.set(0,14,0);const Ot=new X(new Gt(15.2,1.5,.16),l);Ot.position.set(0,13.2,0),st.add(J,St,_t,Mt,Ot);const Ut=new Te(.05,.05,1,6);for(const Xt of[-1,1])for(const F of[-11.5,11.5]){const xt=new D(Xt*7.9,14.2,0),Q=new D(Xt*7.4,2.35,F),ft=Q.clone().sub(xt),Lt=ft.length(),Ct=new X(Ut,a);Ct.position.lerpVectors(xt,Q,.5),Ct.scale.set(1,Lt,1),Ct.quaternion.setFromUnitVectors(new D(0,1,0),ft.normalize()),st.add(Ct)}st.position.set(0,0,k),s.add(st)}const K=new X(new ai(9.5,10.25,72),C);K.rotation.x=-Math.PI*.5,K.position.set(0,1.53,0),K.receiveShadow=!0;const ht=new X(new ai(10.32,10.48,72),h);ht.rotation.x=-Math.PI*.5,ht.position.set(0,1.528,0);const gt=new X(new ai(8.2,8.5,72),a);gt.rotation.x=-Math.PI*.5,gt.position.set(0,1.525,0),s.add(K,ht,gt);for(const k of[-1,1]){const st=new X(new Gt(14.3,.12,.18),c);st.position.set(0,1.76,k*7.08);const Y=new X(new Gt(.18,.12,14.3),c);Y.position.set(k*7.08,1.76,0),s.add(st,Y)}for(let k=0;k<32;k++){const st=k/32*Math.PI*2,Y=k%8===0,J=new X(new Gt(Y?.24:.12,.03,Y?2.2:1.05),Y?C:a);J.position.set(Math.sin(st)*9.15,1.525,Math.cos(st)*9.15),J.rotation.y=st,s.add(J)}const At=new li(13.2,13.2);At.rotateX(-Math.PI*.5);for(const k of[-1,1])for(const st of[-1,1]){const Y=k*21,J=st*21,St=new X(At,T);St.position.set(Y,1.545,J),St.userData.noAO=!0,s.add(St);const _t=[[0,-6.74,13.76,.28],[0,6.74,13.76,.28],[-6.74,0,.28,13.2],[6.74,0,.28,13.2]];for(const[Ut,Xt,F,xt]of _t){const Q=new X(new Gt(F,.16,xt),r);Q.position.set(Y+Ut,1.56,J+Xt),Q.receiveShadow=!0,Q.castShadow=!0,s.add(Q)}const Mt=new X(new Gt(13.32,.05,.08),c);Mt.position.set(Y,1.57,J-6.56);const Ot=Mt.clone();Ot.position.set(Y,1.57,J+6.56),s.add(Mt,Ot)}const Nt=[[-31.5,1.5,-31.5,1.28],[31.5,1.5,-31.5,1.32],[-31.5,1.5,31.5,1.22],[31.5,1.5,31.5,1.26],[-12,1.5,-35,1.06],[12,1.5,-35,1.06],[-35,1.5,-12,1.04],[35,1.5,-12,1.04],[-35,1.5,12,1.04],[35,1.5,12,1.04],[-24,21.5,-252,1.18],[24,21.5,-252,1.18],[258,19.5,-32,1.24],[258,19.5,8,1.18],[-258,19.5,-32,1.14],[-258,19.5,8,1.14],[-18,21.5,254,1.14],[18,21.5,254,1.14]],et=new Te(.11,.24,2.75,10),mt=new Te(.045,.1,1.85,8),yt=new li(1.95,1.95),ut=[];for(let k=0;k<Nt.length;k++){const[st,Y,J,St]=Nt[k],_t=new X(new Gt(2.36,.1,2.36),c);_t.position.set(st,Y+.06,J),s.add(_t);const Mt=new X(new Gt(2.65,.56,2.65),v);Mt.position.set(st,Y+.36,J),Mt.castShadow=!0,Mt.receiveShadow=!0,s.add(Mt);const Ot=new X(new Gt(2.26,.08,2.26),p);Ot.position.set(st,Y+.63,J),Ot.receiveShadow=!0,s.add(Ot);const Ut=new X(et,m);Ut.position.set(st,Y+.6+1.3*St,J),Ut.scale.setScalar(St),Ut.rotation.z=(k%3-1)*.055,Ut.castShadow=!0,Ut.receiveShadow=!0,s.add(Ut);for(let F=0;F<3;F++){const xt=F/3*Math.PI*2+k*.9,Q=new X(mt,m);Q.position.set(st+Math.cos(xt)*.44*St,Y+(2.35+F%2*.28)*St,J+Math.sin(xt)*.44*St),Q.scale.setScalar(St),Q.rotation.set(Math.sin(xt)*.55,xt,-Math.cos(xt)*.55),Q.castShadow=!0,s.add(Q)}const Xt=[[0,3.65,0,1.32],[.82,3.15,.52,1.05],[-.78,3.22,-.46,1.08],[.42,2.95,-.84,.96],[-.52,3.92,.36,.98],[.12,4.22,-.18,.88],[-.86,2.92,.55,.92],[.72,3.72,-.45,.94]];for(let F=0;F<Xt.length;F++){const[xt,Q,ft,Lt]=Xt[F],Ct=new D(st+xt*St,Y+Q*St,J+ft*St),Zt=F<2?4:3;for(let ue=0;ue<Zt;ue++){const Ce=ue/Zt*Math.PI+F*.72+k*.5,ce=(ue%2===0?1:-1)*.34+(F%3-1)*.14,We=Lt*St*(.86+(ue*37+F*13)%10*.028);ut.push({pos:Ct.clone().add(new D(Math.cos(Ce)*.18*St,(ue-1)*.12*St,Math.sin(Ce)*.18*St)),rot:new rn(ce,Ce,(ue%3-1)*.25),scale:new D(We,We*.94,We)})}}}if(ut.length>0){const k=new qe(yt,I,ut.length);k.castShadow=!0,k.receiveShadow=!0,k.userData.noAO=!0;for(let st=0;st<ut.length;st++)E.position.copy(ut[st].pos),E.rotation.copy(ut[st].rot),E.scale.copy(ut[st].scale),E.updateMatrix(),k.setMatrixAt(st,E.matrix);k.instanceMatrix.needsUpdate=!0,s.add(k)}const Et=[],Bt=[],Tt=[];for(let k=0;k<b.length;k++){const st=b[k];if(st.w<16||st.d<16)continue;const Y=st.y+st.h*.5,J=st.w*.34,St=st.d*.34;for(const Ot of[-1,1])Et.push({pos:new D(st.x+Ot*J,Y+.62,st.z+St),rot:new rn(-.32,0,0),scale:new D(Math.min(5.2,st.w*.22),.12,2.8)});const _t=st.x-J,Mt=st.z-St;Bt.push({pos:new D(_t,Y+.95,Mt),scale:new D(3.4,1.9,2.4)}),Tt.push({pos:new D(_t,Y+1.92,Mt),scale:new D(2.4,.08,1.7)})}if(Et.length>0){const k=new qe(B,f,Et.length);k.castShadow=!0,k.receiveShadow=!0;for(let st=0;st<Et.length;st++)E.position.copy(Et[st].pos),E.rotation.copy(Et[st].rot),E.scale.copy(Et[st].scale),E.updateMatrix(),k.setMatrixAt(st,E.matrix);k.instanceMatrix.needsUpdate=!0,s.add(k)}if(Bt.length>0){const k=new qe(B,d,Bt.length);k.castShadow=!0,k.receiveShadow=!0;const st=new qe(B,g,Tt.length);for(let Y=0;Y<Bt.length;Y++)E.position.copy(Bt[Y].pos),E.rotation.set(0,0,0),E.scale.copy(Bt[Y].scale),E.updateMatrix(),k.setMatrixAt(Y,E.matrix),E.position.copy(Tt[Y].pos),E.scale.copy(Tt[Y].scale),E.updateMatrix(),st.setMatrixAt(Y,E.matrix);k.instanceMatrix.needsUpdate=!0,st.instanceMatrix.needsUpdate=!0,s.add(k,st)}const Vt=[[-24.5,2.15,-41.7,32,.14],[24.5,2.15,-41.7,32,.14],[-24.5,2.15,41.7,32,.14],[24.5,2.15,41.7,32,.14],[-41.7,2.15,-24.5,.14,32],[-41.7,2.15,24.5,.14,32],[41.7,2.15,-24.5,.14,32],[41.7,2.15,24.5,.14,32]];for(const[k,st,Y,J,St]of Vt){const _t=new X(new Gt(J,1.15,St),l);_t.position.set(k,st,Y),s.add(_t);const Mt=new X(new Gt(J+.08,.07,St+.08),a);Mt.position.set(k,st+.6,Y),s.add(Mt)}const pt=[];for(let k=-44;k>=-142;k-=8)pt.push([-5.5,1.22,k,.2,3.2],[5.5,1.22,k,.2,3.2]);for(let k=44;k<=142;k+=8)pt.push([k,1.22,-5,3.2,.2],[k,1.22,5,3.2,.2]),pt.push([-k,1.22,-5,3.2,.2],[-k,1.22,5,3.2,.2]);for(let k=44;k<=142;k+=8)pt.push([-5,1.22,k,.2,3.2],[5,1.22,k,.2,3.2]);const R=new qe(B,c,pt.length);for(let k=0;k<pt.length;k++){const[st,Y,J,St,_t]=pt[k];E.position.set(st,Y,J),E.rotation.set(0,0,0),E.scale.set(St,.05,_t),E.updateMatrix(),R.setMatrixAt(k,E.matrix)}R.instanceMatrix.needsUpdate=!0,s.add(R);const w=new we(1,16,12),Z=w.attributes.position;for(let k=0;k<Z.count;k++){const st=Z.getX(k),Y=Z.getY(k),J=Z.getZ(k),St=Math.sin(st*3.1+Y*2.7)*Math.cos(J*3.3),_t=Math.sin(Y*5.4-J*4.2)*Math.cos(st*4.8),Mt=.86+St*.16+_t*.08;Z.setXYZ(k,st*Mt,Y*Mt*.78,J*Mt)}Z.needsUpdate=!0,w.computeVertexNormals();const V=[];let nt=731942;const j=()=>(nt=nt*1664525+1013904223>>>0,nt/4294967296),vt=e.length>42?7:e.length>26?9:14;for(const k of e){const st=vt,Y=Math.max(k.w,k.d)*.56;for(let J=0;J<st;J++){const St=J/st*Math.PI*2+j()*.6,_t=Y*(.62+j()*.68),Mt=3.5+j()*24,Ot=.75+j()*2.4;V.push({baseX:k.x+Math.cos(St)*_t,baseY:k.y-Mt,baseZ:k.z+Math.sin(St)*_t,scaleX:Ot*(.8+j()*.55),scaleY:Ot*(.65+j()*.6),scaleZ:Ot*(.8+j()*.55),rx:j()*6.28,ry:j()*6.28,rz:j()*6.28,spinY:(j()-.5)*.22,phase:j()*6.28,amp:.45+j()*.9})}}const ct=new qe(w,u,V.length);ct.castShadow=!0,ct.receiveShadow=!0,s.add(ct);const P=new wi;P.moveTo(0,.55),P.lineTo(1.25,-.35),P.lineTo(.32,-.1),P.lineTo(0,-.45),P.lineTo(-.32,-.1),P.lineTo(-1.25,-.35),P.closePath();const _=new yl(P);_.rotateX(-Math.PI*.5);const H=new Kt({color:"#1e293b",roughness:.7,side:xe});Le(H,i);const it=[],lt=[[68,56,-155],[-145,78,-280],[245,68,-50],[-245,66,55],[45,92,260],[0,185,-35],[455,120,-445],[-465,132,-455],[475,124,465],[-465,74,455],[0,195,-830],[885,198,12],[-885,200,-14],[0,198,845],[0,232,-1360],[1380,236,0],[-1380,236,0],[0,232,1360]];for(let k=0;k<96;k++){const st=lt[k%lt.length];it.push({cx:st[0]+(j()-.5)*65,cy:st[1]+(j()-.5)*28,cz:st[2]+(j()-.5)*65,radius:42+j()*72,speed:(.14+j()*.14)*(k%2===0?1:-1),angle:j()*Math.PI*2,bobPhase:j()*Math.PI*2,scale:.9+j()*.65})}const at=new qe(_,H,it.length);s.add(at);const Dt=(k,st,Y,J)=>{T.uniforms.uSunDir.value.copy(k),T.uniforms.uSunColor.value.copy(st),T.uniforms.uZenith.value.copy(Y),T.uniforms.uHorizon.value.copy(J),S.value.copy(k),M.value.copy(st)},wt=(k,st)=>{T.uniforms.uTime.value=k,x.value=k,N.rotation.z=k*.09,z.rotation.z=k*.09,U.rotation.y=-k*.16,U.rotation.x=Math.PI*.36+Math.sin(k*.25)*.08,o.emissiveIntensity=1.4+(Math.sin(k*2.4)*.5+.5)*3;for(let Y=0;Y<V.length;Y++){const J=V[Y];E.position.set(J.baseX,J.baseY+Math.sin(k*.65+J.phase)*J.amp,J.baseZ),E.rotation.set(J.rx,J.ry+k*J.spinY,J.rz),E.scale.set(J.scaleX,J.scaleY,J.scaleZ),E.updateMatrix(),ct.setMatrixAt(Y,E.matrix)}ct.instanceMatrix.needsUpdate=!0;for(let Y=0;Y<it.length;Y++){const J=it[Y];J.angle+=J.speed*st;const St=J.cx+Math.cos(J.angle)*J.radius,_t=J.cz+Math.sin(J.angle)*J.radius,Mt=J.cy+Math.sin(k*1.1+J.bobPhase)*2.4,Ot=J.speed>0?-J.angle:-J.angle+Math.PI,Ut=(J.speed>0?1:-1)*.28;E.position.set(St,Mt,_t),E.rotation.set(0,Ot,Ut),E.scale.set(J.scale,J.scale*(.85+Math.sin(k*7.5+J.bobPhase)*.15),J.scale),E.updateMatrix(),at.setMatrixAt(Y,E.matrix)}at.instanceMatrix.needsUpdate=!0};return wt(0,0),{debrisMesh:ct,debris:V,birdMesh:at,birds:it,aviationLightMat:o,waterMat:T,syncAtmosphere:Dt,update:wt}}function Yv(s,t,e){const n=new ze({map:t.bladeMap,normalMap:t.bladeNormal,normalScale:new rt(.72,.72),roughnessMap:t.goldRough,color:"#f2f7fc",roughness:.26,metalness:1,clearcoat:.72,clearcoatRoughness:.08,envMapIntensity:2.45}),i=t.carbonMap.clone();i.needsUpdate=!0,i.repeat.set(5,8);const o=t.carbonNormal.clone();o.needsUpdate=!0,o.repeat.set(5,8);const r=new ze({map:t.carbonMap,normalMap:t.carbonNormal,normalScale:new rt(.52,.52),color:"#283244",roughness:.22,metalness:.9,clearcoat:.48,clearcoatRoughness:.14,envMapIntensity:1.75}),a=new ze({map:t.goldMap,roughnessMap:t.goldRough,normalMap:t.goldNormal,normalScale:new rt(.65,.65),color:"#ffe49e",roughness:.34,metalness:.88,clearcoat:.55,clearcoatRoughness:.12,envMapIntensity:2.15}),l=new Kt({map:i,normalMap:o,normalScale:new rt(.95,.95),color:"#1b222e",roughness:.58,metalness:.26,envMapIntensity:1.05}),c=new le({transparent:!0,depthWrite:!1,blending:me,side:xe,uniforms:{uTime:{value:0},uColor:{value:new dt("#38bdf8")},uIntensity:{value:.9}},vertexShader:`
      varying vec3 vLocalPos;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        vLocalPos = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vLocalPos;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      void main() {
        float along = clamp(-vLocalPos.z / 0.76, 0.0, 1.0);
        float waveA = sin(along * 26.0 - uTime * 9.5) * 0.5 + 0.5;
        float waveB = sin(along * 52.0 - uTime * 15.0 + vLocalPos.y * 45.0) * 0.5 + 0.5;
        float fresnel = pow(1.0 - abs(dot(normalize(vNormalV), normalize(vViewPos))), 1.7);
        float tipBoost = smoothstep(0.55, 1.0, along) * 0.55;
        float energy = (0.36 + waveA * 0.42 + waveB * 0.22 + tipBoost) * uIntensity;
        vec3 col = mix(uColor * 1.45, vec3(0.96, 0.99, 1.0) * 2.1, clamp(fresnel * 0.65 + waveB * 0.35 + tipBoost * 0.4, 0.0, 1.0));
        float alpha = clamp((0.35 + fresnel * 0.55 + waveA * 0.22) * min(1.3, uIntensity), 0.15, 0.96);
        gl_FragColor = vec4(col * energy, alpha);
      }
    `}),h=new wi;h.moveTo(0,.028),h.quadraticCurveTo(.34,.036,.66,.068),h.lineTo(.75,.056),h.lineTo(.68,.026),h.quadraticCurveTo(.34,.002,0,-.008),h.closePath();const u=new as(h,{depth:.008,bevelEnabled:!0,bevelThickness:.0045,bevelSize:.004,bevelSegments:2,curveSegments:18});u.translate(0,0,-.004),u.rotateY(Math.PI*.5);const f=new X(u,n);f.position.set(0,.012,-.065),s.add(f);const d=new wi;d.moveTo(.02,-.006),d.quadraticCurveTo(.34,.003,.68,.027),d.lineTo(.76,.056),d.lineTo(.69,.014),d.quadraticCurveTo(.34,-.012,.02,-.018),d.closePath();const g=new as(d,{depth:.003,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2,curveSegments:18});g.translate(0,0,-.0015),g.rotateY(Math.PI*.5);const v=new X(g,c);v.position.set(0,.012,-.065),s.add(v);const p=new wi;p.moveTo(.05,.015),p.quadraticCurveTo(.34,.023,.62,.048),p.lineTo(.6,.039),p.quadraticCurveTo(.34,.015,.05,.007),p.closePath();const m=new as(p,{depth:.014,bevelEnabled:!1,curveSegments:16});m.translate(0,0,-.007),m.rotateY(Math.PI*.5);const x=new X(m,e);x.position.set(0,.012,-.065),s.add(x);const S=new X(new Gt(.022,.046,.045),a);S.position.set(0,.022,-.075),s.add(S);const M=new X(new Te(.036,.032,.034,16),r);M.rotation.x=Math.PI*.5,M.position.set(0,.016,-.038),s.add(M);const I=new X(new Te(.042,.042,.01,18),a);I.rotation.x=Math.PI*.5,I.position.set(0,.016,-.052),s.add(I);for(const b of[-1,1]){const y=new X(new Gt(.088,.014,.042),r);y.position.set(b*.048,.022,-.044),y.rotation.set(.1,b*.24,b*-.36),s.add(y);const A=new X(new Gt(.046,.005,.012),e);A.position.set(b*.048,.028,-.044),A.rotation.set(.1,b*.24,b*-.36),s.add(A)}const T=new X(new Te(.022,.026,.25,18),l);T.scale.set(.76,1,1.15),T.rotation.x=Math.PI*.45,T.position.set(0,-.008,.092),s.add(T);const C=new ee(.0235,.0042,6,16);for(let b=0;b<8;b++){const y=new X(C,b%2===0?r:a);y.scale.set(.8,1.12,1),y.position.set(0,.006-b*.004,-.005+b*.026),y.rotation.x=b%2===0?.22:-.22,s.add(y)}const E=new X(new Te(.027,.022,.036,16),r);E.scale.set(.78,1,1.15),E.rotation.x=Math.PI*.45,E.position.set(0,-.028,.22),s.add(E);for(let b=0;b<3;b++){const y=new X(new Gt(.014,.005,.018),e);y.position.set(0,.044+b*.002,-.1-b*.032),s.add(y)}return s.position.set(.32,-.25,-.46),s.rotation.set(.08,.19,-.11),{update:(b,y,A)=>{c.uniforms.uTime.value=b,c.uniforms.uColor.value.copy(y),c.uniforms.uIntensity.value=A}}}function Xv(s){const t={value:0},e=new le({uniforms:{uTime:t},vertexShader:`
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vObjPos;
      void main() {
        vObjPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      varying vec3 vNormalW;
      varying vec3 vWorldPos;
      varying vec3 vObjPos;
      float pNoise(vec3 p) {
        return sin(p.x * 3.7 + uTime * 2.8) * cos(p.y * 4.1 - uTime * 2.2) * sin(p.z * 3.9 + uTime * 3.1) * 0.5 + 0.5;
      }
      void main() {
        vec3 n = normalize(vNormalW);
        vec3 vDir = normalize(cameraPosition - vWorldPos);
        float ndotv = clamp(dot(n, vDir), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.2);

        vec3 p = vObjPos * 2.4;
        float t1 = pNoise(p);
        float t2 = pNoise(p * 2.3 + vec3(t1 * 1.6, -uTime * 0.9, t1 * 1.1));
        float turb = clamp(t1 * 0.55 + t2 * 0.45, 0.0, 1.0);

        // White-hot incandescent plasma heart -> molten solar orange -> dark magma crust fissures -> fiery crimson rim!
        vec3 darkCrust = vec3(0.42, 0.04, 0.01);
        vec3 moltenMid = vec3(1.85, 0.45, 0.04);
        vec3 whiteHot = vec3(3.2, 2.5, 1.15);
        vec3 col = mix(darkCrust, moltenMid, smoothstep(0.18, 0.62, turb));
        col = mix(col, whiteHot, smoothstep(0.58, 0.92, turb) * (0.45 + ndotv * 0.55));
        col += vec3(2.4, 0.32, 0.08) * fresnel * 1.45;
        gl_FragColor = vec4(col, 1.0);
      }
    `}),n=new He({color:"#7dd3fc",transparent:!0,opacity:.62,blending:me,depthWrite:!1,side:xe}),i=new le({transparent:!0,depthWrite:!1,side:xe,blending:me,uniforms:{uTime:t,uColor:{value:new dt("#ff3054")}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      void main() {
        vec3 vDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - abs(dot(normalize(vNormal), vDir)), 2.0);
        // Crisp futuristic honeycomb armor grid with sweeping energy scanline
        vec2 g = vUv * vec2(8.0, 10.0);
        vec2 f = abs(fract(g) - 0.5);
        float grid = smoothstep(0.41, 0.48, max(f.x, f.y));
        float scan = smoothstep(0.86, 1.0, sin(vUv.y * 12.0 - uTime * 4.5) * 0.5 + 0.5);
        float edgeFrame = smoothstep(0.44, 0.50, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
        float a = clamp(0.18 + fresnel * 0.48 + grid * 0.28 + edgeFrame * 0.58 + scan * 0.24, 0.0, 0.94);
        vec3 col = uColor * (1.2 + fresnel * 0.9 + edgeFrame * 1.1 + scan * 0.8);
        gl_FragColor = vec4(col, a);
      }
    `});return{uTime:t,chassisMat:new ze({map:s.carbonMap,normalMap:s.carbonNormal,normalScale:new rt(.82,.82),color:"#202a38",roughness:.26,metalness:.88,clearcoat:.48,clearcoatRoughness:.14,envMapIntensity:1.85}),ceramicMat:new ze({color:"#f2f6fb",roughness:.13,metalness:.24,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:2.15}),lensGlassMat:new ze({color:"#0a1019",roughness:.012,metalness:.05,ior:1.62,clearcoat:1,clearcoatRoughness:.01,transparent:!0,opacity:.62,envMapIntensity:2.8}),crimsonCoreMat:new Kt({color:"#ff2442",emissive:new dt("#ff1436"),emissiveIntensity:3.4,roughness:.08}),amberCoreMat:new Kt({color:"#ff8a1f",emissive:new dt("#ff5500"),emissiveIntensity:3.6,roughness:.08}),amethystCoreMat:new Kt({color:"#e879f9",emissive:new dt("#c026d3"),emissiveIntensity:3.4,roughness:.08}),prismCoreMat:new ze({color:"#5eead4",emissive:new dt("#14b8a6"),emissiveIntensity:2.6,roughness:.06,metalness:.25,clearcoat:1,flatShading:!0}),bomberCoreMat:e,thrusterMat:new Kt({color:"#e0f2fe",emissive:new dt("#38bdf8"),emissiveIntensity:3,roughness:.1}),jetPlumeMat:n,goldMat:new ze({map:s.goldMap,roughnessMap:s.goldRough,normalMap:s.goldNormal,normalScale:new rt(.7,.7),color:"#ffe296",emissive:new dt("#f59e0b"),emissiveIntensity:.35,roughness:.26,metalness:.9,clearcoat:.65,clearcoatRoughness:.1,envMapIntensity:2.2}),shieldPlateMat:i,laserMat:new Is({color:"#ff2442",transparent:!0,opacity:.92,blending:me,depthWrite:!1}),sniperLaserMat:new Is({color:"#fde047",transparent:!0,opacity:.96,blending:me,depthWrite:!1}),tetherMat:new Is({color:"#2dd4bf",transparent:!0,opacity:.9,blending:me,depthWrite:!1})}}function Yo(s,t,e){const n=new wi;n.moveTo(0,t*.42),n.lineTo(s*.72,t*.16),n.lineTo(s,-t*.28),n.lineTo(s*.85,-t*.44),n.lineTo(0,-t*.22),n.closePath();const i=new as(n,{depth:e,bevelEnabled:!0,bevelThickness:e*.35,bevelSize:e*.3,bevelSegments:2});return i.rotateX(Math.PI*.5),i}function Xa(s,t,e,n,i,o,r=1,a=0,l=1){const c=new ve,h=e.kind==="aegis",u=e.kind==="sniper",f=e.kind==="bomber",d=e.kind==="phantom",g=e.kind==="titan",v=e.kind==="prism",p=g?1.68:h?1.24:u?1.15:f?1.12:d?1.1:v?1.18:1;let m,x;if(d){const y=new X(new ks(1.15*p,2.75*p,4),n.chassisMat);y.rotation.x=Math.PI*.5,y.rotation.z=Math.PI*.25,y.scale.set(1.35,1,.52),y.castShadow=!0,c.add(y);const A=new X(new un(.62*p,0),n.amethystCoreMat);A.position.z=.55*p,A.scale.set(.85,.85,1.65),c.add(A);for(const z of[-1,1]){const U=new X(new Gt(1.85*p,.12*p,.65*p),n.chassisMat);U.position.set(z*1.05*p,0,-.35*p),U.rotation.y=z*-.45,c.add(U);const O=new X(new Gt(1.85*p,.06*p,.12*p),n.amethystCoreMat);O.position.set(z*1.05*p,0,-.02*p),O.rotation.y=z*-.45,c.add(O)}m=new X(new ee(1.68*p,.065*p,10,6),n.amethystCoreMat),m.rotation.x=Math.PI*.32,c.add(m);const N=new an(new pn({map:i,color:"#d946ef",transparent:!0,opacity:.58,blending:me,depthWrite:!1}));N.scale.set(6.8,6.8,1),N.userData.noAO=!0,c.add(N)}else if(v){const y=new X(new un(1.05*p,0),n.prismCoreMat);y.scale.set(.88,1.85,.88),y.castShadow=!0,c.add(y);const A=new X(new ee(1.65*p,.09*p,10,32),n.goldMat);A.rotation.x=Math.PI*.5,c.add(A),m=new X(new ee(2.05*p,.075*p,10,32),n.prismCoreMat);for(let z=0;z<4;z++){const U=z/4*Math.PI*2,O=new X(new un(.28*p,0),n.goldMat);O.position.set(Math.cos(U)*2.05*p,Math.sin(U)*2.05*p,0),m.add(O)}c.add(m);const N=new an(new pn({map:i,color:"#2dd4bf",transparent:!0,opacity:.62,blending:me,depthWrite:!1}));N.scale.set(8.2,8.2,1),N.userData.noAO=!0,c.add(N)}else if(g){const y=new X(new we(1.15*p,26,20),n.chassisMat);y.scale.set(1.18,.96,1.38),y.castShadow=!0,c.add(y);const A=new X(new we(1.24*p,24,14,0,Math.PI*2,0,Math.PI*.45),n.ceramicMat);A.scale.set(1.2,1,1.4),A.position.y=.08*p,c.add(A);const N=new X(new ee(1.42*p,.14*p,12,36),n.goldMat);N.rotation.x=Math.PI*.5,N.position.y=.88*p,c.add(N);const z=new X(new we(.48*p,18,14),n.crimsonCoreMat);z.position.z=1.45*p,c.add(z);const U=Yo(2.05*p,1.35*p,.16*p);for(const q of[-1,1]){const B=new X(U,n.goldMat);B.position.set(q*.95*p,.12*p,-.08*p),B.scale.x=q,B.rotation.z=q*-.14,c.add(B);const K=new X(new ks(.28*p,2*p,12,1,!0),n.jetPlumeMat);K.rotation.x=-Math.PI*.5,K.position.set(q*1.45*p,-.25*p,-1.9*p),K.userData.noAO=!0,c.add(K)}m=new X(new ee(2.15*p,.11*p,12,40),n.goldMat);for(let q=0;q<6;q++){const B=q/6*Math.PI*2,K=new X(new Gt(.32*p,.24*p,.3*p),n.crimsonCoreMat);K.position.set(Math.cos(B)*2.15*p,Math.sin(B)*2.15*p,0),K.rotation.z=B,m.add(K)}c.add(m),x=new ve;const O=new Te(2.85*p*.72,2.85*p*.72,2.45*p*.72,20,1,!0,-.45,.9);for(let q=0;q<3;q++){const B=new ve;B.rotation.y=q/3*Math.PI*2;const K=new X(O,n.shieldPlateMat);K.userData.noAO=!0,B.add(K),x.add(B)}c.add(x);const G=new an(new pn({map:i,color:"#f59e0b",transparent:!0,opacity:.54,blending:me,depthWrite:!1}));G.scale.set(11.5,11.5,1),G.userData.noAO=!0,c.add(G)}else if(f){const y=new X(new we(.95*p,28,22),n.bomberCoreMat);y.userData.noAO=!0,c.add(y);const A=new X(new we(1.12*p,20,14),n.lensGlassMat);A.userData.noAO=!0,c.add(A);const N=new X(new ee(1.38*p,.12*p,10,28),n.chassisMat);N.rotation.x=Math.PI*.5,c.add(N),m=new X(new ee(1.75*p,.08*p,10,32),n.amberCoreMat);for(let U=0;U<4;U++){const O=U/4*Math.PI*2,G=new X(new Gt(.28*p,.42*p,.22*p),n.chassisMat);G.position.set(Math.cos(O)*1.48*p,Math.sin(O)*1.48*p,0),G.rotation.z=O,m.add(G)}c.add(m);const z=new an(new pn({map:i,color:"#ff6a00",transparent:!0,opacity:.62,blending:me,depthWrite:!1}));z.scale.set(7.2,7.2,1),z.userData.noAO=!0,c.add(z)}else if(u){const y=new X(new we(.88*p,22,16),n.chassisMat);y.scale.set(.92,.78,1.85),y.castShadow=!0,c.add(y);const A=new Gt(.18*p,.26*p,2.55*p);for(const U of[-1,1]){const O=new X(A,n.goldMat);O.position.set(U*.44*p,0,1.35*p),c.add(O);const G=new X(new Gt(.1*p,2.35*p,.78*p),n.ceramicMat);G.position.set(U*.72*p,0,-.45*p),G.rotation.z=U*.26,c.add(G)}const N=new X(new we(.32*p,16,12),n.goldMat);N.position.z=1.45*p,c.add(N),m=new X(new ee(1.55*p,.06*p,10,32),n.goldMat),c.add(m);const z=new an(new pn({map:i,color:"#fde047",transparent:!0,opacity:.52,blending:me,depthWrite:!1}));z.scale.set(6.4,6.4,1),z.userData.noAO=!0,c.add(z)}else{const y=new X(new we(.95*p,24,18),n.chassisMat);y.scale.set(1.02,.88,1.25),y.castShadow=!0,c.add(y);const A=new X(new we(1.02*p,24,14,0,Math.PI*2,0,Math.PI*.43),n.ceramicMat);A.scale.set(1.06,.92,1.28),A.position.y=.04*p,A.castShadow=!0,c.add(A);const N=new X(new we(.98*p,22,12,0,Math.PI*2,Math.PI*.62,Math.PI*.38),n.ceramicMat);N.scale.set(.98,.88,1.18),c.add(N);const z=new X(new ee(.46*p,.095*p,12,24),n.chassisMat);z.position.z=1.08*p,c.add(z);const U=new X(new Te(.42*p,.48*p,.34*p,20),n.chassisMat);U.rotation.x=Math.PI*.5,U.position.z=.96*p,c.add(U);const O=new X(new we(.26*p,16,12),n.crimsonCoreMat);O.position.z=1.04*p,c.add(O);const G=new X(new we(.42*p,20,14,0,Math.PI*2,0,Math.PI*.5),n.lensGlassMat);G.rotation.x=Math.PI*.5,G.position.z=1*p,G.userData.noAO=!0,c.add(G);const q=Yo(1.55*p,1.05*p,.11*p);for(const K of[-1,1]){const ht=new X(q,n.ceramicMat);ht.position.set(K*.72*p,.08*p,-.05*p),ht.scale.x=K,ht.rotation.z=K*-.16,ht.castShadow=!0,c.add(ht);const gt=new X(new Te(.24*p,.28*p,.85*p,16),n.chassisMat);gt.rotation.x=Math.PI*.5,gt.position.set(K*1.15*p,-.22*p,-.35*p),c.add(gt);const At=new X(new ee(.18*p,.05*p,8,16),n.thrusterMat);At.position.set(K*1.15*p,-.22*p,-.78*p),c.add(At);const Nt=new X(new ks(.17*p,1.35*p,12,1,!0),n.jetPlumeMat);Nt.rotation.x=-Math.PI*.5,Nt.position.set(K*1.15*p,-.22*p,-1.45*p),Nt.userData.noAO=!0,c.add(Nt)}m=new X(new ee(1.62*p,.065*p,10,36),n.chassisMat);for(let K=0;K<4;K++){const ht=K/4*Math.PI*2,gt=new X(new Gt(.24*p,.18*p,.22*p),n.crimsonCoreMat);gt.position.set(Math.cos(ht)*1.62*p,Math.sin(ht)*1.62*p,0),gt.rotation.z=ht,m.add(gt)}c.add(m);const B=new an(new pn({map:i,color:"#ff2442",transparent:!0,opacity:.42,blending:me,depthWrite:!1}));if(B.scale.set(h?6.6:5,h?6.6:5,1),B.userData.noAO=!0,c.add(B),h){x=new ve;const K=new Te(2.35,2.35,2.15,18,1,!0,-.48,.96),ht=new Te(2.38,2.38,.14,18,1,!0,-.5,1);for(const gt of[-1,1]){const At=new ve;At.rotation.y=gt===1?Math.PI*.5:-Math.PI*.5;const Nt=new X(K,n.shieldPlateMat);Nt.userData.noAO=!0;const et=new X(ht,n.chassisMat);et.position.y=1.08;const mt=new X(ht,n.chassisMat);mt.position.y=-1.08,At.add(Nt,et,mt),x.add(At)}c.add(x)}}c.position.set(e.x,e.y,e.z),o.add(c);const S=new ye,M=new Float32Array(6),I=new Ie(M,3);S.setAttribute("position",I);const T=new Vo(S,u?n.sniperLaserMat:n.laserMat);T.visible=!1,T.frustumCulled=!1,o.add(T);let C,E;if(v){const y=new ye;E=new Ie(new Float32Array(6),3),y.setAttribute("position",E),C=new Vo(y,n.tetherMat),C.visible=!1,C.frustumCulled=!1,o.add(C)}const b=g?4+a:h?2+a:v||(u||d)&&a>=1?2:1;return{id:s,fortressId:t,waveIndex:r,kind:e.kind,anchorX:e.x,anchorY:e.y,anchorZ:e.z,orbitR:e.orbitR,angle:Math.random()*Math.PI*2,x:e.x,y:e.y,z:e.z,hp:b,maxHp:b,cadenceMult:l,alive:!0,respawnTimer:0,aimTimer:0,chargePulse:0,warpCd:d?2.2+Math.random()*1.4:0,fireCd:(u?1.4+Math.random()*1:g?1.7+Math.random()*.8:1.1+Math.random()*1.1)*l,mesh:c,ringMesh:m,shieldGroup:x,laserLine:T,laserPosAttr:I,tetherLine:C,tetherPosAttr:E,tetherTargetId:null,buffedByPrism:!1}}function $v(s,t){const e=s.shieldRadius<=.1,n=e?new Gt(14.4,9.2,.38):new Jo(s.shieldRadius,2),i=new le({transparent:!0,depthWrite:!1,side:xe,blending:me,uniforms:{uTime:{value:0},uColor:{value:new dt("#ff2442")}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float rim = pow(1.0 - abs(dot(normalize(vNormal), viewDir)), 2.0);
        float scan = sin(vWorldPos.y * 3.4 - uTime * 5.2) * 0.5 + 0.5;
        float bars = smoothstep(0.62, 0.92, sin(vWorldPos.y * 5.5 + uTime * 3.2) * 0.5 + 0.5);
        float alpha = (0.14 + rim * 0.44 + bars * 0.18) * (0.78 + scan * 0.22);
        gl_FragColor = vec4(uColor * (1.15 + rim * 0.8 + bars * 0.5), alpha);
      }
    `}),o=new X(n,i);o.position.set(s.corePos[0],s.corePos[1],s.corePos[2]),o.userData.noAO=!0,t.add(o);const r=new Bf(n),a=new ru(r,new Is({color:"#ff526c",transparent:!0,opacity:e?.55:.34,blending:me,depthWrite:!1}));return a.position.copy(o.position),a.userData.noAO=!0,t.add(a),{def:s,liberated:!1,shieldBroken:!1,wave:1,waveTotal:Math.max(1,s.waves.length),spawnedWave:0,domeMesh:o,domeWire:a,domeMat:i,activeDefenders:[]}}function qv(s){const t=new ve;t.userData.noAO=!0;const e=new ee(1.15,.085,8,6),n=new He({color:"#38bdf8",transparent:!0,opacity:.46,blending:me,depthWrite:!1}),i=[];for(let l=0;l<12;l++){const c=new X(e,n);c.userData.noAO=!0,c.visible=!1,t.add(c),i.push(c)}s.add(t);const o=new D,r=new D;return{group:t,nodes:i,update:(l,c,h,u,f)=>{if(t.visible=u,!u)return;n.color.set(f);const d=l.distanceTo(c);if(d<24){for(const p of i)p.visible=!1;return}const g=Math.min(24,d*.14),v=h*.42%1;for(let p=0;p<i.length;p++){const m=(p+v)/i.length*.86+.07,x=Math.min(1,m+.03);o.lerpVectors(l,c,m),o.y+=Math.sin(m*Math.PI)*g,r.lerpVectors(l,c,x),r.y+=Math.sin(x*Math.PI)*g;const S=i[p];S.visible=!0,S.position.copy(o),S.lookAt(r);const M=.72+.38*Math.sin(m*Math.PI);S.scale.setScalar(M*(.85+Math.sin(h*4+p)*.12))}}}}function Kv(s,t,e,n){const i=new ve,o=[new rt(.01,-5.2),new rt(1.4,-3.6),new rt(2.65,-1.2),new rt(3.15,.8),new rt(2.4,3.2),new rt(.9,4.9),new rt(.01,5.6)],r=new X(new xl(o,28),t.ceramicMat);r.castShadow=!0,i.add(r);const a=new ee(3.05,.24,10,32);for(let b=0;b<3;b++){const y=new X(a,t.chassisMat);y.rotation.y=b/3*Math.PI,y.scale.set(.95,1.48,.95),i.add(y)}const l=new X(new ee(1.55,.28,12,32),t.goldMat);l.position.set(0,.5,2.75),i.add(l);const c=new X(new we(1.15,24,18),t.crimsonCoreMat);c.position.set(0,.5,2.55),i.add(c);const h=new X(new we(1.48,24,16,0,Math.PI*2,0,Math.PI*.5),t.lensGlassMat);h.rotation.x=Math.PI*.5,h.position.set(0,.5,2.45),h.userData.noAO=!0,i.add(h);const u=new X(new ee(6.6,.28,14,52),t.goldMat);for(let b=0;b<6;b++){const y=b/6*Math.PI*2,A=new X(new Gt(.9,.55,.72),t.chassisMat);A.position.set(Math.cos(y)*6.6,Math.sin(y)*6.6,0),A.rotation.z=y,u.add(A)}const f=new X(new ee(8.5,.2,12,52),t.chassisMat),d=new X(new ee(8.5,.08,8,52),t.crimsonCoreMat);f.add(d),f.rotation.x=Math.PI*.42,i.add(u,f);const g=new ve,v=Yo(9.6,2.5,.34),p=Yo(7.8,.65,.42);for(const b of[-1,1])for(let y=0;y<3;y++){const A=new ve,N=new X(v,y===1?t.goldMat:t.ceramicMat),z=new X(p,y===1?t.crimsonCoreMat:t.goldMat);z.position.set(.6,.02,.08),A.add(N,z),A.scale.x=b,A.position.set(b*2.5,2.2-y*2.1,-1.2),A.rotation.set(.14,b*-.22,b*(.42-y*.34)),g.add(A)}i.add(g);const m=new an(new pn({map:e,color:"#fde047",transparent:!0,opacity:.48,blending:me,depthWrite:!1}));m.scale.set(22,22,1),m.userData.noAO=!0,i.add(m),i.position.set(0,236,-22),i.visible=!1,n.add(i);const x=new ye,S=new Ie(new Float32Array(6),3);x.setAttribute("position",S);const M=new Vo(x,t.laserMat);M.visible=!1,M.frustumCulled=!1,n.add(M);const I=new we(1.15,20,16),T=new ee(1.45,.16,10,28),C=new ee(2.25,.12,10,32),E=[];for(let b=0;b<5;b++){const y=new ve,A=new X(I,t.goldMat);A.scale.set(.95,1.35,.95);const N=new X(T,t.ceramicMat);N.rotation.x=Math.PI*.5;const z=new X(C,t.crimsonCoreMat),U=new an(new pn({map:e,color:"#fde047",transparent:!0,opacity:.62,blending:me,depthWrite:!1}));U.scale.set(7,7,1),U.userData.noAO=!0,y.add(A,N,z,U),y.visible=!1,n.add(y),E.push({id:s(),angle:b/5*Math.PI*2,radius:15.5+b%2*3.5,yOffset:(b-2)*2.1,x:0,y:236,z:0,broken:!1,mesh:y})}return{active:!1,defeated:!1,hp:24,maxHp:24,phase:1,angle:0,x:0,y:236,z:-16,fireCd:2,aimTimer:0,mesh:i,haloA:u,haloB:f,wingGroup:g,laserLine:M,laserPosAttr:S,weakpoints:E}}const zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Pi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const jv=new Ml(-1,1,1,-1,0,1);class Zv extends ye{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}}const Jv=new Zv;class sa{constructor(t){this._mesh=new X(Jv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,jv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Tu extends Pi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Pn.clone(t.uniforms),this.material=new le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new sa(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Zc extends Pi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class Qv extends Pi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class t1{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tu(zs),this.copyPass.material.blending=Fe,this.clock=new qf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zc!==void 0&&(r instanceof Zc?n=!0:r instanceof Qv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class e1 extends Pi{constructor(t,e,n=null,i=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new dt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=i}}const To={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new rt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ae},cameraProjectionMatrixInverse:{value:new ae},cameraWorldMatrix:{value:new ae},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new D(-1,-1,-1)},sceneBoxMax:{value:new D(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Eo={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},$a={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function n1(s=5){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=i1(t),n=e.length,i=new Uint8Array(n*4);for(let r=0;r<n;++r){const a=e[r],l=2*Math.PI*a/n,c=new D(Math.cos(l),Math.sin(l),0).normalize();i[r*4]=(c.x*.5+.5)*255,i[r*4+1]=(c.y*.5+.5)*255,i[r*4+2]=127,i[r*4+3]=255}const o=new fl(i,t,t);return o.wrapS=En,o.wrapT=En,o.needsUpdate=!0,o}function i1(s){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,n=Array(e).fill(0);let i=Math.floor(t/2),o=t-1;for(let r=1;r<=e;){if(i===-1&&o===t?(o=t-2,i=0):(o===t&&(o=0),i<0&&(i=t-1)),n[i*t+o]!==0){o-=2,i++;continue}else n[i*t+o]=r++;o++,i--}return n}const Ao={defines:{SAMPLES:16,SAMPLE_VECTORS:Eu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new rt},cameraProjectionMatrixInverse:{value:new ae},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Eu(s,t,e){const n=s1(s,t,e);let i="vec3[SAMPLES](";for(let o=0;o<s;o++){const r=n[o];i+=`vec3(${r.x}, ${r.y}, ${r.z})${o<s-1?",":")"}`}return i}function s1(s,t,e){const n=[];for(let i=0;i<s;i++){const o=2*Math.PI*t*i/s,r=Math.pow(i/(s-1),e);n.push(new D(Math.cos(o),Math.sin(o),r))}return n}class o1{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,i){return t[0]*e+t[1]*n+t[2]*i}dot4(t,e,n,i,o){return t[0]*e+t[1]*n+t[2]*i+t[3]*o}noise(t,e){let n,i,o;const r=.5*(Math.sqrt(3)-1),a=(t+e)*r,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,g=t-f,v=e-d;let p,m;g>v?(p=1,m=0):(p=0,m=1);const x=g-p+h,S=v-m+h,M=g-1+2*h,I=v-1+2*h,T=l&255,C=c&255,E=this.perm[T+this.perm[C]]%12,b=this.perm[T+p+this.perm[C+m]]%12,y=this.perm[T+1+this.perm[C+1]]%12;let A=.5-g*g-v*v;A<0?n=0:(A*=A,n=A*A*this.dot(this.grad3[E],g,v));let N=.5-x*x-S*S;N<0?i=0:(N*=N,i=N*N*this.dot(this.grad3[b],x,S));let z=.5-M*M-I*I;return z<0?o=0:(z*=z,o=z*z*this.dot(this.grad3[y],M,I)),70*(n+i+o)}noise3d(t,e,n){let i,o,r,a;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),f=Math.floor(n+c),d=1/6,g=(h+u+f)*d,v=h-g,p=u-g,m=f-g,x=t-v,S=e-p,M=n-m;let I,T,C,E,b,y;x>=S?S>=M?(I=1,T=0,C=0,E=1,b=1,y=0):x>=M?(I=1,T=0,C=0,E=1,b=0,y=1):(I=0,T=0,C=1,E=1,b=0,y=1):S<M?(I=0,T=0,C=1,E=0,b=1,y=1):x<M?(I=0,T=1,C=0,E=0,b=1,y=1):(I=0,T=1,C=0,E=1,b=1,y=0);const A=x-I+d,N=S-T+d,z=M-C+d,U=x-E+2*d,O=S-b+2*d,G=M-y+2*d,q=x-1+3*d,B=S-1+3*d,K=M-1+3*d,ht=h&255,gt=u&255,At=f&255,Nt=this.perm[ht+this.perm[gt+this.perm[At]]]%12,et=this.perm[ht+I+this.perm[gt+T+this.perm[At+C]]]%12,mt=this.perm[ht+E+this.perm[gt+b+this.perm[At+y]]]%12,yt=this.perm[ht+1+this.perm[gt+1+this.perm[At+1]]]%12;let ut=.6-x*x-S*S-M*M;ut<0?i=0:(ut*=ut,i=ut*ut*this.dot3(this.grad3[Nt],x,S,M));let Et=.6-A*A-N*N-z*z;Et<0?o=0:(Et*=Et,o=Et*Et*this.dot3(this.grad3[et],A,N,z));let Bt=.6-U*U-O*O-G*G;Bt<0?r=0:(Bt*=Bt,r=Bt*Bt*this.dot3(this.grad3[mt],U,O,G));let Tt=.6-q*q-B*B-K*K;return Tt<0?a=0:(Tt*=Tt,a=Tt*Tt*this.dot3(this.grad3[yt],q,B,K)),32*(i+o+r+a)}noise4d(t,e,n,i){const o=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,f,d,g;const v=(t+e+n+i)*l,p=Math.floor(t+v),m=Math.floor(e+v),x=Math.floor(n+v),S=Math.floor(i+v),M=(p+m+x+S)*c,I=p-M,T=m-M,C=x-M,E=S-M,b=t-I,y=e-T,A=n-C,N=i-E,z=b>y?32:0,U=b>A?16:0,O=y>A?8:0,G=b>N?4:0,q=y>N?2:0,B=A>N?1:0,K=z+U+O+G+q+B,ht=r[K][0]>=3?1:0,gt=r[K][1]>=3?1:0,At=r[K][2]>=3?1:0,Nt=r[K][3]>=3?1:0,et=r[K][0]>=2?1:0,mt=r[K][1]>=2?1:0,yt=r[K][2]>=2?1:0,ut=r[K][3]>=2?1:0,Et=r[K][0]>=1?1:0,Bt=r[K][1]>=1?1:0,Tt=r[K][2]>=1?1:0,Vt=r[K][3]>=1?1:0,pt=b-ht+c,R=y-gt+c,w=A-At+c,Z=N-Nt+c,V=b-et+2*c,nt=y-mt+2*c,j=A-yt+2*c,vt=N-ut+2*c,ct=b-Et+3*c,P=y-Bt+3*c,_=A-Tt+3*c,H=N-Vt+3*c,it=b-1+4*c,lt=y-1+4*c,at=A-1+4*c,Dt=N-1+4*c,wt=p&255,k=m&255,st=x&255,Y=S&255,J=a[wt+a[k+a[st+a[Y]]]]%32,St=a[wt+ht+a[k+gt+a[st+At+a[Y+Nt]]]]%32,_t=a[wt+et+a[k+mt+a[st+yt+a[Y+ut]]]]%32,Mt=a[wt+Et+a[k+Bt+a[st+Tt+a[Y+Vt]]]]%32,Ot=a[wt+1+a[k+1+a[st+1+a[Y+1]]]]%32;let Ut=.6-b*b-y*y-A*A-N*N;Ut<0?h=0:(Ut*=Ut,h=Ut*Ut*this.dot4(o[J],b,y,A,N));let Xt=.6-pt*pt-R*R-w*w-Z*Z;Xt<0?u=0:(Xt*=Xt,u=Xt*Xt*this.dot4(o[St],pt,R,w,Z));let F=.6-V*V-nt*nt-j*j-vt*vt;F<0?f=0:(F*=F,f=F*F*this.dot4(o[_t],V,nt,j,vt));let xt=.6-ct*ct-P*P-_*_-H*H;xt<0?d=0:(xt*=xt,d=xt*xt*this.dot4(o[Mt],ct,P,_,H));let Q=.6-it*it-lt*lt-at*at-Dt*Dt;return Q<0?g=0:(Q*=Q,g=Q*Q*this.dot4(o[Ot],it,lt,at,Dt)),27*(h+u+f+d+g)}}class wn extends Pi{constructor(t,e,n,i,o,r,a){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=n1(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new tn(this.width,this.height,{type:xn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new le({defines:Object.assign({},To.defines),uniforms:Pn.clone(To.uniforms),vertexShader:To.vertexShader,fragmentShader:To.fragmentShader,blending:Fe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Gf,this.normalMaterial.blending=Fe,this.pdMaterial=new le({defines:Object.assign({},Ao.defines),uniforms:Pn.clone(Ao.uniforms),vertexShader:Ao.vertexShader,fragmentShader:Ao.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new le({defines:Object.assign({},Eo.defines),uniforms:Pn.clone(Eo.uniforms),vertexShader:Eo.vertexShader,fragmentShader:Eo.fragmentShader,blending:Fe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new le({uniforms:Pn.clone(zs.uniforms),vertexShader:zs.vertexShader,fragmentShader:zs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ir,blendDst:Ps,blendEquation:_n,blendSrcAlpha:nr,blendDstAlpha:Ps,blendEquationAlpha:_n}),this.blendMaterial=new le({uniforms:Pn.clone($a.uniforms),vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ih,blendSrc:ir,blendDst:Ps,blendEquation:_n,blendSrcAlpha:nr,blendDstAlpha:Ps,blendEquationAlpha:_n}),this.fsQuad=new sa(null),this.originalClearColor=new dt,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new ml,this.depthTexture.format=Ei,this.depthTexture.type=Ti,this.normalRenderTarget=new tn(this.width,this.height,{minFilter:je,magFilter:je,type:xn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Eu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case wn.OUTPUT.Off:break;case wn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case wn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case wn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case wn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case wn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case wn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,i,o){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i!=null&&(t.setClearColor(i),t.setClearAlpha(o||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}renderOverride(t,e,n,i,o){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,i=e.clearColor||i,o=e.clearAlpha||o,i!=null&&(t.setClearColor(i),t.setClearAlpha(o||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const i=e.get(n);n.visible=i}),e.clear()}generateNoise(t=64){const e=new o1,n=t*t*4,i=new Uint8Array(n);for(let r=0;r<t;r++)for(let a=0;a<t;a++){const l=r,c=a;i[(r*t+a)*4]=(e.noise(l,c)*.5+.5)*255,i[(r*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,i[(r*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,i[(r*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const o=new fl(i,t,t,vn,Dn);return o.wrapS=En,o.wrapT=En,o.needsUpdate=!0,o}}wn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const a1={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new dt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ds extends Pi{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new dt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(o,r,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new tn(o,r,{type:xn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new tn(o,r,{type:xn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=a1;this.highPassUniforms=Pn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new le({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=zs;this.copyUniforms=Pn.clone(h.uniforms),this.blendMaterial=new le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:me,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new dt,this.oldClearAlpha=1,this.basic=new He,this.fsQuad=new sa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new rt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ds.BlurDirectionX=new rt(1,0);ds.BlurDirectionY=new rt(0,1);const r1={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class l1 extends Pi{constructor(){super();const t=r1;this.uniforms=Pn.clone(t.uniforms),this.material=new Of({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new sa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},oe.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Nh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===el?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Uh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ht=.56,Co=1.72,c1=.88,Cs=1.95,qa=1.05,Jc=27.5,h1=58,u1=42,Rs={standard:{label:"STANDARD",desc:"標準戦闘空域"},low_gravity:{label:"LOW-G SKY",desc:"低重力空域 · 跳躍＆滞空力大幅UP"},thermal_updraft:{label:"THERMAL VORTEX",desc:"上昇気流発生 · 滑空＆空中浮上ブースト"},hyper_speed:{label:"SONIC OVERCLOCK",desc:"超高速空域 · 移動+22% ＆ 斬撃波リチャージ高速化"},chrono_storm:{label:"CHRONO STORM",desc:"時間歪曲 · スロー回復2.2× ＆ パリィ爆風拡大"},eclipse_siege:{label:"ECLIPSE SIEGE",desc:"高難度強襲 · スコア＆Overdrive獲得 +60%"}},Qc=[{id:"air_kills",title:"空中撃破を決めろ",target:4,rewardLabel:"+4,000 · OD+55%",scoreBonus:4e3,rewardKind:"overdrive"},{id:"parry",title:"敵弾パリィ成功",target:2,rewardLabel:"+5,000 · SHIELD全回復",scoreBonus:5e3,rewardKind:"shield"},{id:"chain",title:"連続チェイン ×6 到達",target:6,rewardLabel:"+4,500 · 斬撃波全回復",scoreBonus:4500,rewardKind:"wave"},{id:"wave_kills",title:"真空斬撃波(Q)で撃破",target:4,rewardLabel:"+4,000 · OD+55%",scoreBonus:4e3,rewardKind:"overdrive"},{id:"slam_hit",title:"空中[C]メテオスラム炸裂",target:2,rewardLabel:"+4,500 · SHIELD全回復",scoreBonus:4500,rewardKind:"shield"},{id:"glass_smash",title:"ガラス壁をぶち抜け",target:3,rewardLabel:"+3,000 · OD+45%",scoreBonus:3e3,rewardKind:"overdrive"},{id:"high_speed",title:"時速150KM/H以上で飛翔",target:1,rewardLabel:"+3,000 · CHRONO全快",scoreBonus:3e3,rewardKind:"chrono"},{id:"elite_hunt",title:"強敵(AEGIS/PHANTOM/PRISM/TITAN)撃破",target:3,rewardLabel:"+5,500 · OD全快",scoreBonus:5500,rewardKind:"overdrive"}];function th(s,t,e,n=12.8,i=57.6){const o=new Gt(s,t,e),r=o.attributes.uv,a=[[e/n,t/i],[e/n,t/i],[s/12,e/12],[s/12,e/12],[s/n,t/i],[s/n,t/i]];for(let l=0;l<6;l++)for(let c=0;c<4;c++){const h=l*4+c;r.setXY(h,r.getX(h)*a[l][0],r.getY(h)*a[l][1])}return r.needsUpdate=!0,o}function Ka(s,t,e,n=6){const i=new Gt(s,t,e),o=i.attributes.uv,r=[[e/n,t/n],[e/n,t/n],[s/n,e/n],[s/n,e/n],[s/n,t/n],[s/n,t/n]];for(let a=0;a<6;a++)for(let l=0;l<4;l++){const c=a*4+l;o.setXY(c,o.getX(c)*r[a][0],o.getY(c)*r[a][1])}return o.needsUpdate=!0,i}function d1(s,t,e){const n=Math.sin(s*12.9898+t*78.233+e*37.719)*43758.5453;return n-Math.floor(n)}function eh(s,t,e){const n=Math.floor(s),i=Math.floor(t),o=Math.floor(e),r=s-n,a=t-i,l=e-o,c=r*r*(3-2*r),h=a*a*(3-2*a),u=l*l*(3-2*l),f=(g,v,p)=>g+(v-g)*p,d=(g,v,p)=>d1(n+g,i+v,o+p);return f(f(f(d(0,0,0),d(1,0,0),c),f(d(0,1,0),d(1,1,0),c),h),f(f(d(0,0,1),d(1,0,1),c),f(d(0,1,1),d(1,1,1),c),h),u)}function nh(s){return .94*Math.pow(Math.max(0,1-s),1.25)+.04}class f1{constructor(t,e,n){this.canvas=t,this.sound=e,this.callbacks=n,this.renderer=new Lv({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.pixelRatioCap)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Lh,this.renderer.toneMapping=el,this.renderer.toneMappingExposure=1.07,this.scene=new sc,this.camera=new fn(82,16/9,.14,11500),this.camera.rotation.order="YXZ",this.scene.add(this.camera),this.themePalettes={daylight:_o("daylight"),alpine:_o("alpine"),golden:_o("golden"),sunset:_o("sunset")};const i=this.themePalettes.daylight;this.curSkyZenith.copy(i.zenith),this.curSkyMid.copy(i.mid),this.curSkyHorizon.copy(i.horizon),this.curFogColor.copy(i.fogColor),this.curSunDir.copy(i.sunDir),this.curSunColor.copy(i.sunColor),this.curDirColor.set(i.dirColor),this.curHemiSky.set(i.hemiSky),this.curHemiGround.set(i.hemiGround),this.curCloudShadow.copy(i.cloudShadow),this.skyDome=Kc(i),this.skyDome.scale.setScalar(20.5),this.skyDome.userData.noAO=!0,this.skyMat=this.skyDome.material,this.scene.add(this.skyDome),this.scene.fog=new dl(this.curFogColor,600,8800),this.atmo=Uv(this.curSunDir,this.curSunColor,this.curFogColor,this.curSkyHorizon),this.cloudSea=zv(i),this.cloudSea.position.y=-72,this.cloudSea.userData.noAO=!0,this.cloudSeaMat=this.cloudSea.material,this.scene.add(this.cloudSea),this.mistVeil=Fv(this.curSunDir,this.curSunColor,this.curSkyHorizon),this.mistVeil.position.y=-36,this.mistVeil.userData.noAO=!0,this.mistVeilMat=this.mistVeil.material,this.scene.add(this.mistVeil),this.sunbeams=Bv(this.curSunDir,this.curSunColor),this.sunbeams.group.userData.noAO=!0,this.sunbeams.group.traverse(o=>{o.userData.noAO=!0}),this.scene.add(this.sunbeams.group),this.airMotes=Ov(this.curSunDir,this.curSunColor),this.scene.add(this.airMotes.points),this.windStreaks=Gv(),this.scene.add(this.windStreaks.lines),this.hemiLight=new Wf(i.hemiSky,i.hemiGround,.78),this.scene.add(this.hemiLight),this.sunLight=new Fa(i.dirColor,4.05),this.sunLight.position.copy(this.curSunDir).multiplyScalar(150),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.set(4096,4096),this.sunLight.shadow.camera.near=12,this.sunLight.shadow.camera.far=360,this.sunLight.shadow.camera.left=-68,this.sunLight.shadow.camera.right=68,this.sunLight.shadow.camera.top=68,this.sunLight.shadow.camera.bottom=-68,this.sunLight.shadow.bias=-14e-5,this.sunLight.shadow.normalBias=.028,this.sunLight.shadow.radius=2,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.skyFillLight=new Fa("#7cb8f8",.74),this.skyFillLight.position.set(-this.curSunDir.x*100,48,-this.curSunDir.z*100),this.scene.add(this.skyFillLight),this.bounceLight=new Fa("#fff0d8",.52),this.bounceLight.position.set(18,-90,24),this.scene.add(this.bounceLight),this.textures=kv(),this.buildSkyEnvironmentMaps(),this.scene.environment=this.envMaps.daylight,this.scene.environmentIntensity=1.54,this.buildPostProcessing(),this.fxGroup.userData.noAO=!0,this.viewRoot.userData.noAO=!0,this.scene.add(this.skylineGroup),this.scene.add(this.worldGroup),this.scene.add(this.fxGroup),this.bladeCoreMat=new Kt({color:"#38bdf8",emissive:new dt("#0ea5e9"),emissiveIntensity:1.8,roughness:.08,metalness:.35}),this.buildPrismBladeViewmodel(),this.viewRoot.traverse(o=>{o.userData.noAO=!0}),this.camera.add(this.viewRoot),this.buildKatanaSlashArc(),this.slashArcMesh.userData.noAO=!0,this.camera.add(this.slashArcMesh),this.buildDistantSkylineAndClouds(),this.buildOpenWorldGeometry(),this.syncSavedWorldState(),this.resize()}renderer;scene;camera;textures;hemiLight;sunLight;skyFillLight;bounceLight;skyDome;skyMat;cloudSea;cloudSeaMat;mistVeil;mistVeilMat;sunbeams;airMotes;windStreaks;atmo;composer;gtaoPass;bloomPass;gradePass;envMaps={};curEnvTheme="daylight";curSunColor=new dt("#fff6e4");curDirColor=new dt("#fff4e0");curHemiSky=new dt("#d4e8f8");curHemiGround=new dt("#889eb5");curCloudShadow=new dt("#96a8bc");tmpColor=new dt;tmpCamFwd=new D;tmpVelDir=new D(0,0,-1);pixelRatioCap=1.75;perfAccum=0;perfFrames=0;perfSlowStreak=0;curSkyZenith=new dt("#1358d1");curSkyMid=new dt("#57befc");curSkyHorizon=new dt("#fff5e0");curFogColor=new dt("#d2ebff");curSunDir=new D(.46,.55,-.69).normalize();themePalettes;worldGroup=new ve;fxGroup=new ve;skylineGroup=new ve;clouds=[];wallRunTextures=[];archRig;aviationLightMat;viewRoot=new ve;bladeCoreMat;katanaRig;bladeSlashTimer=0;slashDir=1;slashArcMesh;slashArcMat;slashArcTimer=0;bobPhase=0;swayX=0;swayY=0;landDip=0;camShake=0;chromaPulse=0;blinkBeams=[];beamGeo=new Te(.16,.36,1,8,1,!0);shardGeo=new un(.34,0);glassShardGeo=new Gt(.62,.5,.06);ringGeo=new ai(.75,1,28);enemyOrbGeo=new we(.46,10,8);prismOrbGeo=new un(.68,0);rubyShardMat=new Kt({color:"#ff2442",emissive:new dt("#ff1e3c"),emissiveIntensity:1.4,roughness:.12,metalness:.25});glassShardMat=new ze({color:"#d8f3ff",emissive:new dt("#38bdf8"),emissiveIntensity:.35,roughness:.06,metalness:.1,transparent:!0,opacity:.82});goldShardMat=new Kt({color:"#fde047",emissive:new dt("#f59e0b"),emissiveIntensity:1.2,roughness:.18,metalness:.85});cyanShardMat=new Kt({color:"#7dd3fc",emissive:new dt("#0ea5e9"),emissiveIntensity:1.4,roughness:.1,metalness:.4});obsidianShardMat=new Kt({color:"#1e293b",roughness:.3,metalness:.85});enemyOrbMat=new He({color:"#ff2442"});deflectedOrbMat=new He({color:"#fde047"});prismOrbMat=new Kt({color:"#e0f2fe",emissive:new dt("#38bdf8"),emissiveIntensity:1.4,roughness:.08,metalness:.65});phase="TITLE";save=kl();boxes=[];glassWalls=[];crystals=[];beacons=[];orbs=[];enemyOrbs=[];shards=[];rings=[];nextId=1;pos=new D(...$t.spawn);lastSafePos=new D(...$t.spawn);vel=new D(0,0,0);yaw=$t.spawnYaw;pitch=-.02;roll=0;eyeOffset=Co;grounded=!1;coyoteTimer=0;jumpBufferTimer=0;airJumpsLeft=1;airSlashLungeReady=!0;gliding=!1;wallRunSide=0;wallRunNormal=new D;wallRunBlockTimer=0;sliding=!1;slideBoostCd=0;slashCd=0;beaconBounceCd=0;mantleCd=0;mantle={active:!1,t:0,dur:.16,startPos:new D,peakPos:new D,endPos:new D,exitVx:0,exitVz:0};hp=3;get maxHp(){return this.getEvolutionTier()>=2?4:3}invulnTimer=0;hurtTimer=0;parryCount=0;killsTotal=0;waveCharges=2;waveRechargeTimer=0;prismWaves=[];prismWaveGeo=new ai(.9,2.35,24,1,-.95,1.9);stylePoints=0;stage1Cleared=!1;lastEvolutionTier=0;meteorSlamming=!1;meteorSlamPeakY=0;meteorSlamCd=0;activeContract=null;lastContractId="";stageStartTimeSec=0;combatAssets;guidePath;drones=[];fortresses=[];boss;checkpointPos=new D(...$t.spawn);checkpointYaw=$t.spawnYaw;score=0;overdriveCharge=0;overdriveTimer=0;pinnedBeaconId=null;crownSeals=[];trialStarts=[];activeTrial=null;trialCheckpointMesh;trialCheckpointRing;trialCooldown=0;curRegionId="observatory";bannerText="";bannerSub="";bannerTimer=0;chronoEnergy=1;chronoHeld=!1;timeScale=1;hitstopTimer=0;fallDanger=0;fallImpactTimer=0;lastDeathReason="combat";blastDepth=0;contextLost=!1;postFxFailed=!1;chain=0;chainTimer=0;lockedTarget=null;lastLockId=-1;warp={active:!1,t:0,dur:.095,startPos:new D,endPos:new D,targetType:"crystal",targetId:0,exitDir:new D(0,0,-1)};keys=new Set;pointerLocked=!1;draggingLook=!1;lastDragX=0;lastDragY=0;elapsed=0;hudAccum=0;saveAccum=0;fovCur=82;tmpVec=new D;tmpForward=new D;buildSkyEnvironmentMaps(){const t=new Xr(this.renderer);for(const e of Object.keys(this.themePalettes)){const n=this.themePalettes[e],i=new sc,o=Kc(n);i.add(o);const r=new He({color:n.horizon.clone().lerp(n.sunColor,.48).multiplyScalar(1.18),side:xe}),a=new X(new Wo(480,32),r);a.rotation.x=-Math.PI*.5,a.position.y=-48,i.add(a);const l=new Gt(1,1,1),c=new He({color:n.sunColor.clone().multiplyScalar(1.55)}),h=new He({color:n.mid.clone().lerp(n.horizon,.45).multiplyScalar(.95)}),u=new He({color:n.horizon.clone().multiplyScalar(1.22)});for(let d=0;d<36;d++){const g=d/36*Math.PI*2,v=220+d%3*35,p=18+d%4*9,m=75+d*29%130,S=Math.cos(g)*n.sunDir.x+Math.sin(g)*n.sunDir.z>.25?c:d%2===0?u:h,M=new X(l,S);M.scale.set(p,m,p),M.position.set(Math.cos(g)*v,-30+m*.5,Math.sin(g)*v),i.add(M)}const f=t.fromScene(i,.018);this.envMaps[e]=f.texture,o.geometry.dispose(),o.material.dispose(),a.geometry.dispose(),r.dispose(),l.dispose(),c.dispose(),h.dispose(),u.dispose()}t.dispose()}buildPostProcessing(){const t=Math.max(320,window.innerWidth),e=Math.max(200,window.innerHeight),n=new tn(t,e,{type:xn,samples:4});this.canvas.addEventListener("webglcontextlost",o=>{o.preventDefault(),this.contextLost=!0}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.postFxFailed=!1,this.resize()}),this.composer=new t1(this.renderer,n),this.composer.addPass(new e1(this.scene,this.camera)),this.gtaoPass=new wn(this.scene,this.camera,Math.round(t*.65),Math.round(e*.65)),this.gtaoPass.output=wn.OUTPUT.Default,this.gtaoPass.blendIntensity=.76,this.gtaoPass.updateGtaoMaterial({radius:1.38,distanceExponent:1.5,thickness:1.55,scale:1.18,samples:14,distanceFallOff:.94}),this.gtaoPass.updatePdMaterial({lumaPhi:8,depthPhi:1.8,normalPhi:2.8,radius:6,radiusExponent:2,rings:2,samples:12});const i=this.gtaoPass;i.overrideVisibility=()=>{const o=i._visibilityCache;this.scene.traverse(r=>{if(o.set(r,r.visible),!r.visible)return;if(r.isPoints||r.isLine||r.isSprite||r.userData?.noAO){r.visible=!1;return}const a=r;a.isMesh&&a.material&&!Array.isArray(a.material)&&a.material.transparent&&(r.visible=!1)})},this.composer.addPass(this.gtaoPass),this.bloomPass=new ds(new rt(t,e),.29,.62,.98),this.composer.addPass(this.bloomPass),this.composer.addPass(new l1),this.gradePass=new Tu({uniforms:{tDiffuse:{value:null},uTexel:{value:new rt(1/t,1/e)},uVignette:{value:.68},uTime:{value:0},uSunUv:{value:new rt(.7,.8)},uSunVis:{value:0},uSunTint:{value:new dt("#fff4dc")},uChromaPulse:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform vec2 uTexel;
        uniform float uVignette;
        uniform float uTime;
        uniform vec2 uSunUv;
        uniform float uSunVis;
        uniform vec3 uSunTint;
        uniform float uChromaPulse;
        varying vec2 vUv;
        float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          vec2 q = vUv - 0.5;
          // 1. Subtle Contrast-Adaptive Sharpening (CAS) for razor-crisp photographic architectural & steel micro-detail!
          vec3 cM = texture2D(tDiffuse, vUv).rgb;
          vec3 cN = texture2D(tDiffuse, vUv + vec2(0.0, uTexel.y)).rgb;
          vec3 cS = texture2D(tDiffuse, vUv - vec2(0.0, uTexel.y)).rgb;
          vec3 cE = texture2D(tDiffuse, vUv + vec2(uTexel.x, 0.0)).rgb;
          vec3 cW = texture2D(tDiffuse, vUv - vec2(uTexel.x, 0.0)).rgb;
          vec3 mn = min(cM, min(min(cN, cS), min(cE, cW)));
          vec3 mx = max(cM, max(max(cN, cS), max(cE, cW)));
          vec3 amp = clamp(min(mn, 1.0 - mx) / max(mx, vec3(0.001)), 0.0, 1.0);
          vec3 wSharp = sqrt(amp) * -0.145;
          vec3 c = clamp((cM + (cN + cS + cE + cW) * wSharp) / (1.0 + 4.0 * wSharp), 0.0, 1.5);

          // 2. Subtle optical corner CA + kinetic impact radial RGB split
          float ca = dot(q, q) * (0.0024 + uChromaPulse * 0.036);
          if (ca > 0.00015) {
            c.r = mix(c.r, texture2D(tDiffuse, vUv - q * ca).r, 0.85);
            c.b = mix(c.b, texture2D(tDiffuse, vUv + q * ca).b, 0.85);
          }
          c += uChromaPulse * 0.045 * smoothstep(0.18, 0.65, length(q));

          // 3. Photographic solar veiling glare + delicate optical multi-element lens ghosts when looking toward the sun!
          if (uSunVis > 0.001) {
            vec2 dSun = vUv - uSunUv;
            vec2 dAspect = vec2(dSun.x * 1.6, dSun.y);
            float r = length(dAspect);
            float veil = exp(-r * 2.15) * 0.13 + exp(-r * 6.8) * 0.11;
            float streak = exp(-abs(dSun.y) * 34.0) * exp(-abs(dSun.x) * 2.5) * 0.075;
            // Subtle opposite-axis camera lens ghosts (chromatic cyan/gold optical bokeh discs)
            vec2 ghostAxis = vec2(0.5) - uSunUv;
            vec2 g1 = vUv - (vec2(0.5) + ghostAxis * 0.45);
            vec2 g2 = vUv - (vec2(0.5) + ghostAxis * 1.15);
            float disc1 = smoothstep(0.085, 0.025, length(vec2(g1.x * 1.6, g1.y))) * 0.045;
            float disc2 = smoothstep(0.14, 0.04, length(vec2(g2.x * 1.6, g2.y))) * 0.032;
            c += uSunTint * (veil + streak) * uSunVis;
            c += vec3(0.75, 0.92, 1.0) * disc1 * uSunVis + vec3(1.0, 0.86, 0.62) * disc2 * uSunVis;
          }

          // 3b. Subtle horizontal Anamorphic Cinema Highlight Streak on high-luminance plasma/sun reflections!
          vec3 anam = vec3(0.0);
          for (int k = 1; k <= 3; k++) {
            float off = float(k) * 7.5 * uTexel.x;
            vec3 sL = texture2D(tDiffuse, vUv - vec2(off, 0.0)).rgb;
            vec3 sR = texture2D(tDiffuse, vUv + vec2(off, 0.0)).rgb;
            float wK = (4.0 - float(k)) * 0.022;
            anam += max(sL - vec3(0.90), vec3(0.0)) * wK;
            anam += max(sR - vec3(0.90), vec3(0.0)) * wK;
          }
          c += anam * vec3(0.86, 0.96, 1.12);

          // 4. UE5 Architectural Photographic Grade: crisp vibrance, rich cool cobalt shadows & radiant sunlit highlights
          float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
          // Subtle color vibrance (lifts muted midtones slightly without clipping saturated reds/golds)
          float maxC = max(c.r, max(c.g, c.b));
          float minC = min(c.r, min(c.g, c.b));
          float sat = maxC - minC;
          c = mix(vec3(luma), c, 1.0 + (1.0 - sat) * 0.16);
          vec3 shadowCool = vec3(0.935, 0.982, 1.055);
          vec3 highWarm = vec3(1.032, 1.010, 0.975);
          c *= mix(shadowCool, highWarm, smoothstep(0.14, 0.86, luma));

          // Natural optical vignette
          float v = 1.0 - dot(q, q) * uVignette * 0.44;
          c *= v;
          // Refined filmic S-curve for deep tactile architectural contrast
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.17);
          // Micro film grain (eliminates any 8-bit sky gradient banding)
          c += (h(vUv * 1024.0 + uTime) - 0.5) * 0.0075;
          gl_FragColor = vec4(c, 1.0);
        }
      `}),this.composer.addPass(this.gradePass)}renderFrame(){if(this.contextLost)return;this.camera.updateMatrixWorld();const t=this.camera.position;this.atmo.uAtmoCamPos.value.copy(t),this.mistVeil.position.set(t.x,-36,t.z),this.mistVeilMat.uniforms.uCamPos.value.copy(t),this.mistVeilMat.uniforms.uTime.value=this.elapsed,this.airMotes.material.uniforms.uCamPos.value.copy(t),this.airMotes.material.uniforms.uTime.value=this.elapsed,this.airMotes.material.uniforms.uSunDir.value.copy(this.curSunDir),this.airMotes.material.uniforms.uSunColor.value.copy(this.curSunColor),this.airMotes.material.uniforms.uPixelRatio.value=this.renderer.getPixelRatio(),this.sunbeams.syncSunDir(this.curSunDir,this.curSunColor,this.elapsed);const e=this.phase==="PLAYING"?this.warp.active?44:Math.hypot(this.vel.x,this.vel.y*.4,this.vel.z):0,n=this.phase==="PLAYING"?Math.max(this.gliding?.45:0,Math.min(1,(e-16.5)/18)):0;this.windStreaks.material.uniforms.uCamPos.value.copy(t),this.windStreaks.material.uniforms.uSpeedAlpha.value=n,e>2&&(this.tmpVelDir.set(-this.vel.x,-this.vel.y*.35,-this.vel.z).normalize(),this.windStreaks.material.uniforms.uVelDir.value.copy(this.tmpVelDir)),this.tmpCamFwd.set(0,0,-1).applyQuaternion(this.camera.quaternion);const i=this.tmpCamFwd.dot(this.curSunDir),o=Math.max(0,Math.min(1,(i-.14)/.86));if(this.tmpVec.copy(t).addScaledVector(this.curSunDir,500).project(this.camera),this.gradePass.uniforms.uSunUv.value.set(this.tmpVec.x*.5+.5,this.tmpVec.y*.5+.5),this.gradePass.uniforms.uSunVis.value=o,this.gradePass.uniforms.uSunTint.value.copy(this.curSunColor),this.gradePass.uniforms.uChromaPulse.value=this.chromaPulse,this.gradePass.uniforms.uTime.value=this.elapsed*60%1e3,this.postFxFailed)this.renderer.render(this.scene,this.camera);else try{this.composer.render()}catch(r){console.error("[GLASSBLINK] Post-FX render fallback:",r),this.postFxFailed=!0,this.renderer.render(this.scene,this.camera)}}captureLiveSnapshot(){if(this.contextLost)return null;try{this.postFxFailed?this.renderer.render(this.scene,this.camera):this.composer.render();const t=this.renderer.domElement;if(!t.width||!t.height)return null;const e=document.createElement("canvas");e.width=960,e.height=540;const n=e.getContext("2d");return n?(n.drawImage(t,0,0,e.width,e.height),e):null}catch{return null}}getShareSnapshot(){const t=dn.find(a=>a.id===this.curRegionId)??dn[0],e=this.warp.active?44:Math.hypot(this.vel.x,this.vel.z),n=this.getNextUnliberatedFortress(),i=n?n.def.stageNum:20,o=n?n.def.actNum:4,r=this.getStyleRank();return{phase:this.phase,regionId:t.id,regionName:t.name,regionAccent:t.accent,altitudeM:Math.max(0,Math.round(this.pos.y)),speedKmh:Math.round(e*3.6),score:Math.max(this.score,this.phase==="TITLE"?this.save.bestScore:this.score),chain:this.chain,parryCount:this.parryCount,killsTotal:this.killsTotal,styleRank:r.rank,actCurrent:o,stageCurrent:i,fortressesCleared:this.getFortressesClearedCount(),fortressesTotal:this.fortresses.length,evolutionTier:this.getEvolutionTier(),playerX:this.pos.x,playerZ:this.pos.z,deathReason:this.lastDeathReason,save:this.save}}trackPerformance(t){if(this.perfAccum+=t,this.perfFrames++,this.perfAccum<1)return;const e=this.perfAccum/this.perfFrames;this.perfAccum=0,this.perfFrames=0,e>1/42?this.perfSlowStreak++:this.perfSlowStreak=0,this.perfSlowStreak>=3&&(this.perfSlowStreak=0,this.pixelRatioCap>1.25?(this.pixelRatioCap=1.25,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.pixelRatioCap)),this.resize()):this.pixelRatioCap>1?(this.pixelRatioCap=1,this.renderer.setPixelRatio(1),this.resize()):this.gtaoPass&&this.gtaoPass.enabled&&(this.gtaoPass.enabled=!1))}buildPrismBladeViewmodel(){this.katanaRig=Yv(this.viewRoot,this.textures,this.bladeCoreMat)}buildKatanaSlashArc(){const t=new ai(.42,.84,32,1,-Math.PI*.44,Math.PI*.88);this.slashArcMat=new le({transparent:!0,depthTest:!1,depthWrite:!1,blending:me,side:xe,uniforms:{uProgress:{value:1},uColor:{value:new dt("#38bdf8")}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uProgress;
        uniform vec3 uColor;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float ang = atan(p.y, p.x); // -PI..PI
          float arcU = clamp((ang + 1.38) / 2.76, 0.0, 1.0);
          float head = clamp(uProgress * 1.35, 0.0, 1.25);
          float tail = max(0.0, head - 0.62);
          float sweep = smoothstep(tail, head - 0.08, arcU) * (1.0 - smoothstep(head - 0.04, head + 0.04, arcU));
          float radial = smoothstep(0.50, 0.84, r) * (1.0 - smoothstep(0.92, 1.0, r));
          float core = smoothstep(0.76, 0.90, r);
          float fade = 1.0 - smoothstep(0.62, 1.0, uProgress);
          float a = sweep * radial * fade;
          if (a < 0.01) discard;
          vec3 col = mix(uColor * 1.4, vec3(1.0, 1.0, 1.0) * 1.8, core);
          gl_FragColor = vec4(col, a * 0.92);
        }
      `}),this.slashArcMesh=new X(t,this.slashArcMat),this.slashArcMesh.position.set(.02,-.05,-.78),this.slashArcMesh.visible=!1,this.slashArcMesh.renderOrder=20}triggerSlashArc(t){this.slashDir=this.slashDir===1?-1:1,this.bladeSlashTimer=.25,this.slashArcTimer=.2,this.slashArcMat.uniforms.uColor.value.set(t),this.slashArcMat.uniforms.uProgress.value=0,this.slashArcMesh.visible=!0,this.slashArcMesh.rotation.set(.35,this.slashDir*.22,this.slashDir===1?-.46:2.68)}spawnBlinkBeam(t,e,n){for(;this.blinkBeams.length>=8;){const l=this.blinkBeams.shift();l&&(this.fxGroup.remove(l.mesh),l.mesh.material.dispose())}const i=t.distanceTo(e);if(i<1.5)return;const o=new He({color:n,transparent:!0,opacity:.78,blending:me,depthWrite:!1,side:xe}),r=new X(this.beamGeo,o);r.position.lerpVectors(t,e,.5),r.scale.set(1,i,1);const a=e.clone().sub(t).normalize();r.quaternion.setFromUnitVectors(new D(0,1,0),a),this.fxGroup.add(r),this.blinkBeams.push({mesh:r,life:.38,maxLife:.38})}buildDistantSkylineAndClouds(){const t=(d,g)=>{const v=new Kt({map:this.textures.skylineMap,roughnessMap:this.textures.skylineORM,metalnessMap:this.textures.skylineORM,normalMap:this.textures.skylineNormal,normalScale:new rt(.75,.75),color:d,roughness:1,metalness:1,envMapIntensity:g});return jc(v,this.atmo),v},e=t("#ffffff",1.75),n=t("#c4def5",2),i=t("#e8d8c0",1.65),o=new Kt({map:this.textures.concreteMap,normalMap:this.textures.concreteNormal,roughnessMap:this.textures.concreteRough,color:"#bdbab4",roughness:1,metalness:0});Ya(o,this.atmo);const r=new Kt({color:"#d6dbe0",roughness:.22,metalness:1});Le(r,this.atmo);const a=new Kt({color:"#3a0d14",emissive:new dt("#ff2442"),emissiveIntensity:1.6,roughness:.4});Le(a,this.atmo);const l=new Gt(1.04,2.2,1.04),c=new Te(.25,.8,34,8);this.boxes=[...$t.boxes];const h=[],u=144;for(let d=0;d<u;d++){const g=d<36?0:d<96?1:2,v=g===0?d:g===1?d-36:d-96,m=v/(g===0?36:g===1?60:48)*Math.PI*2+(g===0?.14:g===1?.06:.19),x=g===0?1820+v%3*150:g===1?2550+v%5*225:3850+v%4*330,S=g===0?48+v%4*12:g===1?68+v%5*16:92+v%4*22,M=g===0?48+v*3%4*12:g===1?68+v*3%5*16:92+v*3%4*22,I=g===0?320+v*43%260:g===1?480+v*59%460:760+v*71%660,T=Math.cos(m)*x,C=Math.sin(m)*x,E=(g===2?-280:g===1?-200:-155)+I*.5;h.push({x:T,y:E,z:C,w:S,h:I,d:M,index:d});const b=d%3===0?n:d%3===1?e:i,y=new X(th(S,I,M),[b,b,o,o,b,b]);y.position.set(T,E,C),this.skylineGroup.add(y),g===0&&this.boxes.push({x:T,y:E,z:C,w:S,h:I,d:M,kind:"solid"});const A=new X(l,d%4===0?a:r);if(A.scale.set(S,1,M),A.position.set(T,E+I*.5+1.1,C),this.skylineGroup.add(A),g===0&&this.boxes.push({x:T,y:E+I*.5+1.1,z:C,w:S,h:2.2,d:M,kind:"solid"}),d%3===1){const N=new X(c,r),z=g===2?2.4:g===1?1.8:1.45;N.scale.set(z,z*1.35,z),N.position.set(T,E+I*.5+25*z*.72,C),this.skylineGroup.add(N)}}this.aviationLightMat=Vv(this.skylineGroup,h,[n,e,i],o,this.atmo);const f=new pn({map:this.textures.cloudMap,color:"#ffffff",transparent:!0,opacity:.92,depthWrite:!1});for(let d=0;d<112;d++){const g=new an(f),v=160+d%5*76;g.scale.set(v*1.85,v*.98,1);const p=d/112*Math.PI*2+d%7*.3,m=240+d*317%3550;g.position.set(Math.cos(p)*m,-58+d%4*10,Math.sin(p)*m),this.skylineGroup.add(g),this.clouds.push(g)}for(let d=0;d<48;d++){const g=new an(f),v=280+d%4*105;g.scale.set(v*1.75,v*1.05,1);const p=d/48*Math.PI*2+.18,m=1550+d%4*580;g.position.set(Math.cos(p)*m,38+d%4*44,Math.sin(p)*m),this.skylineGroup.add(g),this.clouds.push(g)}}buildOpenWorldGeometry(){const t=new ze({map:this.textures.goldMap,roughnessMap:this.textures.goldRough,normalMap:this.textures.goldNormal,normalScale:new rt(.85,.85),color:"#ffe5a3",emissive:new dt("#c88a1e"),emissiveIntensity:.12,roughness:1,metalness:.78,clearcoat:.55,clearcoatRoughness:.14,envMapIntensity:1.95});Le(t,this.atmo);const e=new Kt({map:this.textures.accentMap,normalMap:this.textures.accentNormal,normalScale:new rt(.6,.6),roughness:.38,metalness:.08,envMapIntensity:1.25});Ya(e,this.atmo);const n=new Kt({map:this.textures.concreteMap,normalMap:this.textures.concreteNormal,normalScale:new rt(.82,.82),roughnessMap:this.textures.concreteRough,color:"#f4f1ec",roughness:1,metalness:0,envMapIntensity:1.25});Ya(n,this.atmo);const i=(R,w)=>{const Z=new Kt({map:this.textures.skylineMap,roughnessMap:this.textures.skylineORM,metalnessMap:this.textures.skylineORM,normalMap:this.textures.skylineNormal,normalScale:new rt(.78,.78),color:R,roughness:1,metalness:1,envMapIntensity:w});return jc(Z,this.atmo),Z},o=i("#ffffff",1.95),r=i("#8c96a8",1.85),a=n,l=new Kt({color:"#3b4048",roughness:.35,metalness:1});Le(l,this.atmo);const c=new Kt({color:"#2a2e35",metalness:1,roughness:.3});Le(c,this.atmo);for(const R of $t.boxes){let w;const Z=(R.kind==="solid"||R.kind==="accent")&&R.h>=14&&Math.min(R.w,R.d)>=10;if(R.kind==="wallrun"){const V=this.textures.wallRunMap.clone();V.needsUpdate=!0,V.repeat.set(Math.max(1,Math.round(Math.max(R.w,R.d)/10)),1),this.wallRunTextures.push(V);const nt=new Kt({map:V,emissive:new dt("#0ea5e9"),emissiveMap:V,emissiveIntensity:.35,roughness:.3,metalness:.55});Le(nt,this.atmo),w=new X(new Gt(R.w,R.h,R.d),nt)}else if(R.kind==="gold")w=new X(Ka(R.w,R.h,R.d,4),t);else if(Z){const V=R.kind==="accent"?r:o;w=new X(th(R.w,R.h,R.d),[V,V,a,a,V,V])}else R.kind==="accent"?w=new X(Ka(R.w,R.h,R.d,5),e):w=new X(Ka(R.w,R.h,R.d,6),n);if(w.position.set(R.x,R.y,R.z),w.castShadow=!0,w.receiveShadow=!0,this.worldGroup.add(w),R.kind==="solid"&&R.h<=4){const V=new X(new Gt(R.w+.12,.22,R.d+.12),l);V.position.set(R.x,R.y-R.h*.5+.11,R.z),V.receiveShadow=!0,this.worldGroup.add(V)}}this.buildIslandRocks(),this.archRig=Wv(this.worldGroup,$t.boxes,$t.islands,this.textures,this.atmo,this.aviationLightMat??new Kt({color:"#ff2040",emissive:new dt("#ff1a3a"),emissiveIntensity:3}));const h=new ze({map:this.textures.glassMap,color:"#e0f4ff",roughness:.022,metalness:.04,ior:1.58,specularIntensity:1,envMapIntensity:2.35,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.56,side:xe,depthWrite:!1});h.customProgramCacheKey=()=>"dichroic-prism-glass-v1",h.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGlassWorldPos;
varying vec3 vGlassNormalW;`).replace("#include <project_vertex>",`vGlassWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vGlassNormalW = normalize(mat3(modelMatrix) * objectNormal);
          #include <project_vertex>`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGlassWorldPos;
varying vec3 vGlassNormalW;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          {
            vec3 vDir = normalize(cameraPosition - vGlassWorldPos);
            float ndotv = abs(dot(normalize(vGlassNormalW), vDir));
            float fresnel = pow(1.0 - ndotv, 2.8);
            // Subtle architectural dichroic cyan-gold iridescent prism sheen at glancing angles!
            vec3 irid = mix(vec3(0.28, 0.84, 1.0), vec3(1.0, 0.78, 0.42), sin(ndotv * 4.5 + vGlassWorldPos.y * 0.25) * 0.5 + 0.5);
            totalEmissiveRadiance += irid * fresnel * 0.72;
          }`)};for(const R of $t.glassWalls){const w=new ve;w.add(new X(new Gt(R.w,R.h,R.d),h));const Z=new X(new Gt(R.w+.34,.28,R.d+.28),c);Z.position.y=R.h*.5,w.add(Z);const V=new X(new Gt(R.w+.34,.22,R.d+.28),c);V.position.y=-R.h*.5,w.add(V);const nt=R.w>=R.d;for(const j of[-1,1]){const vt=new X(new Gt(nt?.24:R.w+.24,R.h+.2,nt?R.d+.24:.24),c);nt?vt.position.x=j*(R.w*.5):vt.position.z=j*(R.d*.5),w.add(vt)}w.position.set(R.x,R.y,R.z),this.worldGroup.add(w),this.glassWalls.push({id:this.nextId++,...R,broken:!1,respawnTimer:0,mesh:w})}const u=new un(1.08,0),f=new un(1.32,0),d=new ze({color:"#ff1f40",emissive:new dt("#ff1032"),emissiveIntensity:1.55,roughness:.05,metalness:.15,ior:1.75,clearcoat:1,flatShading:!0}),g=new ze({color:"#ff90a4",roughness:.04,metalness:.05,ior:1.72,clearcoat:1,envMapIntensity:2,transparent:!0,opacity:.34,flatShading:!0,depthWrite:!1}),v=new pn({map:this.textures.glowHaloMap,color:"#ff3b5c",transparent:!0,opacity:.54,blending:me,depthWrite:!1}),p=new Kt({color:"#1e2633",roughness:.22,metalness:.96,envMapIntensity:1.65}),m=new ee(1.72,.075,10,32),x=new Gt(.24,.24,.32),S=new Kt({color:"#ffe4e8",emissive:new dt("#ff3b5c"),emissiveIntensity:1.15,metalness:.88,roughness:.14}),M=new ee(2.12,.055,8,32),I=new Kt({map:this.textures.goldMap,roughnessMap:this.textures.goldRough,color:"#fde047",emissive:new dt("#f59e0b"),emissiveIntensity:.55,metalness:1,roughness:.42,envMapIntensity:1.7}),T=new Jo(1.38,0),C=new Kt({color:"#141b26",normalMap:this.textures.accentNormal,roughness:.2,metalness:.94,envMapIntensity:1.6,flatShading:!0}),E=new ee(.68,.11,8,16),b=new un(.62,0),y=new Kt({color:"#ff2442",emissive:new dt("#ff1838"),emissiveIntensity:2.6,roughness:.08}),A=new Gt(.18,1.55,.42),N=new ee(2.15,.1,8,6),z=new ee(3.25,.24,12,40),U=new ee(3.55,.09,8,40),O=new Gt(.16,.72,.42),G=new ee(2.48,.095,10,32),q=new Wo(2.42,32),B=new He({color:"#fef08a",transparent:!0,opacity:.18,side:xe,depthWrite:!1}),K=new Kt({color:"#ffffff",emissive:new dt("#e0f2fe"),emissiveIntensity:1.6,roughness:.15});for(const R of $t.crystals){const w=new ve;let Z,V;if(R.kind==="ruby"){const nt=new X(u,d);nt.scale.set(.82,1.55,.82),w.add(nt);const j=new X(f,g);j.scale.set(.9,1.65,.9),j.rotation.y=Math.PI*.25,w.add(j);const vt=new an(v);vt.scale.set(5.6,5.6,1),w.add(vt),Z=new X(m,p);for(let ct=0;ct<4;ct++){const P=ct/4*Math.PI*2,_=new X(x,S);_.position.set(Math.cos(P)*1.72,Math.sin(P)*1.72,0),_.rotation.z=P,Z.add(_)}w.add(Z),V=new X(M,I),V.rotation.x=Math.PI*.5,w.add(V)}else if(R.kind==="sentinel"){w.add(new X(T,C));const nt=new X(E,p);nt.position.z=1,w.add(nt);const j=new X(b,y);j.position.z=1.05,w.add(j);for(let ct=0;ct<4;ct++){const P=ct/4*Math.PI*2+Math.PI*.25,_=new X(A,p);_.position.set(Math.cos(P)*1.55,Math.sin(P)*1.55,-.15),_.rotation.z=P,w.add(_)}const vt=new an(v);vt.scale.set(6.2,6.2,1),w.add(vt),Z=new X(N,S),w.add(Z),V=new X(M,I),V.rotation.x=Math.PI*.45,w.add(V)}else{Z=new X(z,I);const nt=new X(U,p);Z.add(nt);for(let j=0;j<8;j++){const vt=j/8*Math.PI*2,ct=new X(O,p);ct.position.set(Math.cos(vt)*3.25,Math.sin(vt)*3.25,0),ct.rotation.z=vt+Math.PI*.5,Z.add(ct)}w.add(Z),V=new X(G,K),w.add(V),w.add(new X(q,B))}w.position.set(R.x,R.y,R.z),this.worldGroup.add(w),this.crystals.push({id:this.nextId++,x:R.x,y:R.y,z:R.z,baseY:R.y,kind:R.kind,boostY:R.boostY??24,boostFwd:R.boostFwd??28,broken:!1,respawnTimer:0,mesh:w,ringA:Z,ringB:V,fireCd:1.8+Math.random()*1.4,phase:Math.random()*Math.PI*2})}const ht=new un(1.9,0),gt=new ee(3.15,.16,12,40),At=new ee(4.05,.12,10,40),Nt=new Gt(.42,.42,.65),et=new Te(2.6,3.3,.65,8),mt=new Te(.45,1.5,220,14,1,!0);for(const R of $t.beacons){const w=new ve,Z=!!R.isCrown,V=new ze({color:Z?"#fde047":"#ff2442",emissive:new dt(Z?"#f59e0b":"#ff1838"),emissiveIntensity:1.85,roughness:.08,metalness:.35,clearcoat:1,flatShading:!0}),nt=new X(ht,V);nt.scale.set(Z?1.5:1,Z?2.1:1.5,Z?1.5:1),w.add(nt);const j=new X(et,p);j.position.y=Z?-5.8:-3.8,Z&&j.scale.setScalar(1.5),w.add(j);const vt=new X(gt,I);for(let H=0;H<4;H++){const it=H/4*Math.PI*2,lt=new X(Nt,p);lt.position.set(Math.cos(it)*3.15,Math.sin(it)*3.15,0),lt.rotation.z=it,vt.add(lt)}Z&&vt.scale.setScalar(1.65),w.add(vt);const ct=new X(At,K);Z&&ct.scale.setScalar(1.65),ct.rotation.x=Math.PI*.5,w.add(ct);const P=new He({color:Z?"#fde047":"#ff3b5c",transparent:!0,opacity:Z?.24:.18,side:xe,depthWrite:!1,blending:me}),_=new X(mt,P);_.position.y=110,w.add(_),w.position.set(R.x,R.y,R.z),this.worldGroup.add(w),this.beacons.push({id:R.id,name:R.name,region:R.region,x:R.x,y:R.y,z:R.z,isCrown:Z,awakened:!1,group:w,coreMat:V,beamMat:P,ringA:vt,ringB:ct})}for(const R of $t.orbs){const w=new X(this.prismOrbGeo,this.prismOrbMat);w.position.set(R.x,R.y,R.z),this.worldGroup.add(w),this.orbs.push({id:R.id,x:R.x,y:R.y,z:R.z,baseY:R.y,collected:!1,mesh:w,phase:Math.random()*Math.PI*2})}const yt=new ee(3.6,.16,10,36),ut=new ee(3,.07,8,32),Et=new Kt({color:"#38bdf8",emissive:new dt("#0ea5e9"),emissiveIntensity:1.9,roughness:.15,metalness:.8});for(const R of Jr){const w=new ve,Z=new X(yt,Et),V=new X(ut,I);w.add(Z,V);const[nt,j,vt]=R.gates[0],[ct,,P]=R.gates[1];w.position.set(nt,j,vt),w.lookAt(ct,j,P),this.worldGroup.add(w),this.trialStarts.push({trial:R,mesh:w,ring:V})}this.trialCheckpointMesh=new ve;const Bt=new X(new ee(4.1,.22,12,40),new Kt({color:"#fde047",emissive:new dt("#f59e0b"),emissiveIntensity:2.2,roughness:.12,metalness:.85}));this.trialCheckpointRing=new X(new ee(3.25,.11,10,32),Et),this.trialCheckpointMesh.add(Bt,this.trialCheckpointRing),this.trialCheckpointMesh.visible=!1,this.worldGroup.add(this.trialCheckpointMesh);const Tt=new un(1.55,0),Vt=new ze({color:"#fde047",emissive:new dt("#f59e0b"),emissiveIntensity:2.1,roughness:.08,metalness:.3,clearcoat:1,flatShading:!0}),pt=new ee(2.35,.11,10,32);for(let R=0;R<3;R++){const w=new ve,Z=new X(Tt,Vt);Z.scale.set(.85,1.5,.85);const V=new X(pt,K);V.rotation.x=Math.PI*.35;const nt=new an(new pn({map:this.textures.glowHaloMap,color:"#fde047",transparent:!0,opacity:.65,blending:me,depthWrite:!1}));nt.scale.set(7.5,7.5,1),w.add(Z,V,nt);const j=R/3*Math.PI*2,vt=24.5,ct=230+R%2*4.5,P=Math.cos(j)*vt,_=Math.sin(j)*vt;w.position.set(P,ct,_),w.visible=!1,this.worldGroup.add(w),this.crownSeals.push({id:this.nextId++,angle:j,baseY:ct,radius:vt,x:P,y:ct,z:_,broken:!1,mesh:w})}this.combatAssets=Xv(this.textures);for(const R of Xu){const w=Xa(this.nextId++,null,R,this.combatAssets,this.textures.glowHaloMap,this.worldGroup,1);this.drones.push(w)}for(const R of qo){const w=$v(R,this.worldGroup);this.fortresses.push(w)}this.guidePath=qv(this.fxGroup),this.boss=Kv(()=>this.nextId++,this.combatAssets,this.textures.glowHaloMap,this.worldGroup)}buildIslandRocks(){const t=this.textures.rockMap,e=this.textures.rockNormal;t.repeat.set(4,2),e.repeat.set(4,2);const n=new Kt({map:t,normalMap:e,normalScale:new rt(1.25,1.25),color:"#d8cfc2",roughness:.91,metalness:0});wu(n,this.atmo),$t.islands.forEach((i,o)=>{const r=Math.max(12,Math.min(30,Math.max(i.w,i.d)*.62)),a=i.w*.5,l=i.d*.5,c=i.y-1.5+.25,h=o*17.31,u=new Te(1,1,1,36,14,!1),f=u.attributes.position;for(let v=0;v<f.count;v++){const p=f.getX(v),m=f.getY(v),x=f.getZ(v),S=.5-m,M=Math.hypot(p,x),I=Math.atan2(x,p),T=Math.cos(I),C=Math.sin(I),E=eh(T*2.1+h,S*4.2,C*2.1),b=eh(T*5.3+h,S*9.5+3.1,C*5.3),y=(.86+E*.2+b*.08)*Math.min(1,.92+S*.4),A=nh(S)*Math.min(1,y)*M,N=S>.02?(b-.5)*1.4:0;f.setXYZ(v,T*A*a,-S*r+N,C*A*l)}f.needsUpdate=!0,u.computeVertexNormals();const d=new X(u,n);d.position.set(i.x,c,i.z),d.castShadow=!0,d.receiveShadow=!0,this.worldGroup.add(d);const g=4;for(let v=0;v<g;v++){const p=v/g*.85,m=(v+1)/g*.85,x=nh(m)*.86,S=c-p*r,M=c-m*r;this.boxes.push({x:i.x,y:(S+M)*.5,z:i.z,w:Math.max(1,i.w*x),h:Math.max(.5,S-M),d:Math.max(1,i.d*x),kind:"solid"})}})}syncSavedWorldState(){const t=new Set(this.save.awakenedBeacons);for(const n of this.beacons)n.awakened=t.has(n.id),this.applyBeaconVisual(n);const e=new Set(this.save.collectedOrbs);for(const n of this.orbs)n.collected=e.has(n.id),n.mesh.visible=!n.collected;this.syncCrownSealVisibility(),this.syncCombatWorldState()}getFortressesClearedCount(){let t=0;for(const e of this.fortresses)e.liberated&&t++;return t}disposeDroneObject(t){this.worldGroup.remove(t.mesh),this.worldGroup.remove(t.laserLine),t.laserLine.geometry.dispose(),t.tetherLine&&(this.worldGroup.remove(t.tetherLine),t.tetherLine.geometry.dispose()),t.mesh.traverse(e=>{const n=e;n.isMesh&&n.geometry&&n.geometry.dispose();const i=e;i.isSprite&&i.material&&i.material.dispose()})}clearFortressDrones(t){if(t.activeDefenders.length===0)return;const e=new Set(t.activeDefenders.map(n=>n.id));for(const n of t.activeDefenders)n.alive=!1,this.disposeDroneObject(n);t.activeDefenders.length=0,this.drones=this.drones.filter(n=>!e.has(n.id))}spawnFortressWave(t,e,n){this.clearFortressDrones(t);const i=t.def.waves[e-1];if(!(!i||i.length===0)){t.wave=e,t.spawnedWave=e;for(const o of i){const r=Xa(this.nextId++,t.def.id,o,this.combatAssets,this.textures.glowHaloMap,this.worldGroup,e,t.def.eliteHpBonus,t.def.cadenceMult);this.drones.push(r),t.activeDefenders.push(r),n&&this.spawnShockRing(r.x,r.y,r.z,"#ff2442",7.5)}}}clearBossEscorts(){const t=[];for(const e of this.drones)e.fortressId==="boss_escort"?(e.alive=!1,this.disposeDroneObject(e)):t.push(e);this.drones=t}spawnBossEscortWave(t){if(this.clearBossEscorts(),t<2)return;const e=t===2?["hunter","bomber"]:t===3?["aegis","sniper","bomber"]:t===4?["aegis","sniper","bomber","hunter"]:["aegis","aegis","sniper","bomber"],n=e.length;for(let i=0;i<n;i++){const o=i/n*Math.PI*2+t*.6,r=24+i%2*8,a={x:Math.cos(o)*r,y:233+(i%3-1)*4.5,z:Math.sin(o)*r,kind:e[i],orbitR:8.5},l=Xa(this.nextId++,"boss_escort",a,this.combatAssets,this.textures.glowHaloMap,this.worldGroup,t,t>=4?1:0,.78);this.drones.push(l),this.spawnShockRing(l.x,l.y,l.z,"#fde047",9)}}syncCombatWorldState(){const t=new Set(this.save.awakenedBeacons),e=new Set(this.save.clearedFortresses);(t.size>0||e.has("fort_observatory"))&&(this.stage1Cleared=!0);for(const n of this.fortresses)n.liberated=e.has(n.def.id)||(n.def.beaconId===null?this.stage1Cleared:t.has(n.def.beaconId)),n.liberated?(n.shieldBroken=!0,n.domeMesh.visible=!1,n.domeWire.visible=!1,this.clearFortressDrones(n)):(n.domeMesh.visible=!n.shieldBroken,n.domeWire.visible=!n.shieldBroken,n.def.stageNum===1&&n.spawnedWave===0&&!n.shieldBroken&&this.spawnFortressWave(n,1,!1));this.syncBossVisibility()}syncBossVisibility(){if(!this.boss)return;const t=this.isCrownUnsealed()&&!this.save.crownCompleted;if(this.save.crownCompleted){this.boss.active=!1,this.boss.defeated=!0,this.boss.mesh.visible=!1,this.boss.laserLine.visible=!1;for(const e of this.boss.weakpoints)e.mesh.visible=!1}else if(t){this.boss.active=!0,this.boss.defeated=!1,this.boss.mesh.visible=!0;for(const e of this.boss.weakpoints)e.mesh.visible=!e.broken}else{this.boss.active=!1,this.boss.mesh.visible=!1,this.boss.laserLine.visible=!1;for(const e of this.boss.weakpoints)e.mesh.visible=!1}}getDeathReason(){return this.lastDeathReason}retryFromCheckpoint(){this.cancelSkyTrial(!1);for(const t of this.enemyOrbs)this.fxGroup.remove(t.mesh);this.enemyOrbs.length=0,this.hp=this.maxHp,this.invulnTimer=1.2,this.hurtTimer=0,this.fallDanger=0,this.fallImpactTimer=0,this.lastDeathReason="combat",this.teleportTo(this.checkpointPos.x,this.checkpointPos.y,this.checkpointPos.z,this.checkpointYaw),this.phase="PLAYING",this.viewRoot.visible=!0,this.sound.playRespawn(),this.showBanner("CHECKPOINT RETRY","SHIELD RESTORED · RE-ENGAGE"),this.callbacks.onPhaseChange("PLAYING"),this.requestPointerLock(),this.emitHud()}getNonCrownAwakenedCount(){let t=0;for(const e of this.beacons)!e.isCrown&&e.awakened&&t++;return t}isCrownUnsealed(){return this.getFortressesClearedCount()>=An||this.getNonCrownAwakenedCount()>=An}getEvolutionTier(){if(this.save.crownCompleted)return 4;const t=this.getFortressesClearedCount();return t>=15?3:t>=10?2:t>=5?1:0}getActiveFortressNearPlayer(){for(const t of this.fortresses){if(t.liberated)continue;if(Math.hypot(this.pos.x-t.def.corePos[0],this.pos.y-t.def.corePos[1],this.pos.z-t.def.corePos[2])<t.def.engageRadius+24)return t}return null}getActiveMutatorId(){const t=this.getActiveFortressNearPlayer();return t?t.def.mutator:"standard"}rollNextContract(){const t=Qc.filter(n=>n.id!==this.lastContractId),e=t[Math.floor(Math.random()*t.length)]??Qc[0];this.lastContractId=e.id,this.activeContract={tpl:e,progress:0,completedTimer:0}}recordContractProgress(t,e,n=!1){if(!(!this.activeContract||this.activeContract.completedTimer>0)&&this.activeContract.tpl.id===t&&(this.activeContract.progress=n?Math.max(this.activeContract.progress,e):this.activeContract.progress+e,this.activeContract.progress>=this.activeContract.tpl.target)){const i=this.activeContract.tpl;this.activeContract.progress=i.target,this.activeContract.completedTimer=1.9,this.save.contractsCompleted++,this.score+=i.scoreBonus,this.score>this.save.bestScore&&(this.save.bestScore=this.score),this.callbacks.onScorePop?.(i.scoreBonus,"gold"),i.rewardKind==="shield"?this.hp=this.maxHp:i.rewardKind==="wave"?(this.waveCharges=this.getMaxWaveCharges(),this.waveRechargeTimer=0):i.rewardKind==="chrono"?this.chronoEnergy=1:this.addScoreAndOverdrive(0,i.id==="elite_hunt"?1:.55,"gold"),this.sound.playContractComplete(),this.callbacks.onImpactFlash("gold"),Un(this.save),this.emitHud()}}getMaxAirJumps(){return this.getNonCrownAwakenedCount()>=1?2:1}getEffectiveBlinkDist(){return h1+(this.getNonCrownAwakenedCount()>=2?14:0)+(this.getEvolutionTier()>=3?18:0)}hasThermalGlide(){return this.getNonCrownAwakenedCount()>=3||this.getActiveMutatorId()==="thermal_updraft"}getMaxWaveCharges(){const t=this.getEvolutionTier();return t>=4?4:t>=1?3:2}getWaveRechargeSec(){const t=this.stylePoints>=100?.72:this.stylePoints>=40?.86:1,e=this.getActiveMutatorId()==="hyper_speed"?.68:1;return 4*t*e}getOverdriveDurationSec(){return this.getEvolutionTier()>=3?11:8.5}getStyleRank(){const t=this.stylePoints;return t>=140?{rank:"SS",meter:1,scoreMult:2.5}:t>=100?{rank:"S",meter:(t-100)/40,scoreMult:2}:t>=68?{rank:"A",meter:(t-68)/32,scoreMult:1.65}:t>=40?{rank:"B",meter:(t-40)/28,scoreMult:1.35}:t>=18?{rank:"C",meter:(t-18)/22,scoreMult:1.15}:{rank:"D",meter:t/18,scoreMult:1}}addStyle(t){const e=this.getStyleRank().rank;this.stylePoints=Math.min(165,this.stylePoints+t);const n=this.getStyleRank().rank;n!==e&&(n==="A"||n==="S"||n==="SS")&&this.sound.playStyleRankUp(n)}onCampaignStageCleared(t,e){const n=Math.max(1,this.save.playTimeSec-this.stageStartTimeSec);if(e){const l=this.getStyleRank().rank,c=l==="SS"||l==="S"||this.hp===this.maxHp?"S":l==="A"||l==="B"?"A":"B",h=this.save.stageBestRanks[e],u=f=>f==="S"?3:f==="A"?2:1;(!h||u(c)>u(h.rank)||c===h.rank&&n<h.bestSec)&&(this.save.stageBestRanks[e]={rank:c,bestSec:n},Un(this.save))}this.stageStartTimeSec=this.save.playTimeSec;const i=this.getEvolutionTier(),o={1:"EVOLUTION: TRIPLE WAVE CORE (斬撃波3発＆貫通威力UP!)",2:"EVOLUTION: AEGIS OVERCHARGE (最大SHIELD 4 ＆ スラム範囲拡大!)",3:"EVOLUTION: TEMPEST BLADE (ブリンク射程+18m ＆ OVERDRIVE 11秒化!)",4:"EVOLUTION: SKY SOVEREIGN (斬撃波4発 ＆ 全ステージ再挑戦解放!)"},r=i>this.lastEvolutionTier;this.lastEvolutionTier=i,this.hp=this.maxHp,this.waveCharges=this.getMaxWaveCharges(),this.waveRechargeTimer=0,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=1;const a=this.getNextCampaignStageLabel();r&&o[i]?(this.sound.playBeaconAwaken(!1),this.callbacks.onImpactFlash("gold"),this.showBanner(`${t} · 制圧完了！`,`${o[i]} · Gキーで次へ`)):this.showBanner(`${t} · 制圧完了！`,`SHIELD全回復 · 次：${a}（Gキーで高速発射）`),this.emitHud()}replayStage(t){if(t===20){if(!this.isCrownUnsealed()&&!this.save.crownCompleted)return!1;this.cancelSkyTrial(!1),this.activeContract||this.rollNextContract(),this.clearBossEscorts(),this.boss.hp=this.boss.maxHp,this.boss.phase=1,this.boss.defeated=!1,this.boss.active=!0,this.boss.mesh.visible=!0;for(const c of this.boss.weakpoints)c.broken=!1,c.mesh.visible=!0;return this.hp=this.maxHp,this.waveCharges=this.getMaxWaveCharges(),this.stageStartTimeSec=this.save.playTimeSec,this.checkpointPos.set(0,224.5,22),this.checkpointYaw=0,this.teleportTo(0,228.5,24,0),this.vel.set(0,11.5,-18),this.phase="PLAYING",this.viewRoot.visible=!0,this.sound.playBoostRing(),this.callbacks.onImpactFlash("gold"),this.showBanner("BOSS RUSH · SOLAR SERAPH OMEGA","全5フェーズ頂上決戦 · 弱点破壊＆パリィで撃破せよ！"),this.callbacks.onPhaseChange("PLAYING"),this.requestPointerLock(),this.emitHud(),!0}const e=this.fortresses.find(c=>c.def.stageNum===t);if(!e)return!1;const n=this.getNextUnliberatedFortress(),i=n?n.def.stageNum:20;if(!e.liberated&&t>i)return!1;if(this.cancelSkyTrial(!1),this.activeContract||this.rollNextContract(),this.clearFortressDrones(e),e.liberated=!1,e.shieldBroken=!1,e.wave=1,e.spawnedWave=0,e.domeMesh.visible=!0,e.domeWire.visible=!0,e.def.beaconId!==null){const c=this.beacons.find(h=>h.id===e.def.beaconId);c&&(c.awakened=!1,this.applyBeaconVisual(c))}this.spawnFortressWave(e,1,!1),this.hp=this.maxHp,this.waveCharges=this.getMaxWaveCharges(),this.stageStartTimeSec=this.save.playTimeSec;const[o,r,a]=e.def.approachPos;this.checkpointPos.set(o,r,a),this.checkpointYaw=e.def.approachYaw,this.teleportTo(o,r+4,a,e.def.approachYaw),this.vel.set(-Math.sin(e.def.approachYaw)*20,10.5,-Math.cos(e.def.approachYaw)*20),this.phase="PLAYING",this.viewRoot.visible=!0,this.sound.playBoostRing(),this.callbacks.onImpactFlash("cyan");const l=Rs[e.def.mutator];return this.showBanner(`ACT ${e.def.actNum} · ${e.def.jpName}`,e.def.mutator!=="standard"?`[${l.label}] ${l.desc}`:`全 ${e.waveTotal} ウェーブを殲滅せよ！`),this.callbacks.onPhaseChange("PLAYING"),this.requestPointerLock(),this.emitHud(),!0}getNextUnliberatedFortress(){for(const t of this.fortresses)if(!t.liberated)return t;return null}getNextCampaignStageLabel(){const t=this.getNextUnliberatedFortress();return t?t.def.jpName:this.save.crownCompleted?"全20ステージ制覇":"STAGE 20・最終ボス《SOLAR SERAPH OMEGA》"}launchToNextStage(){if(this.phase!=="PLAYING")return!1;const t=this.fortresses[0];if(t&&!t.liberated)return this.showBanner("封鎖解除が必要！","まず観測所の敵部隊（全2ウェーブ）を撃破して北ゲートを解放せよ"),!1;const e=this.getNextUnliberatedFortress();if(e){e.spawnedWave===0&&!e.shieldBroken&&this.spawnFortressWave(e,1,!1);const[n,i,o]=e.def.approachPos;this.checkpointPos.set(n,i,o),this.checkpointYaw=e.def.approachYaw,this.teleportTo(n,i+4,o,e.def.approachYaw),this.vel.set(-Math.sin(e.def.approachYaw)*20,10.5,-Math.cos(e.def.approachYaw)*20),this.sound.playBoostRing(),this.callbacks.onImpactFlash("cyan"),this.stageStartTimeSec=this.save.playTimeSec;const r=Rs[e.def.mutator];return this.showBanner(`ACT ${e.def.actNum} · ${e.def.jpName}`,e.def.mutator!=="standard"?`[${r.label}] ${r.desc} · 全${e.waveTotal}ウェーブ`:`全 ${e.waveTotal} ウェーブを殲滅し、要塞コアを破壊せよ！`),this.emitHud(),!0}return this.isCrownUnsealed()&&!this.save.crownCompleted?(this.checkpointPos.set(0,224.5,22),this.checkpointYaw=0,this.teleportTo(0,228.5,24,0),this.vel.set(0,11.5,-18),this.sound.playBoostRing(),this.callbacks.onImpactFlash("gold"),this.showBanner("STAGE 20・最終決戦《SOLAR SERAPH OMEGA》","全5フェーズ · 黄金の弱点破壊＆敵弾パリィで撃破せよ！"),this.emitHud(),!0):!1}syncCrownSealVisibility(){const t=this.isCrownUnsealed()&&!this.save.crownCompleted;for(const e of this.crownSeals)this.save.crownCompleted&&(e.broken=!0),e.mesh.visible=t&&!e.broken}setPinnedBeacon(t){if(this.pinnedBeaconId=t,t!==null){const e=this.beacons.find(n=>n.id===t);e&&this.showBanner(`WAYPOINT · ${e.name}`,"3D MARKER SET")}this.emitHud()}continueAfterAscension(){this.phase==="ASCENDED"&&(this.phase="PLAYING",this.callbacks.onPhaseChange("PLAYING"),this.requestPointerLock(),this.emitHud())}applyBeaconVisual(t){t.awakened?(t.coreMat.color.set(t.isCrown?"#ffffff":"#38bdf8"),t.coreMat.emissive.set(t.isCrown?"#fde047":"#0ea5e9"),t.beamMat.color.set(t.isCrown?"#fef08a":"#38bdf8"),t.beamMat.opacity=t.isCrown?.34:.16):(t.coreMat.color.set(t.isCrown?"#fde047":"#ff2442"),t.coreMat.emissive.set(t.isCrown?"#f59e0b":"#ff1838"),t.beamMat.color.set(t.isCrown?"#fde047":"#ff3b5c"),t.beamMat.opacity=t.isCrown?.28:.22)}isRegionFastTravelUnlocked(t){return t==="observatory"?!0:t==="stratosphere"?this.isCrownUnsealed()||this.save.crownCompleted:this.save.discoveredRegions.includes(t)?!0:this.beacons.some(e=>e.region===t&&e.awakened)}initTitleDemo(){this.exitPointerLock(),this.cancelSkyTrial(!1),this.phase="TITLE",this.viewRoot.visible=!1,this.sound.updateContinuous(0,!1,!1,!1,0,!1),this.callbacks.onPhaseChange("TITLE"),this.emitHud()}enterOpenWorld(t=!1){if(t){Ku(),this.save=kl(),this.score=0,this.overdriveCharge=0,this.overdriveTimer=0,this.pinnedBeaconId=null,this.stage1Cleared=!1,this.killsTotal=0,this.parryCount=0,this.stylePoints=0;for(const i of this.crownSeals)i.broken=!1;this.clearBossEscorts();for(const i of this.fortresses)this.clearFortressDrones(i),i.liberated=!1,i.shieldBroken=!1,i.wave=1,i.spawnedWave=0,i.domeMesh.visible=!0,i.domeWire.visible=!0;if(this.boss){this.boss.hp=this.boss.maxHp,this.boss.phase=1,this.boss.defeated=!1;for(const i of this.boss.weakpoints)i.broken=!1}this.syncSavedWorldState()}this.cancelSkyTrial(!1),this.lastEvolutionTier=this.getEvolutionTier(),this.stageStartTimeSec=this.save.playTimeSec,this.activeContract||this.rollNextContract(),this.hp=this.maxHp,this.waveCharges=this.getMaxWaveCharges(),this.waveRechargeTimer=0,this.invulnTimer=.8,this.hurtTimer=0,this.fallDanger=0,this.fallImpactTimer=0,this.lastDeathReason="combat",this.checkpointPos.set($t.spawn[0],$t.spawn[1],$t.spawn[2]),this.checkpointYaw=$t.spawnYaw,this.teleportTo($t.spawn[0],$t.spawn[1],$t.spawn[2],$t.spawnYaw),this.phase="PLAYING",this.viewRoot.visible=!0,this.curRegionId="observatory";const e=this.fortresses[0],n=this.getFortressesClearedCount();this.showBanner(n>=An?"STAGE 20・最終決戦《SOLAR SERAPH OMEGA》":e&&!e.liberated?"ACT 1 / STAGE 1 · 大観測所 封鎖突破":`次目標：${this.getNextCampaignStageLabel()}`,n>=An?"Gキーで高度225m 頂上決戦へ即突入！":e&&!e.liberated?"観測所の敵部隊を左クリック(斬撃) / Q(斬撃波)で殲滅し北ゲートを開け！":"3D誘導光に沿って進撃、または Gキーで次の要塞へ高速発射"),this.callbacks.onPhaseChange("PLAYING"),this.requestPointerLock(),this.emitHud()}fastTravelToRegion(t){if(!this.isRegionFastTravelUnlocked(t))return!1;const e=dn.find(n=>n.id===t);return e?(this.cancelSkyTrial(!1),this.lastEvolutionTier=this.getEvolutionTier(),this.stageStartTimeSec=this.save.playTimeSec,this.activeContract||this.rollNextContract(),this.hp=this.maxHp,this.checkpointPos.set(e.spawn[0],e.spawn[1],e.spawn[2]),this.checkpointYaw=e.spawnYaw,this.teleportTo(e.spawn[0],e.spawn[1],e.spawn[2],e.spawnYaw),this.phase="PLAYING",this.viewRoot.visible=!0,this.curRegionId=e.id,this.sound.playBoostRing(),this.showBanner(e.name,"FAST TRAVEL"),this.callbacks.onPhaseChange("PLAYING"),this.requestPointerLock(),this.emitHud(),!0):!1}returnToSanctuary(){this.phase!=="PLAYING"&&this.phase!=="PAUSED"&&this.phase!=="ASCENDED"&&this.phase!=="GAMEOVER"||(this.cancelSkyTrial(!1),this.lastEvolutionTier=this.getEvolutionTier(),this.stageStartTimeSec=this.save.playTimeSec,this.activeContract||this.rollNextContract(),this.hp=this.maxHp,this.checkpointPos.set($t.spawn[0],$t.spawn[1],$t.spawn[2]),this.checkpointYaw=$t.spawnYaw,this.sound.playRespawn(),this.teleportTo($t.spawn[0],$t.spawn[1],$t.spawn[2],$t.spawnYaw),this.phase="PLAYING",this.callbacks.onPhaseChange("PLAYING"),this.requestPointerLock(),this.emitHud())}teleportTo(t,e,n,i){this.pos.set(t,e,n),this.lastSafePos.set(t,e,n),this.vel.set(0,0,0),this.yaw=i,this.pitch=-.02,this.roll=0,this.eyeOffset=Co,this.grounded=!1,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.gliding=!1,this.wallRunSide=0,this.chronoEnergy=1,this.chronoHeld=!1,this.warp.active=!1,this.mantle.active=!1,this.mantleCd=0,this.meteorSlamming=!1,this.meteorSlamCd=0,this.chain=0,this.chainTimer=0,this.fallDanger=0,this.lockedTarget=null}showBanner(t,e){this.bannerText=t,this.bannerSub=e,this.bannerTimer=3.2}setPaused(t){t&&this.phase==="PLAYING"?(this.phase="PAUSED",this.chronoHeld=!1,this.gliding=!1,this.keys.clear(),this.exitPointerLock(),this.sound.updateContinuous(0,!1,!1,!1,0,!1),Un(this.save),this.callbacks.onPhaseChange("PAUSED"),this.emitHud()):!t&&this.phase==="PAUSED"&&(this.phase="PLAYING",this.callbacks.onPhaseChange("PLAYING"),this.requestPointerLock(),this.emitHud())}resize(){const t=Math.max(320,window.innerWidth),e=Math.max(200,window.innerHeight),n=this.renderer.getPixelRatio();this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.composer&&(this.composer.setPixelRatio(n),this.composer.setSize(t,e)),this.gtaoPass&&this.gtaoPass.setSize(Math.max(256,Math.round(t*.65)),Math.max(160,Math.round(e*.65))),this.bloomPass&&this.bloomPass.setSize(t,e),this.gradePass&&this.gradePass.uniforms.uTexel&&this.gradePass.uniforms.uTexel.value.set(1/Math.max(1,t*n),1/Math.max(1,e*n))}requestPointerLock(){try{if(document.pointerLockElement!==this.canvas&&typeof this.canvas.requestPointerLock=="function"){const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}}catch{}}exitPointerLock(){try{document.pointerLockElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}catch{}}onPointerLockChange(){this.pointerLocked=document.pointerLockElement===this.canvas,this.emitHud()}onMouseMove(t,e,n,i){if(this.phase!=="PLAYING")return;const o=.0021;if(this.pointerLocked)this.yaw-=t*o,this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch-e*o)),this.swayX=Math.max(-.08,Math.min(.08,this.swayX-t*28e-5)),this.swayY=Math.max(-.06,Math.min(.06,this.swayY+e*22e-5));else if(this.draggingLook){const r=n-this.lastDragX,a=i-this.lastDragY;this.lastDragX=n,this.lastDragY=i,this.yaw-=r*.0032,this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch-a*.0032)),this.swayX=Math.max(-.08,Math.min(.08,this.swayX-r*35e-5)),this.swayY=Math.max(-.06,Math.min(.06,this.swayY+a*28e-5))}}onMouseDown(t,e,n){this.phase==="PLAYING"&&(this.sound.unlock(),this.pointerLocked||(this.requestPointerLock(),t===0&&(this.draggingLook=!0,this.lastDragX=e,this.lastDragY=n)),t===0?this.triggerPrimaryAttack():t===2&&!this.chronoHeld&&this.chronoEnergy>.08&&(this.chronoHeld=!0,this.sound.playChronoToggle(!0)))}onMouseUp(t){t===0?this.draggingLook=!1:t===2&&this.chronoHeld&&(this.chronoHeld=!1,this.sound.playChronoToggle(!1))}onKeyDown(t,e){this.keys.add(t),this.phase==="PLAYING"&&(t==="Space"&&!e&&(this.jumpBufferTimer=.16,this.meteorSlamming&&(this.meteorSlamming=!1)),(t==="KeyC"||t==="ControlLeft"||t==="ControlRight")&&!e&&!this.grounded&&!this.warp.active&&!this.mantle.active&&this.meteorSlamCd<=0&&this.pos.y>-42&&(this.meteorSlamming=!0,this.meteorSlamPeakY=this.pos.y,this.gliding=!1,this.wallRunSide=0,this.vel.y=-52,this.vel.x*=.45,this.vel.z*=.45,this.sound.playBlinkLaunch(!0),this.callbacks.onImpactFlash("cyan")),(t==="ShiftLeft"||t==="ShiftRight")&&!e&&!this.chronoHeld&&this.chronoEnergy>.08&&(this.chronoHeld=!0,this.sound.playChronoToggle(!0)),t==="KeyF"&&!e&&this.triggerPrimaryAttack(),(t==="KeyQ"||t==="KeyE")&&!e&&this.firePrismWave(),t==="KeyG"&&!e&&this.launchToNextStage(),t==="KeyX"&&!e&&this.activeTrial&&this.cancelSkyTrial(!0))}onKeyUp(t){this.keys.delete(t),(t==="ShiftLeft"||t==="ShiftRight")&&this.chronoHeld&&(this.chronoHeld=!1,this.sound.playChronoToggle(!1))}getLookForward(t){return t.set(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch)),t.normalize()}getBeaconSpeedBonus(){return this.save.awakenedBeacons.length*.55}tryParryIncomingBolt(){const t=this.pos.y+this.eyeOffset*.72,e=this.getLookForward(this.tmpForward);let n=null,i=11.5;for(const d of this.enemyOrbs){if(d.dead||d.deflected)continue;const g=d.x-this.pos.x,v=d.y-t,p=d.z-this.pos.z,m=Math.hypot(g,v,p);if(m>i)continue;((g*e.x+v*e.y+p*e.z)/Math.max(m,.001)>.25||m<4.5)&&(i=m,n=d)}if(!n)return!1;n.deflected=!0,n.life=2.6,n.mesh.material=this.deflectedOrbMat,n.mesh.scale.setScalar(1.45);let o=n.x+e.x*40,r=n.y+e.y*40,a=n.z+e.z*40;if(n.ownerIsBoss&&this.boss.active&&!this.boss.defeated)o=this.boss.x,r=this.boss.y,a=this.boss.z;else if(n.ownerDroneId!==null){const d=this.drones.find(g=>g.id===n.ownerDroneId&&g.alive);d&&(o=d.x,r=d.y,a=d.z)}const l=o-n.x,c=r-n.y,h=a-n.z,u=Math.hypot(l,c,h)||1,f=64;return n.vx=l/u*f,n.vy=c/u*f,n.vz=h/u*f,this.parryCount++,this.chain+=2,this.chainTimer=5.5,this.recordContractProgress("parry",1),this.recordContractProgress("chain",this.chain,!0),this.addStyle(38),this.hp=Math.min(this.maxHp,this.hp+1),this.waveCharges=Math.min(this.getMaxWaveCharges(),this.waveCharges+1),this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=1,this.hitstopTimer=.068,this.chromaPulse=.96,this.camShake=.36,this.triggerSlashArc("#fde047"),this.spawnShockRing(n.x,n.y,n.z,"#fde047",6.5),this.spawnShards(n.x,n.y,n.z,e,14,"gold"),this.sound.playParryDeflect(this.chain),this.callbacks.onImpactFlash("gold"),this.callbacks.onHitMarker?.("parry"),this.addScoreAndOverdrive(900,.36,"gold"),this.getActiveMutatorId()==="chrono_storm"?(this.triggerAreaBlast(n.x,n.y,n.z,17,"#fde047",null,!0),this.showBanner("CHRONO NOVA PARRY!","時空衝撃波炸裂 · SHIELD+1 ＆ 斬撃波+1回復")):this.showBanner("PARRY DEFLECT!","弾き返し成功 · SHIELD+1 ＆ 斬撃波+1回復"),!0}firePrismWave(t=!1){if(this.phase!=="PLAYING"||!t&&this.warp.active)return;if(!t){if(this.waveCharges<=0){this.sound.playAirSlash();return}this.waveCharges--}const e=this.getLookForward(this.tmpForward).clone(),n=this.pos.y+this.eyeOffset-.12,i=this.pos.x+e.x*1.4,o=n+e.y*1.4,r=this.pos.z+e.z*1.4,a=t||this.overdriveTimer>0?"#fde047":"#38bdf8";t||(this.triggerSlashArc(a),this.sound.playPrismWave(),this.camShake=Math.max(this.camShake,.16));const l=new He({color:a,transparent:!0,opacity:.94,blending:me,side:xe,depthWrite:!1}),c=new X(this.prismWaveGeo,l);c.position.set(i,o,r),c.lookAt(i+e.x*10,o+e.y*10,r+e.z*10),c.rotateX(Math.PI*.5),c.scale.setScalar(t?1.45:this.getEvolutionTier()>=1?1.32:1.12),c.userData.noAO=!0,this.fxGroup.add(c),this.prismWaves.push({x:i,y:o,z:r,vx:e.x*(t?84:74),vy:e.y*(t?84:74),vz:e.z*(t?84:74),radius:t?4.8:this.getEvolutionTier()>=1?4.4:3.8,damage:this.getEvolutionTier()>=1||t?2:1,life:1.18,hitIds:new Set,mesh:c}),t||this.emitHud()}executeMeteorSlamImpact(){const t=Math.max(4,this.meteorSlamPeakY-this.pos.y),e=(this.getEvolutionTier()>=2?22:16)+Math.min(8,t*.25);this.meteorSlamming=!1,this.meteorSlamCd=1.35,this.sound.playMeteorSlamImpact(),this.callbacks.onImpactFlash("cyan"),this.camShake=Math.max(this.camShake,.72),this.chromaPulse=Math.max(this.chromaPulse,1.05),this.landDip=.14,this.addStyle(26),this.recordContractProgress("slam_hit",1),this.spawnShockRing(this.pos.x,this.pos.y+.65,this.pos.z,"#38bdf8",e*1.15),this.spawnShockRing(this.pos.x,this.pos.y+.85,this.pos.z,"#fde047",e*.72),this.spawnShards(this.pos.x,this.pos.y+.85,this.pos.z,new D(0,1,0),26,"cyan");for(const o of this.enemyOrbs)!o.dead&&!o.deflected&&Math.hypot(o.x-this.pos.x,o.y-this.pos.y,o.z-this.pos.z)<=e+4&&(o.dead=!0,this.fxGroup.remove(o.mesh));let n=0;for(const o of this.drones)if(o.alive&&Math.hypot(o.x-this.pos.x,o.y-this.pos.y,o.z-this.pos.z)<=e){const r=new D(o.x-this.pos.x,.65,o.z-this.pos.z);r.lengthSq()<1e-6?r.set(0,1,0):r.normalize(),this.damageDrone(o,r,2,!0),n++}const i=this.getActiveMutatorId()==="low_gravity"?1.18:1;this.vel.y=Math.min(25,(15.5+t*.22)*i),this.grounded=!1,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=Math.min(1,this.chronoEnergy+.35),n>0&&this.showBanner(`METEOR SLAM · ${n} HIT!`,"衝撃波炸裂 · スカイリバウンド！")}triggerAreaBlast(t,e,n,i,o,r,a=!1){if(!(this.blastDepth>=3)){this.blastDepth++;try{this.sound.playHeavyBlast(this.computeStereoPan(t,n)),this.spawnShockRing(t,e,n,o,i*1.15),this.spawnShards(t,e,n,new D(0,1,0),22,a?"gold":"ruby"),this.camShake=Math.max(this.camShake,.42);for(const l of this.drones){if(!l.alive||l.id===r)continue;if(Math.hypot(l.x-t,l.y-e,l.z-n)<=i){const h=new D(l.x-t,.5,l.z-n);h.lengthSq()<1e-6?h.set(0,1,0):h.normalize(),this.damageDrone(l,h,2,!0)}}}finally{this.blastDepth--}}}triggerPrimaryAttack(){if(this.warp.active||this.tryParryIncomingBolt())return;if(this.lockedTarget){const a=this.lockedTarget,l=this.overdriveTimer>0||a.type==="beacon"||a.type==="seal"||a.type==="boss_wp"||a.info.kind==="boost"?"#fde047":a.type==="glass"?"#38bdf8":"#ff2442";this.triggerSlashArc(l),this.sound.playBlinkLaunch(this.overdriveTimer>0);const c=new D(this.pos.x,this.pos.y+this.eyeOffset,this.pos.z),h=a.worldPos.clone().sub(c).normalize(),u=a.worldPos.clone().addScaledVector(h,a.type==="beacon"?1.1:2.2);u.y=Math.max(a.worldPos.y-.5,u.y-.55);const f=this.clampBlinkEndAgainstSolids(a.worldPos,u);this.spawnBlinkBeam(c,a.worldPos,l),this.chromaPulse=Math.max(this.chromaPulse,.58),this.warp.active=!0,this.warp.t=0,this.warp.dur=.095,this.warp.startPos.copy(this.pos),this.warp.endPos.copy(f),this.warp.targetType=a.type,this.warp.targetId=a.id,this.warp.exitDir.copy(h),this.meteorSlamming=!1,this.wallRunSide=0,this.gliding=!1,this.grounded=!1,this.overdriveTimer>0&&this.firePrismWave(!0);return}if(this.slashCd>0)return;this.slashCd=this.overdriveTimer>0?.28:.38,this.triggerSlashArc(this.overdriveTimer>0?"#fde047":"#38bdf8"),this.sound.playAirSlash(),this.overdriveTimer>0&&this.firePrismWave(!0);const t=this.getLookForward(this.tmpForward),e=this.pos.y+this.eyeOffset;for(const a of this.drones)if(a.alive&&Math.hypot(a.x-this.pos.x,a.y-e,a.z-this.pos.z)<9.5){this.damageDrone(a,t,1);return}for(const a of this.glassWalls)if(!a.broken&&Math.hypot(a.x-this.pos.x,a.y-e,a.z-this.pos.z)<9.5){this.shatterGlassWall(a,t);return}for(const a of this.crystals)if(!a.broken&&Math.hypot(a.x-this.pos.x,a.y-e,a.z-this.pos.z)<9){this.shatterCrystal(a,t);return}const n=-Math.sin(this.yaw),i=-Math.cos(this.yaw),o=Math.hypot(this.vel.x,this.vel.z),r=16+this.getBeaconSpeedBonus()+4.5;if(this.grounded){if(o<r){const a=Math.min(r,o+6.5);this.vel.x=n*a,this.vel.z=i*a}}else if(this.airSlashLungeReady&&(this.airSlashLungeReady=!1,o<r+1.5)){const a=Math.min(r+1.5,o+6);this.vel.x=n*a,this.vel.z=i*a}}addScoreAndOverdrive(t,e,n="cyan"){const i=this.getActiveMutatorId()==="eclipse_siege",o=Math.max(1,this.chain)*(this.overdriveTimer>0?2:1)*(i?1.6:1),r=Math.round(t*o);if(r>0&&(this.score+=r,this.score>this.save.bestScore&&(this.save.bestScore=this.score),this.callbacks.onScorePop?.(r,this.overdriveTimer>0?"gold":n)),this.chain>this.save.maxChain&&(this.save.maxChain=this.chain),this.overdriveTimer<=0&&e>0&&(this.overdriveCharge=Math.min(1,this.overdriveCharge+e*(i?1.45:1)),this.overdriveCharge>=1)){this.overdriveCharge=0,this.overdriveTimer=this.getOverdriveDurationSec(),this.chronoEnergy=1,this.chromaPulse=1.05,this.camShake=Math.max(this.camShake,.45),this.sound.playOverdriveIgnite(),this.callbacks.onImpactFlash("gold");for(const a of this.enemyOrbs)!a.dead&&!a.deflected&&Math.hypot(a.x-this.pos.x,a.y-this.pos.y,a.z-this.pos.z)<=28&&(a.dead=!0,this.fxGroup.remove(a.mesh));this.triggerAreaBlast(this.pos.x,this.pos.y+1.5,this.pos.z,24,"#fde047",null,!0),this.showBanner("PRISM OVERDRIVE IGNITED!","全斬撃が黄金光波化 · 2× SCORE · 無限CHRONO")}}shatterCrownSeal(t,e){if(t.broken)return;t.broken=!0,t.mesh.visible=!1,this.chain++,this.chainTimer=5.5,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=1,this.hitstopTimer=.05,this.bladeSlashTimer=.3,this.addScoreAndOverdrive(1e3,.35),this.sound.playBlinkShatter(this.chain,!0),this.callbacks.onImpactFlash("gold"),this.spawnShards(t.x,t.y,t.z,e,28,"gold"),this.spawnShockRing(t.x,t.y,t.z,"#fde047",10.5);const n=new D(e.x,0,e.z);n.lengthSq()<.01&&n.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),n.normalize(),this.vel.set(n.x*26,Math.max(15,e.y*16+10),n.z*26);const i=this.crownSeals.filter(o=>!o.broken).length;i>0?this.showBanner("CROWN SEAL SHATTERED",`${i} SEAL${i>1?"S":""} REMAINING`):this.showBanner("CROWN CORE EXPOSED","BLINK-SHATTER THE STRATOSPHERE CROWN!")}shatterCrystal(t,e){if(t.broken)return;t.broken=!0,t.respawnTimer=t.kind==="boost"?1.4:4.6,t.kind!=="boost"&&(t.mesh.visible=!1);const n=t.kind==="boost",i=t.kind==="sentinel";this.chain++,this.chainTimer=4.8,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=Math.min(1,this.chronoEnergy+(i?.65:.45)),this.hitstopTimer=i?.046:.032,this.chromaPulse=Math.max(this.chromaPulse,i?.82:.62),this.camShake=Math.max(this.camShake,i?.34:.22),this.addScoreAndOverdrive(i?600:n?200:300,i?.24:n?.1:.14,n?"gold":"ruby");const o=this.getBeaconSpeedBonus()+(this.getNonCrownAwakenedCount()>=2?2.6:0)+(this.overdriveTimer>0?4.5:0);if(n){this.sound.playBoostRing(),this.callbacks.onImpactFlash("gold"),this.spawnShards(t.x,t.y,t.z,e,18,"gold"),this.spawnShockRing(t.x,t.y,t.z,"#fde047",7.5);const l=new D(e.x,0,e.z);l.lengthSq()<.01&&l.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),l.normalize(),this.vel.set(l.x*(t.boostFwd+o),t.boostY+o*.45,l.z*(t.boostFwd+o));return}if(this.sound.playBlinkShatter(this.chain,i),this.callbacks.onImpactFlash("ruby"),this.spawnShards(t.x,t.y,t.z,e,i?24:18,"ruby"),i){this.spawnShards(t.x,t.y,t.z,e,10,"obsidian");for(const l of this.enemyOrbs)!l.dead&&Math.hypot(l.x-t.x,l.y-t.y,l.z-t.z)<22&&(l.dead=!0,this.fxGroup.remove(l.mesh))}this.spawnShockRing(t.x,t.y,t.z,"#ff2442",i?6.6:5.2);const r=Math.min(42,24.5+o+this.chain*1.15),a=new D(e.x,0,e.z);a.lengthSq()<.01&&a.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),a.normalize(),this.vel.x=a.x*r,this.vel.z=a.z*r,this.vel.y=Math.max(12.2,e.y*15.5+9)}shatterGlassWall(t,e){if(t.broken)return;t.broken=!0,t.respawnTimer=6.5,t.mesh.visible=!1,this.chain++,this.chainTimer=4.8,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=Math.min(1,this.chronoEnergy+.35),this.hitstopTimer=.03,this.chromaPulse=Math.max(this.chromaPulse,.78),this.camShake=Math.max(this.camShake,.28),this.triggerSlashArc("#7dd3fc"),this.recordContractProgress("glass_smash",1),this.addScoreAndOverdrive(250,.14,"glass"),this.sound.playGlassWallSmash(this.chain),this.callbacks.onImpactFlash("glass"),this.spawnGlassWallShards(t,e),this.spawnShockRing(t.x,t.y,t.z,"#7dd3fc",7.2);const n=Math.hypot(this.vel.x,this.vel.z),i=Math.min(39,Math.max(21+this.getBeaconSpeedBonus()+(this.overdriveTimer>0?4:0),n+4.8)),o=Math.abs(e.x)+Math.abs(e.z)>.05?e.x:-Math.sin(this.yaw),r=Math.abs(e.x)+Math.abs(e.z)>.05?e.z:-Math.cos(this.yaw),a=Math.hypot(o,r)||1;this.vel.x=o/a*i,this.vel.z=r/a*i,this.vel.y=Math.max(this.vel.y,4.8)}damagePlayer(t,e){this.warp.active||this.invulnTimer>0||this.phase!=="PLAYING"||(this.hp=Math.max(0,this.hp-1),this.invulnTimer=.95,this.hurtTimer=.35,this.camShake=.55,this.chromaPulse=.85,this.chain=0,this.chainTimer=0,this.stylePoints=Math.max(0,this.stylePoints-32),this.callbacks.onImpactFlash("hurt"),this.sound.playPlayerDamage(this.hp===1),this.vel.x+=t*.4,this.vel.y=Math.max(this.vel.y,8.5),this.vel.z+=e*.4,this.hp<=0?this.triggerGameOver("combat"):this.hp===1&&this.showBanner("SHIELD CRITICAL · 1 HP","敵弾パリィ または 3チェイン撃破で回復"))}handleAbyssFall(){if(this.phase!=="PLAYING")return;this.cancelSkyTrial(!1),this.hp=Math.max(0,this.hp-1);const t=this.score>0?Math.min(this.score,Math.max(500,Math.min(2500,Math.round(this.score*.12)))):0;t>0&&(this.score=Math.max(0,this.score-t),this.callbacks.onScorePop?.(-t,"penalty")),this.chain=0,this.chainTimer=0,this.stylePoints=Math.max(0,this.stylePoints-48),this.overdriveTimer=0,this.overdriveCharge*=.45,this.chronoHeld=!1,this.chronoEnergy=.35;const e=this.hp<=0;if(this.fallDanger=0,this.fallImpactTimer=.78,this.hurtTimer=.55,this.camShake=.88,this.chromaPulse=1.45,this.landDip=.14,this.sound.playAbyssFallImpact(e),this.callbacks.onImpactFlash("fall"),e){this.triggerGameOver("fall");return}this.invulnTimer=1.35,this.pos.set(this.lastSafePos.x,this.lastSafePos.y+3.5,this.lastSafePos.z),this.vel.set(0,6.5,0),this.pitch=-.18,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.gliding=!1,this.wallRunSide=0,this.warp.active=!1,this.mantle.active=!1;const n=t>0?`SHIELD -1 · SCORE -${t.toLocaleString()} · CHAIN喪失`:"SHIELD -1 · CHAIN & STYLE喪失";this.hp===1?this.showBanner("ABYSS FALL · SHIELD CRITICAL (1 HP)",`${n} · 次の落下でゲームオーバー！`):this.showBanner("ABYSS FALL · 落下ペナルティ",n),this.emitHud()}triggerGameOver(t="combat"){this.lastDeathReason=t,this.fallDanger=0,this.cancelSkyTrial(!1),this.phase="GAMEOVER",this.chronoHeld=!1,this.gliding=!1,this.keys.clear(),this.exitPointerLock(),this.sound.updateContinuous(0,!1,!1,!1,0,!1),this.callbacks.onPhaseChange("GAMEOVER"),this.emitHud()}damageDrone(t,e,n,i=!1){if(!t.alive)return;if(t.hp-=n,t.aimTimer=0,t.laserLine.visible=!1,this.chain++,this.chainTimer=5.2,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=Math.min(1,this.chronoEnergy+.65),this.hitstopTimer=t.hp<=0?.052:.036,this.chromaPulse=Math.max(this.chromaPulse,t.hp<=0?.88:.55),this.camShake=Math.max(this.camShake,t.hp<=0?.36:.22),t.hp<=0&&this.chain>=3&&this.chain%3===0&&this.hp<this.maxHp&&(this.hp=Math.min(this.maxHp,this.hp+1)),t.hp>0){if(t.shieldGroup&&(t.shieldGroup.visible=!1),this.sound.playArmorBreak(),this.callbacks.onImpactFlash("ruby"),this.callbacks.onHitMarker?.("hit"),this.addStyle(14),this.spawnShards(t.x,t.y,t.z,e,18,"ruby"),this.spawnShockRing(t.x,t.y,t.z,"#ff3b5c",6.5),this.addScoreAndOverdrive(400,.16,"ruby"),this.showBanner("ARMOR SHATTERED!","追撃ブリンク または 斬撃波で撃破せよ"),!i){const l=new D(e.x,0,e.z);l.lengthSq()<.01&&l.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),l.normalize(),this.vel.set(l.x*22,13.5,l.z*22)}return}const o=t.waveIndex;t.alive=!1,t.mesh.visible=!1,t.laserLine.visible=!1,t.tetherLine&&(t.tetherLine.visible=!1),this.killsTotal++,this.recordContractProgress("chain",this.chain,!0),this.grounded||this.recordContractProgress("air_kills",1),(t.kind==="aegis"||t.kind==="phantom"||t.kind==="prism"||t.kind==="titan")&&this.recordContractProgress("elite_hunt",1),this.addStyle(i?34:t.kind==="titan"?45:t.kind==="prism"||t.kind==="phantom"?34:t.kind==="bomber"?30:t.kind==="sniper"?28:22),this.callbacks.onHitMarker?.(i?"parry":"kill"),t.fortressId===null&&(t.respawnTimer=22),this.sound.playBlinkShatter(this.chain,!0),this.callbacks.onImpactFlash(i||t.kind==="titan"?"gold":t.kind==="prism"?"cyan":"ruby"),this.spawnShards(t.x,t.y,t.z,e,t.kind==="titan"?38:24,t.kind==="titan"?"gold":t.kind==="prism"?"cyan":"ruby"),this.spawnShards(t.x,t.y,t.z,e,12,"obsidian"),this.spawnShockRing(t.x,t.y,t.z,i||t.kind==="titan"?"#fde047":t.kind==="phantom"?"#d946ef":t.kind==="prism"?"#2dd4bf":t.kind==="bomber"?"#ff6a00":"#ff2442",t.kind==="titan"?16:8.5);const{scoreMult:r}=this.getStyleRank(),a=t.kind==="titan"?2400:t.kind==="prism"?1450:t.kind==="phantom"?1300:i?1200:t.kind==="sniper"?1100:t.kind==="bomber"?1e3:800;this.addScoreAndOverdrive(Math.round(a*r),t.kind==="titan"?.55:.26,i||t.kind==="titan"?"gold":"ruby"),t.kind==="bomber"?(this.showBanner("NOVA CHAIN BLAST!","ボマー連鎖爆破 · 周囲の敵を一掃！"),this.triggerAreaBlast(t.x,t.y,t.z,18,"#ff6a00",t.id,!1)):t.kind==="prism"?(this.showBanner("PRISM EMP CHAIN!","支援機撃破 · 周囲の敵に電磁連鎖ダメージ！"),this.triggerAreaBlast(t.x,t.y,t.z,28,"#2dd4bf",t.id,!0)):t.kind==="titan"&&(this.showBanner("TITAN COMMANDER DESTROYED!","巨大戦艦撃墜 · 大規模衝撃波発生！"),this.triggerAreaBlast(t.x,t.y,t.z,22,"#fde047",t.id,!0));for(const l of this.enemyOrbs)!l.dead&&!l.deflected&&l.ownerDroneId===t.id&&(l.dead=!0,this.fxGroup.remove(l.mesh));if(!i){const l=Math.min(40,26+this.getBeaconSpeedBonus()+this.chain*1.1),c=new D(e.x,0,e.z);c.lengthSq()<.01&&c.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),c.normalize(),this.vel.set(c.x*l,Math.max(13,e.y*15+9.5),c.z*l)}if(t.fortressId&&t.fortressId!=="boss_escort"){const l=this.fortresses.find(c=>c.def.id===t.fortressId);l&&!l.liberated&&l.wave===o&&this.handleFortressWaveProgress(l,!1)}}handleFortressWaveProgress(t,e=!1){if(t.liberated||t.spawnedWave===0)return;const n=t.activeDefenders.filter(i=>i.alive).length;if(n>0){e||this.showBanner(`WAVE ${t.wave}/${t.waveTotal} · 撃破`,`${t.def.name} · 残り ${n} 体`);return}if(t.wave<t.waveTotal){const i=t.wave+1;this.spawnFortressWave(t,i,!0),this.sound.playWaveEscalation(),this.callbacks.onImpactFlash("ruby");const o=t.activeDefenders.some(r=>r.kind==="titan");this.showBanner(o?`⚠ WAVE ${i} / ${t.waveTotal} · TITAN COMMANDER出現！`:`WAVE ${i} / ${t.waveTotal} · 増援部隊出現！`,`${t.def.name} · 残 ${t.activeDefenders.length} 体`);return}t.shieldBroken||(t.shieldBroken=!0,t.domeMesh.visible=!1,t.domeWire.visible=!1,this.clearFortressDrones(t),this.sound.playShieldShatter(),this.callbacks.onImpactFlash("cyan"),this.spawnShockRing(t.def.corePos[0],t.def.corePos[1],t.def.corePos[2],"#38bdf8",24),this.spawnShards(t.def.corePos[0],t.def.corePos[1],t.def.corePos[2],new D(0,1,0),36,"ruby"),t.def.beaconId===null?(this.stage1Cleared=!0,t.liberated=!0,this.save.clearedFortresses.includes(t.def.id)||(this.save.clearedFortresses.push(t.def.id),Un(this.save)),this.syncCombatWorldState(),this.onCampaignStageCleared(t.def.jpName,t.def.id)):this.showBanner(`${t.def.jpName} · 障壁破壊！`,"露出した要塞コアへブリンク斬撃を叩き込め！"))}shatterBossWeakpoint(t,e){t.broken||!this.boss.active||this.boss.defeated||(t.broken=!0,t.mesh.visible=!1,this.damageBoss(1,t.x,t.y,t.z,e,!1))}damageBoss(t,e,n,i,o,r){if(!this.boss.active||this.boss.defeated)return;if(this.boss.hp=Math.max(0,this.boss.hp-t),this.chain++,this.chainTimer=5.5,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=1,this.hitstopTimer=.06,this.chromaPulse=.95,this.camShake=.45,this.sound.playParryDeflect(this.chain),this.callbacks.onImpactFlash("gold"),this.spawnShards(e,n,i,o,28,"gold"),this.spawnShockRing(e,n,i,"#fde047",12),this.addScoreAndOverdrive(r?2e3:1200,.35,"gold"),!r){const c=new D(o.x,0,o.z);c.lengthSq()<.01&&c.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),c.normalize(),this.vel.set(c.x*26,Math.max(15.5,o.y*15+10),c.z*26)}if(this.boss.hp<=0){this.clearBossEscorts(),this.boss.defeated=!0,this.boss.active=!1,this.boss.mesh.visible=!1,this.boss.laserLine.visible=!1;for(const h of this.boss.weakpoints)h.mesh.visible=!1;this.spawnShockRing(this.boss.x,this.boss.y,this.boss.z,"#fde047",34),this.spawnShards(this.boss.x,this.boss.y,this.boss.z,new D(0,1,0),54,"gold"),this.sound.playBeaconAwaken(!0);const c=this.beacons.find(h=>h.isCrown);c&&(c.awakened=!0,this.applyBeaconVisual(c),this.save.awakenedBeacons.includes(c.id)||this.save.awakenedBeacons.push(c.id)),this.save.crownCompleted=!0,this.triggerAscensionVictory();return}const a=this.boss.hp<=4?5:this.boss.hp<=9?4:this.boss.hp<=14?3:this.boss.hp<=19?2:1,l=this.boss.weakpoints.filter(c=>!c.broken).length;if(a!==this.boss.phase){this.boss.phase=a;for(const c of this.boss.weakpoints)c.broken=!1,c.mesh.visible=!0;this.spawnBossEscortWave(this.boss.phase),this.spawnShockRing(this.boss.x,this.boss.y,this.boss.z,"#ff2442",20),this.sound.playWaveEscalation(),this.showBanner(`SOLAR SERAPH OMEGA · PHASE ${this.boss.phase} / 5`,"護衛部隊展開 · 弱点破壊＆敵弾パリィで撃破せよ！")}else if(l===0){for(const c of this.boss.weakpoints)c.broken=!1,c.mesh.visible=!0;this.spawnShockRing(this.boss.x,this.boss.y,this.boss.z,"#fde047",16),this.sound.playWaveEscalation(),this.showBanner("SOLAR SERAPH OMEGA · 弱点再展開",`HP ${this.boss.hp} / ${this.boss.maxHp} · 追撃を叩き込め！`)}else r&&this.showBanner("BOSS CRITICAL PARRY!",`SOLAR SERAPH OMEGA · HP ${this.boss.hp} / ${this.boss.maxHp}`)}awakenBeacon(t){const e=this.fortresses.find(o=>o.def.beaconId===t.id);if(e&&!e.liberated&&!e.shieldBroken){if(e.spawnedWave===0&&this.spawnFortressWave(e,1,!1),this.beaconBounceCd<=0){this.beaconBounceCd=1.1,this.vel.y=Math.max(this.vel.y,14),this.airJumpsLeft=this.getMaxAirJumps(),this.sound.playRespawn();const o=e.activeDefenders.filter(r=>r.alive).length;this.showBanner("要塞シールド稼働中！",`WAVE ${e.wave}/${e.waveTotal} · 先に周囲の防衛ドローン（残 ${o} 体）を全滅させよ`)}return}if(t.isCrown&&!t.awakened){const o=this.getFortressesClearedCount();if(o<An){this.beaconBounceCd<=0&&(this.beaconBounceCd=1.4,this.vel.y=Math.max(this.vel.y,16),this.airJumpsLeft=this.getMaxAirJumps(),this.sound.playRespawn(),this.showBanner("頂上クラウン封印中",`残り ${An-o} ステージの空中要塞を制圧せよ`));return}if(this.boss.active&&!this.boss.defeated){this.beaconBounceCd<=0&&(this.beaconBounceCd=1.2,this.vel.y=Math.max(this.vel.y,18),this.airJumpsLeft=this.getMaxAirJumps(),this.sound.playBoostRing(),this.showBanner("最終ボス「SOLAR SERAPH OMEGA」迎撃戦！","黄金の弱点ノード破壊 または 敵弾パリィで撃破せよ"));return}}if(t.awakened){if(this.beaconBounceCd>0)return;this.beaconBounceCd=1.2,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=1,this.vel.y=Math.max(this.vel.y,18),this.sound.playBoostRing(),this.spawnShockRing(t.x,t.y,t.z,"#38bdf8",9);return}t.awakened=!0,this.applyBeaconVisual(t),this.save.awakenedBeacons.includes(t.id)||this.save.awakenedBeacons.push(t.id),e&&!this.save.clearedFortresses.includes(e.def.id)&&this.save.clearedFortresses.push(e.def.id),this.pinnedBeaconId===t.id&&(this.pinnedBeaconId=null),t.isCrown&&(this.save.crownCompleted=!0),this.hp=this.maxHp;const n=dn.find(o=>o.id===t.region);if(n&&(this.checkpointPos.set(n.spawn[0],n.spawn[1],n.spawn[2]),this.checkpointYaw=n.spawnYaw),this.chain++,this.chainTimer=5.5,this.chromaPulse=1,this.camShake=.45,this.addScoreAndOverdrive(t.isCrown?8e3:2500,.55,t.isCrown?"gold":"cyan"),Un(this.save),this.syncCombatWorldState(),this.syncCrownSealVisibility(),this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=1,this.hitstopTimer=.055,this.sound.playBeaconAwaken(t.isCrown),this.callbacks.onImpactFlash(t.isCrown?"gold":"cyan"),this.spawnShards(t.x,t.y,t.z,new D(0,1,0),34,t.isCrown?"gold":"cyan"),this.spawnShockRing(t.x,t.y,t.z,t.isCrown?"#fde047":"#38bdf8",16),this.vel.y=Math.max(this.vel.y,17.5),t.isCrown){this.triggerAscensionVictory();return}if(e){this.onCampaignStageCleared(e.def.jpName,e.def.id);return}const i=this.getFortressesClearedCount();this.showBanner(`BEACON AWAKENED · ${t.name}`,`ステージ制圧 ${i} / ${An} · シールド全回復`),this.emitHud()}triggerAscensionVictory(){this.cancelSkyTrial(!1),this.phase="ASCENDED",this.chronoHeld=!1,this.gliding=!1,this.keys.clear(),this.exitPointerLock(),this.sound.updateContinuous(0,!1,!1,!1,0,!1);const t=Object.values(this.save.trialRecords).filter(i=>i.medal!=="none").length,e=this.score>=16e4||this.save.awakenedBeacons.length>=28?"S":this.score>=75e3||this.save.awakenedBeacons.length>=20?"A":"B",n={playTimeSec:this.save.playTimeSec,score:Math.max(this.score,this.save.bestScore),maxChain:this.save.maxChain,maxSpeedKmh:this.save.maxSpeedKmh,beaconsAwakened:this.save.awakenedBeacons.length,beaconsTotal:this.beacons.length,orbsCollected:this.save.collectedOrbs.length,orbsTotal:this.orbs.length,trialsCleared:t,rank:e};Un(this.save),this.callbacks.onPhaseChange("ASCENDED"),this.callbacks.onAscended(n),this.emitHud()}startSkyTrial(t){this.activeTrial={def:t,gateIndex:1,elapsedSec:0,timeLeftSec:t.timeLimitSec},this.positionActiveTrialGate(),this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=1,this.sound.playBoostRing(),this.callbacks.onImpactFlash("cyan"),this.showBanner(`SKY TRIAL · ${t.name}`,`RING 1 / ${t.gates.length} · GOLD < ${t.goldSec.toFixed(1)}s`)}positionActiveTrialGate(){if(!this.activeTrial){this.trialCheckpointMesh.visible=!1;return}const{def:t,gateIndex:e}=this.activeTrial,[n,i,o]=t.gates[e],r=t.gates[Math.max(0,e-1)];this.trialCheckpointMesh.position.set(n,i,o),this.trialCheckpointMesh.lookAt(r[0],i,r[2]),this.trialCheckpointMesh.visible=!0}cancelSkyTrial(t){this.activeTrial&&(this.activeTrial=null,this.trialCheckpointMesh.visible=!1,this.trialCooldown=2,t&&this.showBanner("SKY TRIAL ENDED","FREE ROAM RESUMED"))}updateSkyTrial(t){this.trialCooldown>0&&(this.trialCooldown=Math.max(0,this.trialCooldown-t));const e=this.pos.y+this.eyeOffset*.65;if(!this.activeTrial){if(this.trialCooldown<=0)for(const l of this.trialStarts){const[c,h,u]=l.trial.gates[0];if(Math.hypot(this.pos.x-c,e-h,this.pos.z-u)<4.6){this.startSkyTrial(l.trial);break}}return}if(this.activeTrial.elapsedSec+=t,this.activeTrial.timeLeftSec-=t,this.activeTrial.timeLeftSec<=0){this.sound.playRespawn(),this.cancelSkyTrial(!0);return}const{def:n,gateIndex:i}=this.activeTrial,[o,r,a]=n.gates[i];if(Math.hypot(this.pos.x-o,e-r,this.pos.z-a)<5.6)if(this.chain++,this.chainTimer=5,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.chronoEnergy=Math.min(1,this.chronoEnergy+.5),this.addScoreAndOverdrive(400,.16),this.spawnShockRing(o,r,a,"#38bdf8",9),this.activeTrial.gateIndex++,this.activeTrial.timeLeftSec=Math.min(n.timeLimitSec,this.activeTrial.timeLeftSec+2.5),this.activeTrial.gateIndex>=n.gates.length){const l=this.activeTrial.elapsedSec,c=l<=n.goldSec?"gold":l<=n.silverSec?"silver":"bronze",h=this.save.trialRecords[n.id];(!h||l<h.bestSec)&&(this.save.trialRecords[n.id]={bestSec:l,medal:c});const u=c==="gold"?3e3:c==="silver"?2e3:1200;this.addScoreAndOverdrive(u,.5),Un(this.save),this.sound.playBeaconAwaken(c==="gold"),this.callbacks.onImpactFlash("gold"),this.showBanner(`${n.name} CLEAR!`,`${c.toUpperCase()} MEDAL · ${l.toFixed(2)}s`),this.activeTrial=null,this.trialCheckpointMesh.visible=!1,this.trialCooldown=3}else this.sound.playOrbPickup(this.activeTrial.gateIndex*2),this.callbacks.onImpactFlash("cyan"),this.positionActiveTrialGate()}spawnShards(t,e,n,i,o,r){const a=r==="ruby"?this.rubyShardMat:r==="gold"?this.goldShardMat:r==="cyan"?this.cyanShardMat:this.obsidianShardMat;for(let l=0;l<o;l++){for(;this.shards.length>=110;){const f=this.shards.shift();f&&this.fxGroup.remove(f.mesh)}const c=new X(this.shardGeo,a),h=.48+Math.random()*1;c.scale.set(h,h*(1.2+Math.random()*.8),h*.5),c.position.set(t+(Math.random()-.5)*1.5,e+(Math.random()-.5)*1.5,n+(Math.random()-.5)*1.5),this.fxGroup.add(c);const u=8+Math.random()*17;this.shards.push({mesh:c,vx:i.x*u*.6+(Math.random()-.5)*u,vy:3.5+Math.random()*12,vz:i.z*u*.6+(Math.random()-.5)*u,rx:(Math.random()-.5)*16,ry:(Math.random()-.5)*16,rz:(Math.random()-.5)*16,life:.75+Math.random()*.55,maxLife:1.3})}}spawnGlassWallShards(t,e){for(let n=0;n<26;n++){for(;this.shards.length>=110;){const a=this.shards.shift();a&&this.fxGroup.remove(a.mesh)}const i=new X(this.glassShardGeo,n%5===0?this.rubyShardMat:this.glassShardMat),o=.68+Math.random()*1.15;i.scale.set(o,o*(.7+Math.random()*.8),1),i.position.set(t.x+(Math.random()-.5)*t.w*.88,t.y+(Math.random()-.5)*t.h*.84,t.z+(Math.random()-.5)*t.d*.88),this.fxGroup.add(i);const r=12+Math.random()*18;this.shards.push({mesh:i,vx:e.x*r+(Math.random()-.5)*11,vy:2+Math.random()*9,vz:e.z*r+(Math.random()-.5)*11,rx:(Math.random()-.5)*14,ry:(Math.random()-.5)*14,rz:(Math.random()-.5)*14,life:.85+Math.random()*.6,maxLife:1.45})}}spawnShockRing(t,e,n,i,o){for(;this.rings.length>=14;){const l=this.rings.shift();l&&(this.fxGroup.remove(l.mesh),l.mesh.material.dispose())}const r=new He({color:i,side:xe,transparent:!0,opacity:.9,depthWrite:!1}),a=new X(this.ringGeo,r);a.position.set(t,e,n),a.lookAt(this.camera.position),a.scale.setScalar(.35),this.fxGroup.add(a),this.rings.push({mesh:a,life:.36,maxLife:.36,maxScale:o})}update(t){this.trackPerformance(t);const e=Number.isFinite(t)?Math.min(.05,Math.max(1e-4,t)):.016;(!Number.isFinite(this.pos.x)||!Number.isFinite(this.pos.y)||!Number.isFinite(this.pos.z)||!Number.isFinite(this.vel.x)||!Number.isFinite(this.vel.y)||!Number.isFinite(this.vel.z))&&(this.pos.copy(this.lastSafePos),this.vel.set(0,0,0),this.warp.active=!1,this.mantle.active=!1),Number.isFinite(this.yaw)||(this.yaw=0),Number.isFinite(this.pitch)||(this.pitch=0),this.elapsed+=e,this.skyMat.uniforms.uTime.value=this.elapsed,this.cloudSeaMat.uniforms.uTime.value=this.elapsed,this.combatAssets&&(this.combatAssets.uTime.value=this.elapsed);for(let u=0;u<this.clouds.length;u++){const f=this.clouds[u];f.position.x+=(3.2+u%3*1.1)*e,f.position.x>4400&&(f.position.x=-4400)}if(this.phase==="TITLE"){this.animateWorldProps(e);const u=this.elapsed*.056;this.camera.position.set(Math.sin(u)*245,92+Math.sin(this.elapsed*.22)*20,Math.cos(u)*245),this.camera.lookAt(0,28,-90),this.sunLight.target.position.set(0,4,-24),this.sunLight.position.set(this.curSunDir.x*150,4+this.curSunDir.y*150,-24+this.curSunDir.z*150),this.skyDome.position.copy(this.camera.position),this.cloudSea.position.set(this.camera.position.x,-72,this.camera.position.z),this.cloudSeaMat.uniforms.uCamPos.value.copy(this.camera.position),this.renderFrame();return}if(this.phase==="PAUSED"||this.phase==="ASCENDED"||this.phase==="GAMEOVER"){this.renderFrame();return}if(this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-e)),this.hurtTimer>0&&(this.hurtTimer=Math.max(0,this.hurtTimer-e)),this.fallImpactTimer>0&&(this.fallImpactTimer=Math.max(0,this.fallImpactTimer-e)),this.hitstopTimer>0){this.hitstopTimer=Math.max(0,this.hitstopTimer-e),this.renderFrame();return}this.overdriveTimer>0&&(this.overdriveTimer=Math.max(0,this.overdriveTimer-e),this.chronoEnergy=1);const n=this.chronoHeld&&this.chronoEnergy>.02&&!this.warp.active;if(n)this.overdriveTimer<=0&&(this.chronoEnergy=Math.max(0,this.chronoEnergy-e*.26),this.chronoEnergy<=.01&&(this.chronoHeld=!1,this.sound.playChronoToggle(!1)));else{const u=this.getActiveMutatorId()==="chrono_storm"?2.2:1;this.chronoEnergy=Math.min(1,this.chronoEnergy+e*(this.grounded?.55:.16)*u)}this.meteorSlamCd>0&&(this.meteorSlamCd=Math.max(0,this.meteorSlamCd-e)),this.activeContract&&this.activeContract.completedTimer>0&&(this.activeContract.completedTimer=Math.max(0,this.activeContract.completedTimer-e),this.activeContract.completedTimer===0&&this.rollNextContract());const i=this.getMaxWaveCharges();if(this.waveCharges<i){this.waveRechargeTimer+=e;const u=this.getWaveRechargeSec();this.waveRechargeTimer>=u&&(this.waveRechargeTimer=0,this.waveCharges=Math.min(i,this.waveCharges+1))}else this.waveRechargeTimer=0;this.stylePoints>0&&(this.stylePoints=Math.max(0,this.stylePoints-e*(this.stylePoints>68?5.8:3.2)));const o=n?.22:1;this.timeScale+=(o-this.timeScale)*Math.min(1,e*16);const r=e*this.timeScale;if(this.save.playTimeSec+=e,this.saveAccum+=e,this.saveAccum>8&&(this.saveAccum=0,Un(this.save)),this.animateWorldProps(r),this.updateShardsAndRings(r),this.bannerTimer>0&&(this.bannerTimer=Math.max(0,this.bannerTimer-e)),this.slashCd>0&&(this.slashCd=Math.max(0,this.slashCd-r)),this.beaconBounceCd>0&&(this.beaconBounceCd=Math.max(0,this.beaconBounceCd-r)),this.slideBoostCd>0&&(this.slideBoostCd=Math.max(0,this.slideBoostCd-r)),this.wallRunBlockTimer>0&&(this.wallRunBlockTimer=Math.max(0,this.wallRunBlockTimer-r)),this.mantleCd>0&&(this.mantleCd=Math.max(0,this.mantleCd-r)),this.chainTimer>0&&(this.chainTimer=Math.max(0,this.chainTimer-r),this.chainTimer===0&&(this.chain=0)),this.keys.has("ArrowLeft")&&(this.yaw+=2.15*e),this.keys.has("ArrowRight")&&(this.yaw-=2.15*e),this.keys.has("ArrowUp")&&(this.pitch=Math.min(1.42,this.pitch+1.5*e)),this.keys.has("ArrowDown")&&(this.pitch=Math.max(-1.42,this.pitch-1.5*e)),this.warp.active)this.mantle.active=!1,this.fallDanger=Math.max(0,this.fallDanger-e*8),this.updateBlinkWarp(e);else if(this.mantle.active){const u=this.pos.x,f=this.pos.z;this.fallDanger=Math.max(0,this.fallDanger-e*8),this.updateLedgeMantle(e),this.checkWorldInteractions(u,f)}else{const u=this.pos.x,f=this.pos.z;this.updatePlayerMovement(r),this.checkWorldInteractions(u,f)}this.updateSkyTrial(e),this.updateDronesAndBoss(r),this.updatePrismWaves(r),this.updateSentinelsAndOrbs(r),this.updateGuidePath(),this.updateRegionAtmosphere(e),this.updateCameraAndViewmodel(e,r,n),this.updateLockOnTarget();const a=this.warp.active?44:Math.hypot(this.vel.x,this.vel.z),l=Math.round(a*3.6),c=Math.max(0,Math.round(this.pos.y));l>=150&&this.recordContractProgress("high_speed",1,!0),l>this.save.maxSpeedKmh&&(this.save.maxSpeedKmh=l),c>this.save.maxAltitudeM&&(this.save.maxAltitudeM=c);const h=this.computeCombatTension();this.sound.updateContinuous(a,this.wallRunSide!==0,this.gliding,n,c,!0,h),this.renderFrame(),this.hudAccum+=e,this.hudAccum>=.033&&(this.hudAccum=0,this.emitHud())}computeStereoPan(t,e){const n=t-this.pos.x,i=e-this.pos.z,o=Math.hypot(n,i);if(o<.01)return 0;const r=Math.cos(this.yaw),a=-Math.sin(this.yaw);return Math.max(-.85,Math.min(.85,(n*r+i*a)/o))}computeCombatTension(){let t=0;this.fallDanger>.05&&(t=Math.max(t,Math.min(.96,.35+this.fallDanger*.65))),this.hp<=1&&(t=Math.max(t,.88)),this.boss&&this.boss.active&&!this.boss.defeated&&Math.hypot(this.pos.x,this.pos.y-230,this.pos.z)<165&&(t=Math.max(t,.94));for(const e of this.fortresses){if(e.liberated)continue;if(Math.hypot(this.pos.x-e.def.corePos[0],this.pos.y-e.def.corePos[1],this.pos.z-e.def.corePos[2])<e.def.engageRadius){t=Math.max(t,e.wave>=4?.9:e.wave>=2?.76:.56);break}}for(const e of this.drones)if(e.alive&&e.aimTimer>0){t=Math.max(t,e.kind==="sniper"?.82:.66);break}return t}updateRegionAtmosphere(t){const e=qu(this.pos.x,this.pos.y,this.pos.z);if(e.id!==this.curRegionId){this.curRegionId=e.id;const o=!this.save.discoveredRegions.includes(e.id);o&&(this.save.discoveredRegions.push(e.id),Un(this.save)),this.sound.playRegionDiscover();const r=this.beacons.filter(c=>c.region===e.id),a=r.filter(c=>c.awakened).length,l=o&&e.id!=="observatory"&&e.id!=="stratosphere"?`NEW REGION DISCOVERED · FAST TRAVEL UNLOCKED · BEACONS ${a} / ${r.length}`:r.length>0?`BEACONS ${a} / ${r.length}`:"CENTRAL SKY SANCTUARY";this.showBanner(e.name,l)}e.theme!==this.curEnvTheme&&this.envMaps[e.theme]&&(this.curEnvTheme=e.theme,this.scene.environment=this.envMaps[e.theme]);const n=this.themePalettes[e.theme],i=Math.min(1,t*1.4);this.curSkyZenith.lerp(n.zenith,i),this.curSkyMid.lerp(n.mid,i),this.curSkyHorizon.lerp(n.horizon,i),this.curFogColor.lerp(n.fogColor,i),this.curSunDir.lerp(n.sunDir,i).normalize(),this.curSunColor.lerp(n.sunColor,i),this.curDirColor.lerp(this.tmpColor.set(n.dirColor),i),this.curHemiSky.lerp(this.tmpColor.set(n.hemiSky),i),this.curHemiGround.lerp(this.tmpColor.set(n.hemiGround),i),this.curCloudShadow.lerp(n.cloudShadow,i),this.sunLight.color.copy(this.curDirColor),this.hemiLight.color.copy(this.curHemiSky),this.hemiLight.groundColor.copy(this.curHemiGround),this.skyFillLight.color.copy(this.curHemiSky),this.skyFillLight.position.set(-this.curSunDir.x*100,48,-this.curSunDir.z*100),this.bounceLight.color.copy(this.curSkyHorizon),this.archRig&&this.archRig.syncAtmosphere(this.curSunDir,this.curSunColor,this.curSkyZenith,this.curSkyHorizon),this.skyMat.uniforms.uZenith.value.copy(this.curSkyZenith),this.skyMat.uniforms.uMid.value.copy(this.curSkyMid),this.skyMat.uniforms.uHorizon.value.copy(this.curSkyHorizon),this.skyMat.uniforms.uSunDir.value.copy(this.curSunDir),this.skyMat.uniforms.uSunColor.value.copy(this.curSunColor),this.cloudSeaMat.uniforms.uSunDir.value.copy(this.curSunDir),this.cloudSeaMat.uniforms.uSunColor.value.copy(this.curSunColor),this.cloudSeaMat.uniforms.uShadow.value.copy(this.curCloudShadow),this.cloudSeaMat.uniforms.uHorizon.value.copy(this.curSkyHorizon),this.mistVeilMat.uniforms.uSunDir.value.copy(this.curSunDir),this.mistVeilMat.uniforms.uSunColor.value.copy(this.curSunColor),this.mistVeilMat.uniforms.uMistColor.value.copy(this.curSkyHorizon),this.atmo.uAtmoSunDir.value.copy(this.curSunDir),this.atmo.uAtmoSunColor.value.copy(this.curSunColor),this.atmo.uAtmoRayleigh.value.copy(this.curFogColor),this.atmo.uAtmoMistColor.value.copy(this.curSkyHorizon),this.scene.fog.color.copy(this.curFogColor)}rayHitsSolid(t,e,n,i,o,r,a=0){const l=i-t,c=o-e,h=r-n;if(Math.hypot(l,c,h)<.001)return null;const f=Math.abs(l)>1e-6?1/l:1e9,d=Math.abs(c)>1e-6?1/c:1e9,g=Math.abs(h)>1e-6?1/h:1e9,v=Math.min(t,i)-a,p=Math.max(t,i)+a,m=Math.min(e,o)-a,x=Math.max(e,o)+a,S=Math.min(n,r)-a,M=Math.max(n,r)+a;let I=null;for(const T of this.boxes){const C=T.w*.5+a,E=T.h*.5+a,b=T.d*.5+a;if(T.x+C<v||T.x-C>p||T.z+b<S||T.z-b>M||T.y+E<m||T.y-E>x)continue;const y=(T.x-C-t)*f,A=(T.x+C-t)*f,N=(T.y-E-e)*d,z=(T.y+E-e)*d,U=(T.z-b-n)*g,O=(T.z+b-n)*g,G=Math.max(Math.min(y,A),Math.min(N,z),Math.min(U,O)),q=Math.min(Math.max(y,A),Math.max(N,z),Math.max(U,O));if(q>=0&&G<=q&&G<=1&&q>=0){const B=Math.max(0,G);(I===null||B<I)&&(I=B)}}return I}clampBlinkEndAgainstSolids(t,e){const n=Ht+.15,i=this.rayHitsSolid(t.x,t.y,t.z,e.x,e.y+.55,e.z,n),o=this.rayHitsSolid(t.x,t.y,t.z,e.x,e.y+1.35,e.z,n);let r=i;if(o!==null&&(r===null||o<r)&&(r=o),r!==null){const a=Math.max(0,r-.15);return new D().lerpVectors(t,e,a)}return e}depenetrateFromSolids(t){for(let e=0;e<3;e++){let n=!1;for(const i of this.boxes){const o=i.w*.5,r=i.h*.5,a=i.d*.5,l=i.x-o,c=i.x+o,h=i.y-r,u=i.y+r,f=i.z-a,d=i.z+a;if(this.pos.x+Ht<=l||this.pos.x-Ht>=c||this.pos.y+t<=h||this.pos.y>=u||this.pos.z+Ht<=f||this.pos.z-Ht>=d)continue;const g=c-(this.pos.x-Ht),v=this.pos.x+Ht-l,p=u-this.pos.y,m=this.pos.y+t-h,x=d-(this.pos.z-Ht),S=this.pos.z+Ht-f,M=g<v?g:-v,I=p<m?p:-m,T=x<S?x:-S,C=Math.abs(M),E=Math.abs(I),b=Math.abs(T);E<=C&&E<=b?(this.pos.y+=I,I>0&&this.vel.y<0&&(this.vel.y=0),I<0&&this.vel.y>0&&(this.vel.y=0)):C<=b?(this.pos.x+=M,(M>0&&this.vel.x<0||M<0&&this.vel.x>0)&&(this.vel.x=0)):(this.pos.z+=T,(T>0&&this.vel.z<0||T<0&&this.vel.z>0)&&(this.vel.z=0)),n=!0}if(!n)break}}canStandUp(){for(const t of this.boxes){const e=t.w*.5;if(this.pos.x+Ht<=t.x-e||this.pos.x-Ht>=t.x+e)continue;const n=t.d*.5;if(this.pos.z+Ht<=t.z-n||this.pos.z-Ht>=t.z+n)continue;const i=t.y-t.h*.5,o=t.y+t.h*.5;if(this.pos.y+Cs>i+.02&&this.pos.y<o-.02)return!1}return!0}updateBlinkWarp(t){const e=this.pos.x,n=this.pos.z;this.warp.t+=t;const i=Math.min(1,this.warp.t/this.warp.dur),o=1-Math.pow(1-i,3);this.pos.lerpVectors(this.warp.startPos,this.warp.endPos,o);const r=this.pos.y+this.eyeOffset*.65,a=Math.min(e,this.pos.x)-1.1,l=Math.max(e,this.pos.x)+1.1,c=Math.min(n,this.pos.z)-1.2,h=Math.max(n,this.pos.z)+1.2;for(const u of this.glassWalls)u.broken||u.x+u.w*.5>=a&&u.x-u.w*.5<=l&&u.z+u.d*.5>=c&&u.z-u.d*.5<=h&&Math.abs(r-u.y)<u.h*.5+2.2&&this.shatterGlassWall(u,this.warp.exitDir);if(i>=1)if(this.warp.active=!1,this.depenetrateFromSolids(Cs),this.warp.targetType==="crystal"){const u=this.crystals.find(f=>f.id===this.warp.targetId);u&&!u.broken&&this.shatterCrystal(u,this.warp.exitDir)}else if(this.warp.targetType==="glass"){const u=this.glassWalls.find(f=>f.id===this.warp.targetId);u&&!u.broken&&this.shatterGlassWall(u,this.warp.exitDir)}else if(this.warp.targetType==="seal"){const u=this.crownSeals.find(f=>f.id===this.warp.targetId);u&&!u.broken&&this.shatterCrownSeal(u,this.warp.exitDir)}else if(this.warp.targetType==="enemy"){const u=this.drones.find(f=>f.id===this.warp.targetId);u&&u.alive&&this.damageDrone(u,this.warp.exitDir,1)}else if(this.warp.targetType==="boss_wp"){const u=this.boss.weakpoints.find(f=>f.id===this.warp.targetId);u&&!u.broken&&this.shatterBossWeakpoint(u,this.warp.exitDir)}else{const u=this.beacons.find(f=>f.id===this.warp.targetId);u&&this.awakenBeacon(u)}}updatePlayerMovement(t){const e=-Math.sin(this.yaw),n=-Math.cos(this.yaw),i=Math.cos(this.yaw),o=-Math.sin(this.yaw);let r=0,a=0;this.keys.has("KeyW")&&(r+=1),this.keys.has("KeyS")&&(r-=1),this.keys.has("KeyD")&&(a+=1),this.keys.has("KeyA")&&(a-=1);let l=e*r+i*a,c=n*r+o*a;const h=Math.hypot(l,c);h>.01&&(l/=h,c/=h);const u=this.keys.has("ControlLeft")||this.keys.has("ControlRight")||this.keys.has("KeyC");u&&this.grounded&&!this.sliding?(this.sliding=!0,this.slideBoostCd<=0&&h>.1&&(this.vel.x+=l*7.5,this.vel.z+=c*7.5,this.slideBoostCd=.85)):!u&&this.sliding&&this.canStandUp()&&(this.sliding=!1);const f=this.sliding?c1:Co;this.eyeOffset+=(f-this.eyeOffset)*Math.min(1,t*16);const d=this.getBeaconSpeedBonus(),g=this.getActiveMutatorId(),v=(this.overdriveTimer>0?1.22:1)*(g==="hyper_speed"?1.22:1),p=g==="low_gravity"?Jc*.62:Jc,m=(16+d)*v,x=this.keys.has("Space");if(this.gliding=!this.meteorSlamming&&!this.grounded&&this.wallRunSide===0&&x&&this.vel.y<-1.2,this.meteorSlamming)this.vel.y=Math.min(this.vel.y-p*1.4*t,-48),this.pos.y<-32&&(this.meteorSlamming=!1);else if(this.wallRunSide!==0){const A=Math.max((20.5+d)*v,Math.hypot(this.vel.x,this.vel.z)),N=e*this.wallRunNormal.x+n*this.wallRunNormal.z,z=e-this.wallRunNormal.x*N,U=n-this.wallRunNormal.z*N,O=Math.hypot(z,U)||1;this.vel.x=z/O*A,this.vel.z=U/O*A,this.vel.y=Math.max(-1.4,this.vel.y-p*.12*t)}else if(this.gliding){const A=this.hasThermalGlide(),N=Math.max((34+d)*v,Math.min(86,Math.hypot(this.vel.x,this.vel.z)+t*11.5)),z=h>.05?l:e,U=h>.05?c:n,O=A?6:4.2;this.vel.x+=(z*N-this.vel.x)*Math.min(1,O*t),this.vel.z+=(U*N-this.vel.z)*Math.min(1,O*t);const q=(g==="thermal_updraft"?2.4:A?-1.4:-2.6)+Math.min(.95,d*.14);this.vel.y+=(q-this.vel.y)*Math.min(1,7.5*t)}else if(this.grounded){const A=this.sliding?1.8:9.2,N=Math.hypot(this.vel.x,this.vel.z);if(h>.01){const z=Math.max(m,N*Math.max(.9,1-t*1.2)),U=this.sliding?18:68;this.vel.x+=(l*z-this.vel.x)*Math.min(1,U*t*.18),this.vel.z+=(c*z-this.vel.z)*Math.min(1,U*t*.18)}else{const z=Math.max(0,1-A*t);this.vel.x*=z,this.vel.z*=z}}else{if(h>.01){const A=Math.hypot(this.vel.x,this.vel.z),N=Math.max(m,A);this.vel.x+=(l*N-this.vel.x)*Math.min(1,3.6*t),this.vel.z+=(c*N-this.vel.z)*Math.min(1,3.6*t)}this.vel.y-=p*t,g==="thermal_updraft"&&this.vel.y<3.5&&(this.vel.y+=4.2*t)}if(this.grounded?(this.coyoteTimer=.15,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0):this.coyoteTimer=Math.max(0,this.coyoteTimer-t),this.jumpBufferTimer>0&&(this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t)),this.jumpBufferTimer>0){if(this.wallRunSide!==0)this.vel.y=13,this.vel.x+=this.wallRunNormal.x*11+e*5,this.vel.z+=this.wallRunNormal.z*11+n*5,this.wallRunSide=0,this.wallRunBlockTimer=.24,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.jumpBufferTimer=0,this.sound.playJump("wall");else if(this.coyoteTimer>0)this.vel.y=12.2,this.grounded=!1,this.coyoteTimer=0,this.jumpBufferTimer=0,this.sound.playJump("ground");else if(this.airJumpsLeft>0){if(this.vel.y=12.4,h>.1){const A=Math.max(m+2,Math.hypot(this.vel.x,this.vel.z));this.vel.x=l*A,this.vel.z=c*A}this.airJumpsLeft--,this.jumpBufferTimer=0,this.sound.playJump("air")}}const S=this.grounded,M=this.vel.y,I=this.sliding?qa:Cs,T=Math.hypot(this.vel.x*t,this.vel.y*t,this.vel.z*t),C=Math.max(1,Math.min(6,Math.ceil(T/.34))),E=t/C;let b=!1;for(let A=0;A<C;A++){if(this.pos.x+=this.vel.x*E,this.resolveHorizontal("x",I,l,c),this.mantle.active||(this.pos.z+=this.vel.z*E,this.resolveHorizontal("z",I,l,c),this.mantle.active))return;const N=this.pos.y;if(this.pos.y+=this.vel.y*E,this.grounded=!1,this.resolveVertical(N,I,l,c),this.mantle.active)return;this.grounded&&(b=!0)}if(this.grounded=b,this.depenetrateFromSolids(I),!this.grounded&&!this.mantle.active&&this.mantleCd<=0&&(h>.08||x)){const A=h>.08?l:e,N=h>.08?c:n;if(this.tryProbeForwardLedgeMantle(A,N))return}if(this.grounded&&this.meteorSlamming){this.executeMeteorSlamImpact();return}this.grounded&&!S&&M<-6&&(this.sound.playLand(-M),this.landDip=Math.min(.11,-M*.0045)),this.detectWallRun(i,o,r);const y=-18;if(!this.grounded&&this.pos.y<y){const A=Math.max(1,y-$t.cloudFloorY);this.fallDanger=Math.max(0,Math.min(1,(y-this.pos.y)/A)),this.fallDanger>.2&&(this.camShake=Math.max(this.camShake,this.fallDanger*.22),this.chromaPulse=Math.max(this.chromaPulse,this.fallDanger*.42)),this.fallDanger>.32&&this.vel.y<-4&&this.sound.playFallWarning(this.fallDanger)}else this.fallDanger=Math.max(0,this.fallDanger-t*5);this.pos.y<$t.cloudFloorY&&this.handleAbyssFall()}resolveSurfaceTopY(t,e,n){let i=n;for(let o=0;o<2;o++)for(const r of this.boxes){const a=r.w*.5,l=r.d*.5;if(t+Ht<=r.x-a||t-Ht>=r.x+a||e+Ht<=r.z-l||e-Ht>=r.z+l)continue;const c=r.y-r.h*.5,h=r.y+r.h*.5;c<=i+.15&&h>i&&h-i<=1.35&&(i=h)}return i}hasStandRoomAt(t,e,n,i=Cs){for(const o of this.boxes){const r=o.w*.5,a=o.d*.5;if(t+Ht<=o.x-r+.02||t-Ht>=o.x+r-.02||n+Ht<=o.z-a+.02||n-Ht>=o.z+a-.02)continue;const l=o.y-o.h*.5,c=o.y+o.h*.5;if(e+i>l+.04&&e+.04<c)return!1}return!0}tryStartLedgeMantle(t,e,n,i=2.65){if(this.mantle.active||this.mantleCd>0)return!1;const o=t.w*.5,r=t.d*.5,a=t.x-o,l=t.x+o,c=t.z-r,h=t.z+r,u=t.y+t.h*.5,f=Math.min(.82,o*.85),d=Math.min(.82,r*.85),g=Math.max(a+f,Math.min(l-f,this.pos.x+e*.65)),v=Math.max(c+d,Math.min(h-d,this.pos.z+n*.65)),p=this.resolveSurfaceTopY(g,v,u),m=p-this.pos.y;if(m<-.15||m>i||!this.hasStandRoomAt(g,p,v,Cs))return!1;if(!this.hasStandRoomAt(this.pos.x,p+.15,this.pos.z,qa)){const C=this.pos.x-(g-this.pos.x)*.25,E=this.pos.z-(v-this.pos.z)*.25;if(!this.hasStandRoomAt(C,p+.15,E,qa))return!1}const x=g-this.pos.x,S=v-this.pos.z,M=Math.hypot(x,S)||1,I=Math.hypot(this.vel.x,this.vel.z),T=Math.max(11.5,Math.min(26,I*.92+3.5));return this.mantle.active=!0,this.mantle.t=0,this.mantle.dur=Math.max(.11,Math.min(.2,.1+Math.max(0,m)*.042)),this.mantle.startPos.copy(this.pos),this.mantle.peakPos.set(this.pos.x+(g-this.pos.x)*.22,p+.34,this.pos.z+(v-this.pos.z)*.22),this.mantle.endPos.set(g,p+.03,v),this.mantle.exitVx=(e!==0||n!==0?e:x/M)*T,this.mantle.exitVz=(e!==0||n!==0?n:S/M)*T,this.sliding=!1,this.gliding=!1,this.wallRunSide=0,this.vel.set(0,0,0),this.landDip=.075,this.sound.playJump("wall"),!0}updateLedgeMantle(t){this.mantle.t+=t;const e=Math.min(1,this.mantle.t/this.mantle.dur),n=1-Math.pow(1-e,2.2),i=1-n;this.pos.set(i*i*this.mantle.startPos.x+2*i*n*this.mantle.peakPos.x+n*n*this.mantle.endPos.x,i*i*this.mantle.startPos.y+2*i*n*this.mantle.peakPos.y+n*n*this.mantle.endPos.y,i*i*this.mantle.startPos.z+2*i*n*this.mantle.peakPos.z+n*n*this.mantle.endPos.z),this.eyeOffset+=(Co-this.eyeOffset)*Math.min(1,t*18),e>=1&&(this.pos.copy(this.mantle.endPos),this.vel.set(this.mantle.exitVx,.8,this.mantle.exitVz),this.mantle.active=!1,this.mantleCd=.14,this.grounded=!0,this.coyoteTimer=.15,this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.lastSafePos.set(this.pos.x,this.pos.y+1.5,this.pos.z))}tryProbeForwardLedgeMantle(t,e){const n=Ht+.62,i=this.pos.x+t*n,o=this.pos.z+e*n;let r=null,a=1/0;for(const l of this.boxes){if(l.kind==="wallrun")continue;const c=l.w*.5,h=l.d*.5;if(i<l.x-c||i>l.x+c||o<l.z-h||o>l.z+h)continue;const f=l.y+l.h*.5-this.pos.y;f>=-.1&&f<=2.65&&f<a&&(a=f,r=l)}return r?this.tryStartLedgeMantle(r,t,e,2.65):!1}resolveHorizontal(t,e,n,i){const r=this.keys.has("Space");for(const a of this.boxes){const l=a.w*.5,c=a.d*.5,h=a.x-l,u=a.x+l,f=a.y-a.h*.5,d=a.y+a.h*.5,g=a.z-c,v=a.z+c;if(this.pos.x+Ht<=h||this.pos.x-Ht>=u||this.pos.y+e<=f+.02||this.pos.y>=d-.02||this.pos.z+Ht<=g||this.pos.z-Ht>=v)continue;const p=this.resolveSurfaceTopY(this.pos.x,this.pos.z,d),m=p-this.pos.y;if(m>0&&m<=.9&&this.hasStandRoomAt(this.pos.x,p,this.pos.z,e)){this.pos.y=p,this.vel.y<0&&(this.vel.y=0);continue}const x=t==="x"&&(n*(a.x-this.pos.x)>.05||this.vel.x*(a.x-this.pos.x)>.5)||t==="z"&&(i*(a.z-this.pos.z)>.05||this.vel.z*(a.z-this.pos.z)>.5),S=!this.grounded||r?2.65:1.35;if(a.kind!=="wallrun"&&m>0&&m<=S&&(x||!this.grounded||r)&&this.tryStartLedgeMantle(a,n,i,S))return;if(t==="x"){if(this.vel.x>0)this.pos.x=h-Ht;else if(this.vel.x<0)this.pos.x=u+Ht;else{const M=Math.abs(this.pos.x-(h-Ht)),I=Math.abs(this.pos.x-(u+Ht));this.pos.x=M<I?h-Ht:u+Ht}this.vel.x=0}else{if(this.vel.z>0)this.pos.z=g-Ht;else if(this.vel.z<0)this.pos.z=v+Ht;else{const M=Math.abs(this.pos.z-(g-Ht)),I=Math.abs(this.pos.z-(v+Ht));this.pos.z=M<I?g-Ht:v+Ht}this.vel.z=0}}}resolveVertical(t,e,n,i){const r=this.vel.y<=0?.045:0;for(const a of this.boxes){const l=a.w*.5,c=a.d*.5;if(this.pos.x+Ht<=a.x-l+.02||this.pos.x-Ht>=a.x+l-.02||this.pos.z+Ht<=a.z-c+.02||this.pos.z-Ht>=a.z+c-.02)continue;const h=a.y-a.h*.5,u=a.y+a.h*.5;if(!(this.pos.y+e<=h||this.pos.y>u+r)){if(this.vel.y<=0&&t>=u-.6)this.pos.y=u,this.vel.y=0,this.grounded=!0,this.gliding=!1,this.wallRunSide=0,Math.abs(this.pos.x-a.x)<=Math.max(0,l-.6)&&Math.abs(this.pos.z-a.z)<=Math.max(0,c-.6)&&this.lastSafePos.set(this.pos.x,u+1.5,this.pos.z);else if(this.vel.y>0&&t+e<=h+.6){const f=this.pos.x+Ht-(a.x-l),d=a.x+l-(this.pos.x-Ht),g=this.pos.z+Ht-(a.z-c),v=a.z+c-(this.pos.z-Ht),p=Math.min(f,d,g,v);if(p<=.85&&u-this.pos.y<=2.75&&a.kind!=="wallrun"&&this.tryStartLedgeMantle(a,n,i,2.75))return;if(p<=.44){let m=this.pos.x,x=this.pos.z;if(p===f?m=a.x-l-Ht-.02:p===d?m=a.x+l+Ht+.02:p===g?x=a.z-c-Ht-.02:x=a.z+c+Ht+.02,this.hasStandRoomAt(m,this.pos.y,x,e)){this.pos.x=m,this.pos.z=x;continue}}this.pos.y=h-e,this.vel.y=0}}}}detectWallRun(t,e,n){if(this.grounded||this.wallRunBlockTimer>0||n<0){this.wallRunSide=0;return}const i=Ht+.78;let o=0;const r=new D;for(const a of this.boxes){if(a.kind!=="wallrun")continue;const l=a.y-a.h*.5,c=a.y+a.h*.5;if(this.pos.y+1.5<l||this.pos.y>c)continue;const h=a.x-a.w*.5,u=a.x+a.w*.5,f=a.z-a.d*.5,d=a.z+a.d*.5;if(a.d>=a.w){if(this.pos.z>f-.6&&this.pos.z<d+.6){if(Math.abs(this.pos.x-u)<i&&this.pos.x>=u-.1){r.set(1,0,0),o=t*1+e*0>0?-1:1;break}if(Math.abs(this.pos.x-h)<i&&this.pos.x<=h+.1){r.set(-1,0,0),o=t*-1+e*0>0?-1:1;break}}}else if(this.pos.x>h-.6&&this.pos.x<u+.6){if(Math.abs(this.pos.z-d)<i&&this.pos.z>=d-.1){r.set(0,0,1),o=t*0+e*1>0?-1:1;break}if(Math.abs(this.pos.z-f)<i&&this.pos.z<=f+.1){r.set(0,0,-1),o=t*0+e*-1>0?-1:1;break}}}o!==0?(this.wallRunSide===0&&(this.vel.y=Math.max(this.vel.y,2.6),this.airJumpsLeft=this.getMaxAirJumps(),this.airSlashLungeReady=!0,this.gliding=!1),this.wallRunSide=o,this.wallRunNormal.copy(r)):this.wallRunSide=0}checkWorldInteractions(t,e){const n=this.pos.y+this.eyeOffset*.65,i=this.getLookForward(this.tmpForward),o=Math.min(t,this.pos.x)-(Ht+.35),r=Math.max(t,this.pos.x)+(Ht+.35),a=Math.min(e,this.pos.z)-(Ht+.35),l=Math.max(e,this.pos.z)+(Ht+.35);for(const c of this.glassWalls)c.broken||c.x+c.w*.5>=o&&c.x-c.w*.5<=r&&Math.abs(n-c.y)<c.h*.5+.85&&c.z+c.d*.5>=a&&c.z-c.d*.5<=l&&this.shatterGlassWall(c,i);for(const c of this.crystals){if(c.broken)continue;const h=c.kind==="boost"?3.8:2.3;Math.hypot(this.pos.x-c.x,n-c.y,this.pos.z-c.z)<h&&this.shatterCrystal(c,i)}for(const c of this.beacons){const h=c.isCrown?5.8:4.2;Math.hypot(this.pos.x-c.x,n-c.y,this.pos.z-c.z)<h&&(c.awakened||this.awakenBeacon(c))}for(const c of this.crownSeals)c.broken||!c.mesh.visible||Math.hypot(this.pos.x-c.x,n-c.y,this.pos.z-c.z)<3.4&&this.shatterCrownSeal(c,i);for(const c of this.drones)c.alive&&Math.hypot(this.pos.x-c.x,n-c.y,this.pos.z-c.z)<2.8&&this.damageDrone(c,i,1);if(this.boss&&this.boss.active&&!this.boss.defeated)for(const c of this.boss.weakpoints)c.broken||!c.mesh.visible||Math.hypot(this.pos.x-c.x,n-c.y,this.pos.z-c.z)<3.5&&this.shatterBossWeakpoint(c,i);for(const c of this.orbs){if(c.collected)continue;Math.hypot(this.pos.x-c.x,n-c.y,this.pos.z-c.z)<4.2&&(c.collected=!0,c.mesh.visible=!1,this.save.collectedOrbs.includes(c.id)||this.save.collectedOrbs.push(c.id),this.chronoEnergy=Math.min(1,this.chronoEnergy+.25),this.addScoreAndOverdrive(150,.11),this.sound.playOrbPickup(this.save.collectedOrbs.length),this.spawnShards(c.x,c.y,c.z,i,6,"cyan"))}}spawnEnemyPlasmaBolt(t,e,n,i,o,r,a,l,c){const h=i-t,u=o-e,f=r-n,d=Math.hypot(h,u,f)||1,g=new X(this.enemyOrbGeo,this.enemyOrbMat);g.scale.setScalar(c?1.4:1.15),g.position.set(t,e,n),this.fxGroup.add(g),this.enemyOrbs.push({x:t,y:e,z:n,vx:h/d*a,vy:u/d*a,vz:f/d*a,life:4.2,deflected:!1,ownerDroneId:l,ownerIsBoss:c,mesh:g})}updateDronesAndBoss(t){const e=this.pos.y+this.eyeOffset*.72;for(const n of this.fortresses)if(n.domeMesh.visible&&(n.domeMat.uniforms.uTime.value=this.elapsed,n.def.shieldRadius>.1&&(n.domeWire.rotation.y+=t*.14)),!n.liberated&&!n.shieldBroken&&n.spawnedWave===0&&Math.hypot(this.pos.x-n.def.corePos[0],this.pos.y-n.def.corePos[1],this.pos.z-n.def.corePos[2])<n.def.engageRadius+150&&this.spawnFortressWave(n,1,!1),n.def.beaconId===null&&!n.liberated&&!this.warp.active&&Math.abs(this.pos.x)<8.4&&this.pos.z<-40.2&&this.pos.z>-45.5&&this.pos.y<11.5&&(this.pos.z=-40,this.vel.z=Math.max(8.5,Math.abs(this.vel.z)*.6),this.beaconBounceCd<=0)){this.beaconBounceCd=1,this.sound.playRespawn();const i=n.activeDefenders.filter(o=>o.alive).length;this.showBanner("北ゲート封鎖中！",`WAVE ${n.wave}/${n.waveTotal} · 先に観測所の敵ドローン（残 ${i} 体）を殲滅せよ`)}for(const n of this.drones)n.buffedByPrism=!1;for(const n of this.drones){if(!n.alive){n.tetherLine&&(n.tetherLine.visible=!1),n.fortressId===null&&n.respawnTimer>0&&(n.respawnTimer-=t,n.respawnTimer<=0&&(n.alive=!0,n.hp=n.maxHp,n.mesh.visible=!0,n.shieldGroup&&(n.shieldGroup.visible=!0)));continue}const i=Math.hypot(this.pos.x-n.x,e-n.y,this.pos.z-n.z);if(n.kind==="prism"){n.angle+=t*.48,n.x=n.anchorX+Math.cos(n.angle)*n.orbitR,n.z=n.anchorZ+Math.sin(n.angle)*n.orbitR,n.y=n.anchorY+Math.sin(this.elapsed*2.2+n.id)*1.4,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.y+=t*1.3,n.ringMesh.rotation.z+=t*2.4,n.laserLine.visible=!1,n.aimTimer=0;let c=null,h=-1;for(const u of this.drones){if(!u.alive||u.id===n.id||u.kind==="prism")continue;const f=Math.hypot(u.x-n.x,u.y-n.y,u.z-n.z);if(f>54)continue;const d=(u.kind==="titan"?100:u.kind==="aegis"?60:u.kind==="phantom"?50:30)-f*.5;d>h&&(h=d,c=u)}c&&n.tetherLine&&n.tetherPosAttr?(c.buffedByPrism=!0,n.tetherTargetId=c.id,n.tetherPosAttr.setXYZ(0,n.x,n.y,n.z),n.tetherPosAttr.setXYZ(1,c.x,c.y,c.z),n.tetherPosAttr.needsUpdate=!0,n.tetherLine.visible=!0):n.tetherLine&&(n.tetherTargetId=null,n.tetherLine.visible=!1);continue}if(n.kind==="phantom"&&(n.warpCd-=t,n.warpCd<=0&&i<88&&n.aimTimer<=0&&(n.warpCd=(2.6+Math.random()*1.2)*n.cadenceMult,this.spawnShockRing(n.x,n.y,n.z,"#d946ef",5.8),n.angle+=(Math.random()>.5?1:-1)*(1.25+Math.random()*.85),n.x=n.anchorX+Math.cos(n.angle)*n.orbitR,n.z=n.anchorZ+Math.sin(n.angle)*n.orbitR,n.y=n.anchorY+(Math.random()-.5)*5,this.spawnShockRing(n.x,n.y,n.z,"#d946ef",6.5),this.sound.playPhaseWarp(this.computeStereoPan(n.x,n.z)))),n.kind==="bomber"){if(i<68&&i>4.2){const h=(this.pos.x-n.x)/i,u=(e+1.2-n.y)/i,f=(this.pos.z-n.z)/i;n.x+=h*6.2*t,n.y+=u*6.2*.65*t,n.z+=f*6.2*t}else n.angle+=t*1.1,n.x=n.anchorX+Math.cos(n.angle)*n.orbitR,n.z=n.anchorZ+Math.sin(n.angle)*n.orbitR,n.y=n.anchorY+Math.sin(this.elapsed*2.5+n.id)*1;if(n.mesh.position.set(n.x,n.y,n.z),n.ringMesh.rotation.z+=t*4.2,n.ringMesh.rotation.x+=t*2.1,i<12){n.chargePulse=Math.min(1,n.chargePulse+t*.72);const c=1+n.chargePulse*.42+Math.sin(this.elapsed*22)*.08*n.chargePulse;n.mesh.scale.setScalar(c),n.aimTimer=.5,i<5.4&&n.chargePulse>=.82&&(n.alive=!1,n.mesh.visible=!1,n.laserLine.visible=!1,this.sound.playHeavyBlast(this.computeStereoPan(n.x,n.z)),this.spawnShockRing(n.x,n.y,n.z,"#ff6a00",12),this.spawnShards(n.x,n.y,n.z,new D(0,1,0),22,"ruby"),this.damagePlayer((this.pos.x-n.x)*3,(this.pos.z-n.z)*3),this.checkFortressWaveAfterLoss(n.fortressId))}else n.chargePulse=Math.max(0,n.chargePulse-t*.8),n.mesh.scale.setScalar(1+n.chargePulse*.3),n.aimTimer=0;n.laserLine.visible=!1;continue}n.angle+=t*(n.kind==="titan"?.34:n.kind==="phantom"?1.28:n.kind==="aegis"?.52:n.kind==="sniper"?.36:.92),n.x=n.anchorX+Math.cos(n.angle)*n.orbitR,n.z=n.anchorZ+Math.sin(n.angle)*n.orbitR,n.y=n.anchorY+Math.sin(this.elapsed*2+n.id)*1.1,n.mesh.position.set(n.x,n.y,n.z),n.ringMesh.rotation.z+=t*(n.kind==="titan"?1.8:2.8),n.shieldGroup&&n.shieldGroup.visible&&(n.shieldGroup.rotation.y+=t*1.8);const o=Math.hypot(this.pos.x-n.x,e-n.y,this.pos.z-n.z);o<120&&n.mesh.lookAt(this.pos.x,e,this.pos.z);const r=n.kind==="sniper"||n.kind==="titan"?118:n.kind==="phantom"?88:74;if(!(o<r&&o>5&&this.rayHitsSolid(n.x,n.y,n.z,this.pos.x,e,this.pos.z,.25)===null)){n.aimTimer=0,n.laserLine.visible=!1;continue}const l=n.buffedByPrism?.72:1;if(n.aimTimer>0){if(n.aimTimer-=t,n.laserPosAttr.setXYZ(0,n.x,n.y,n.z),n.laserPosAttr.setXYZ(1,this.pos.x,e-.15,this.pos.z),n.laserPosAttr.needsUpdate=!0,n.laserLine.visible=!0,n.aimTimer<=0)if(n.laserLine.visible=!1,n.kind==="sniper")n.fireCd=3.2*n.cadenceMult*l,this.spawnEnemyPlasmaBolt(n.x,n.y,n.z,this.pos.x,e,this.pos.z,54,n.id,!1),this.sound.playSentinelFire(this.computeStereoPan(n.x,n.z),"sniper");else if(n.kind==="titan"){n.fireCd=2.65*n.cadenceMult*l;for(const c of[-3.4,0,3.4])this.spawnEnemyPlasmaBolt(n.x,n.y,n.z,this.pos.x+c,e,this.pos.z+c*.4,29,n.id,!1);this.sound.playSentinelFire(this.computeStereoPan(n.x,n.z),"boss")}else if(n.kind==="phantom"){n.fireCd=2.1*n.cadenceMult*l;for(const c of[-1.4,1.4])this.spawnEnemyPlasmaBolt(n.x,n.y,n.z,this.pos.x+c,e,this.pos.z,36,n.id,!1);this.sound.playSentinelFire(this.computeStereoPan(n.x,n.z),"plasma")}else n.fireCd=(n.kind==="aegis"?2.5:2.8)*n.cadenceMult*l,this.spawnEnemyPlasmaBolt(n.x,n.y,n.z,this.pos.x,e,this.pos.z,25,n.id,!1),n.kind==="aegis"&&this.spawnEnemyPlasmaBolt(n.x,n.y+.8,n.z,this.pos.x+1.8,e,this.pos.z,23,n.id,!1),this.sound.playSentinelFire(this.computeStereoPan(n.x,n.z),"plasma")}else n.laserLine.visible=!1,n.fireCd-=t,n.fireCd<=0&&(n.aimTimer=n.kind==="sniper"?1.55:n.kind==="titan"?1.25:n.kind==="phantom"?.82:1.05,this.sound.playEnemyLockWarn(n.kind==="sniper"||n.kind==="titan",this.computeStereoPan(n.x,n.z)))}if(this.boss&&this.boss.active&&!this.boss.defeated){const n=this.boss,i=1+(n.phase-1)*.24;n.angle+=t*.42*i,n.x=Math.cos(n.angle)*28,n.z=Math.sin(n.angle)*28,n.y=236+Math.sin(this.elapsed*1.5)*4.5,n.mesh.position.set(n.x,n.y,n.z),n.haloA.rotation.z+=t*1.3*i,n.haloB.rotation.y-=t*1.1*i,n.wingGroup.rotation.z=Math.sin(this.elapsed*2.2)*.1;const o=Math.hypot(this.pos.x-n.x,e-n.y,this.pos.z-n.z);o<165&&n.mesh.lookAt(this.pos.x,e,this.pos.z);for(const r of n.weakpoints)r.broken||!r.mesh.visible||(r.angle+=t*.65*i,r.x=n.x+Math.cos(r.angle)*r.radius,r.z=n.z+Math.sin(r.angle)*r.radius,r.y=n.y+r.yOffset+Math.sin(this.elapsed*2.6+r.id)*1.2,r.mesh.position.set(r.x,r.y,r.z),r.mesh.rotation.y+=t*2.1);if(o<115)if(n.aimTimer>0){if(n.aimTimer-=t,n.laserPosAttr.setXYZ(0,n.x,n.y,n.z),n.laserPosAttr.setXYZ(1,this.pos.x,e-.15,this.pos.z),n.laserPosAttr.needsUpdate=!0,n.laserLine.visible=!0,n.aimTimer<=0){n.laserLine.visible=!1,n.fireCd=Math.max(1.35,3-n.phase*.32);const r=n.phase>=3?[-6,-3,0,3,6]:[-3.2,0,3.2];for(const a of r)this.spawnEnemyPlasmaBolt(n.x,n.y,n.z,this.pos.x+a,e,this.pos.z+a*.45,25+n.phase*2.2,null,!0);this.sound.playSentinelFire(this.computeStereoPan(n.x,n.z),"boss")}}else n.laserLine.visible=!1,n.fireCd-=t,n.fireCd<=0&&(n.aimTimer=Math.max(.85,1.15-(n.phase-1)*.06),this.sound.playEnemyLockWarn(!0,this.computeStereoPan(n.x,n.z)));else n.aimTimer=0,n.laserLine.visible=!1}}checkFortressWaveAfterLoss(t){if(!t||t==="boss_escort")return;const e=this.fortresses.find(n=>n.def.id===t);!e||e.liberated||this.handleFortressWaveProgress(e,!0)}updatePrismWaves(t){const e=this.prismWaves.slice();for(const n of e){if(!n||n.dead)continue;const i=n.x,o=n.y,r=n.z;n.life-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.mesh.position.set(n.x,n.y,n.z),n.mesh.material.opacity=Math.min(.95,Math.max(0,n.life*1.4));const a=new D(n.vx,n.vy,n.vz);a.lengthSq()<1e-6?a.set(0,0,-1):a.normalize();for(const l of this.drones)if(!(!l.alive||n.hitIds.has(l.id))&&Math.hypot(n.x-l.x,n.y-l.y,n.z-l.z)<=n.radius){n.hitIds.add(l.id);const c=l.alive;this.damageDrone(l,a,n.damage,!0),c&&!l.alive&&this.recordContractProgress("wave_kills",1)}if(this.boss&&this.boss.active&&!this.boss.defeated)for(const l of this.boss.weakpoints)l.broken||!l.mesh.visible||n.hitIds.has(l.id)||Math.hypot(n.x-l.x,n.y-l.y,n.z-l.z)<=n.radius+1&&(n.hitIds.add(l.id),this.shatterBossWeakpoint(l,a));for(const l of this.glassWalls)l.broken||n.hitIds.has(l.id)||Math.hypot(n.x-l.x,n.y-l.y,n.z-l.z)<=n.radius+3&&(n.hitIds.add(l.id),this.shatterGlassWall(l,a));for(const l of this.crystals)l.broken||l.kind==="boost"||n.hitIds.has(l.id)||Math.hypot(n.x-l.x,n.y-l.y,n.z-l.z)<=n.radius+1.2&&(n.hitIds.add(l.id),this.shatterCrystal(l,a));(n.life<=0||this.rayHitsSolid(i,o,r,n.x,n.y,n.z,.25)!==null)&&(n.dead=!0)}for(let n=this.prismWaves.length-1;n>=0;n--){const i=this.prismWaves[n];(!i||i.dead||i.life<=0)&&(i&&(this.fxGroup.remove(i.mesh),i.mesh.material.dispose()),this.prismWaves.splice(n,1))}}updateGuidePath(){if(!this.guidePath)return;if(this.phase!=="PLAYING"){this.guidePath.update(this.pos,this.pos,this.elapsed,!1,"#38bdf8");return}const t=this.getActiveObjectiveTarget();if(!t){this.guidePath.update(this.pos,this.pos,this.elapsed,!1,"#38bdf8");return}const e=new D(this.pos.x,this.pos.y+1.4,this.pos.z),n=new D(t.x,t.y,t.z),i=t.tone==="crown"||t.tone==="seal"?"#fde047":"#38bdf8";this.guidePath.update(e,n,this.elapsed,!0,i)}updateSentinelsAndOrbs(t){const e=this.pos.y+this.eyeOffset*.65;for(const i of this.crystals)i.broken||i.kind!=="sentinel"||Math.hypot(this.pos.x-i.x,e-i.y,this.pos.z-i.z)>82||(i.mesh.lookAt(this.pos.x,e,this.pos.z),i.fireCd-=t,i.fireCd<=0&&(i.fireCd=2.6,this.spawnEnemyPlasmaBolt(i.x,i.y,i.z,this.pos.x,e,this.pos.z,22,null,!1),this.sound.playSentinelFire(this.computeStereoPan(i.x,i.z),"plasma")));const n=this.enemyOrbs.slice();for(const i of n){if(!i||i.dead)continue;const o=i.x,r=i.y,a=i.z;if(i.life-=t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.mesh.position.set(i.x,i.y,i.z),this.rayHitsSolid(o,r,a,i.x,i.y,i.z,.35)!==null){const l=new D(-i.vx,2,-i.vz);l.lengthSq()<1e-6?l.set(0,1,0):l.normalize(),this.spawnShards(i.x,i.y,i.z,l,4,i.deflected?"gold":"ruby"),i.dead=!0,this.fxGroup.remove(i.mesh);continue}if(i.deflected){const l=new D(i.vx,i.vy,i.vz);l.lengthSq()<1e-6?l.set(0,0,-1):l.normalize();let c=!1;for(const h of this.drones)if(h.alive&&Math.hypot(i.x-h.x,i.y-h.y,i.z-h.z)<(h.kind==="titan"?4.8:3.4)){this.damageDrone(h,l,h.kind==="titan"?3:99,!0),c=!0;break}if(!c&&this.boss&&this.boss.active&&!this.boss.defeated&&Math.hypot(i.x-this.boss.x,i.y-this.boss.y,i.z-this.boss.z)<6.8&&(this.damageBoss(2,i.x,i.y,i.z,l,!0),c=!0),c){i.dead=!0,this.fxGroup.remove(i.mesh);continue}}else if(!this.warp.active&&Math.hypot(i.x-this.pos.x,i.y-e,i.z-this.pos.z)<1.15){this.damagePlayer(i.vx,i.vz),i.dead=!0,this.fxGroup.remove(i.mesh);continue}i.life<=0&&(i.dead=!0,this.fxGroup.remove(i.mesh))}for(let i=this.enemyOrbs.length-1;i>=0;i--){const o=this.enemyOrbs[i];(!o||o.dead||o.life<=0)&&(o&&this.fxGroup.remove(o.mesh),this.enemyOrbs.splice(i,1))}}animateWorldProps(t){for(const e of this.wallRunTextures)e.offset.x-=t*.55;for(const e of this.glassWalls)e.broken&&(e.respawnTimer-=t,e.respawnTimer<=0&&(e.broken=!1,e.mesh.visible=!0));for(const e of this.crystals){if(e.broken){e.respawnTimer-=t,e.respawnTimer<=0&&(e.broken=!1,e.mesh.visible=!0);continue}e.phase+=t*2.1,e.y=e.baseY+Math.sin(e.phase)*.35,e.mesh.position.y=e.y,e.kind==="ruby"?(e.mesh.rotation.y+=t*1.4,e.ringA&&(e.ringA.rotation.x+=t*2.2),e.ringB&&(e.ringB.rotation.z-=t*1.8)):e.kind==="sentinel"?(e.ringA&&(e.ringA.rotation.z+=t*2.6),e.ringB&&(e.ringB.rotation.y-=t*2)):(e.ringA&&(e.ringA.rotation.z+=t*1.7),e.ringB&&(e.ringB.rotation.z-=t*2.4))}for(const e of this.beacons)e.ringA.rotation.z+=t*1.1,e.ringA.rotation.y+=t*.7,e.ringB.rotation.x-=t*1.3,e.group.position.y=e.y+Math.sin(this.elapsed*1.8+e.id)*.4;for(const e of this.orbs)e.collected||(e.phase+=t*2.8,e.mesh.position.y=e.baseY+Math.sin(e.phase)*.32,e.mesh.rotation.y+=t*2.4);for(const e of this.trialStarts)e.ring.rotation.z+=t*1.4;this.trialCheckpointMesh.visible&&(this.trialCheckpointRing.rotation.z-=t*2.4);for(const e of this.crownSeals)e.broken||!e.mesh.visible||(e.angle+=t*.42,e.x=Math.cos(e.angle)*e.radius,e.z=Math.sin(e.angle)*e.radius,e.y=e.baseY+Math.sin(this.elapsed*2.2+e.id)*1.1,e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y+=t*1.8);this.archRig&&this.archRig.update(this.elapsed,t)}updateShardsAndRings(t){for(let e=this.shards.length-1;e>=0;e--){const n=this.shards[e];n.life-=t,n.vy-=19*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.mesh.rotation.x+=n.rx*t,n.mesh.rotation.y+=n.ry*t,n.mesh.rotation.z+=n.rz*t,n.life/n.maxLife<.3&&n.mesh.scale.multiplyScalar(.92),n.life<=0&&(this.fxGroup.remove(n.mesh),this.shards.splice(e,1))}for(let e=this.rings.length-1;e>=0;e--){const n=this.rings[e];n.life-=t;const i=1-Math.max(0,n.life/n.maxLife);n.mesh.scale.setScalar(.35+i*n.maxScale),n.mesh.lookAt(this.camera.position),n.mesh.material.opacity=Math.max(0,.9*(1-i)),n.life<=0&&(this.fxGroup.remove(n.mesh),n.mesh.material.dispose(),this.rings.splice(e,1))}for(let e=this.blinkBeams.length-1;e>=0;e--){const n=this.blinkBeams[e];n.life-=t;const i=Math.max(0,n.life/n.maxLife);n.mesh.scale.x=.25+i*1.1,n.mesh.scale.z=.25+i*1.1,n.mesh.material.opacity=i*.78,n.life<=0&&(this.fxGroup.remove(n.mesh),n.mesh.material.dispose(),this.blinkBeams.splice(e,1))}}updateCameraAndViewmodel(t,e,n){const i=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),o=this.wallRunSide!==0?this.wallRunSide*.24:this.gliding?-i*.16:this.sliding?-.09:-i*.036;this.roll+=(o-this.roll)*Math.min(1,t*10),this.chromaPulse>0&&(this.chromaPulse=Math.max(0,this.chromaPulse-t*4.4)),this.camShake>0&&(this.camShake=Math.max(0,this.camShake-t*2.8));const r=this.camShake>.005?(Math.random()-.5)*this.camShake*.18:0,a=this.camShake>.005?(Math.random()-.5)*this.camShake*.18:0;this.camera.position.set(this.pos.x+r,this.pos.y+this.eyeOffset+a,this.pos.z),this.camera.rotation.set(this.pitch+a*.12,this.yaw+r*.12,this.roll,"YXZ"),this.skyDome.position.copy(this.camera.position),this.cloudSea.position.set(this.camera.position.x,-72,this.camera.position.z),this.cloudSeaMat.uniforms.uCamPos.value.copy(this.camera.position);const l=this.warp.active?42:Math.hypot(this.vel.x,this.vel.z),c=this.warp.active?114:n?74:this.gliding?Math.min(106,89+Math.max(0,l-18)*.72):Math.min(108,82+Math.max(0,l-14)*1.05);this.fovCur+=(c-this.fovCur)*Math.min(1,t*12),Math.abs(this.camera.fov-this.fovCur)>.05&&(this.camera.fov=this.fovCur,this.camera.updateProjectionMatrix());const h=Math.round(this.pos.x/2)*2,u=Math.round(this.pos.z/2)*2;this.sunLight.target.position.set(h,this.pos.y,u),this.sunLight.position.set(h+this.curSunDir.x*150,this.pos.y+this.curSunDir.y*150,u+this.curSunDir.z*150),this.grounded&&l>2&&(this.bobPhase+=e*(9.5+l*.24));const f=this.grounded?Math.cos(this.bobPhase*.5)*.016:0,d=this.grounded?Math.abs(Math.sin(this.bobPhase))*.019:0;this.swayX+=(0-this.swayX)*Math.min(1,t*10),this.swayY+=(0-this.swayY)*Math.min(1,t*10),this.landDip+=(0-this.landDip)*Math.min(1,t*11),this.bladeSlashTimer>0&&(this.bladeSlashTimer=Math.max(0,this.bladeSlashTimer-t));const g=this.bladeSlashTimer>0?Math.sin(this.bladeSlashTimer/.25*Math.PI):0,v=this.gliding?.07:0,p=this.wallRunSide*-.18;this.slashArcTimer>0&&(this.slashArcTimer=Math.max(0,this.slashArcTimer-t),this.slashArcMat.uniforms.uProgress.value=1-this.slashArcTimer/.2,this.slashArcTimer<=0&&(this.slashArcMesh.visible=!1));const m=this.slashDir;if(this.viewRoot.position.set(.32+f+this.swayX-g*(m===1?.46:.28)-i*.025,-.25-d-this.landDip-v+this.swayY+g*(m===1?.14:.06),-.46-g*.22-(this.gliding?.05:0)),this.viewRoot.rotation.set(.08-g*.72-v*1.5+this.swayY*1.8,.19+g*(m===1?1.25:-.85)+this.swayX*2.2,-.11+g*(m===1?1.05:-.95)-this.roll*.65+p),this.lockedTarget){const x=this.lockedTarget.info.kind,S=x==="boost"||x==="beacon"?"#fde047":x==="glass"?"#38bdf8":"#ff2442";this.bladeCoreMat.color.set(S),this.bladeCoreMat.emissive.set(S),this.bladeCoreMat.emissiveIntensity=2.4}else this.overdriveTimer>0?(this.bladeCoreMat.color.set("#fef08a"),this.bladeCoreMat.emissive.set("#f59e0b"),this.bladeCoreMat.emissiveIntensity=2.8):this.gliding?(this.bladeCoreMat.color.set("#fde047"),this.bladeCoreMat.emissive.set("#f59e0b"),this.bladeCoreMat.emissiveIntensity=1.9):n?(this.bladeCoreMat.color.set("#a5f3fc"),this.bladeCoreMat.emissive.set("#22d3ee"),this.bladeCoreMat.emissiveIntensity=2):(this.bladeCoreMat.color.set("#38bdf8"),this.bladeCoreMat.emissive.set("#0ea5e9"),this.bladeCoreMat.emissiveIntensity=1.5);if(this.katanaRig){const x=this.bladeSlashTimer>0?2.1:this.overdriveTimer>0?1.65:this.lockedTarget?1.35:.92;this.katanaRig.update(this.elapsed,this.bladeCoreMat.emissive,x)}}updateLockOnTarget(){if(this.warp.active){this.lockedTarget=null;return}this.camera.updateMatrixWorld();const t=this.camera.position,e=this.getLookForward(this.tmpForward);let n=1/0,i=null;const o=this.getEffectiveBlinkDist();for(const a of this.drones){if(!a.alive)continue;const l=a.x-t.x,c=a.y-t.y,h=a.z-t.z,u=Math.hypot(l,c,h);if(u>o+10||u<1.8||(l*e.x+c*e.y+h*e.z)/u<.76||(this.tmpVec.set(a.x,a.y,a.z).project(this.camera),this.tmpVec.z>1))continue;const d=Math.hypot(this.tmpVec.x,this.tmpVec.y);if(d>.29)continue;const g=d*1.5+u*.0028-.08;if(g<n){const v=this.rayHitsSolid(t.x,t.y,t.z,a.x,a.y,a.z,.05);if(v!==null&&v<.92)continue;n=g,i={type:"enemy",id:a.id,worldPos:new D(a.x,a.y,a.z),info:{screenX:(this.tmpVec.x*.5+.5)*100,screenY:(-this.tmpVec.y*.5+.5)*100,dist:Math.round(u),kind:"enemy"}}}}if(this.boss&&this.boss.active&&!this.boss.defeated)for(const a of this.boss.weakpoints){if(a.broken||!a.mesh.visible)continue;const l=a.x-t.x,c=a.y-t.y,h=a.z-t.z,u=Math.hypot(l,c,h);if(u>o+22||u<2.2||(l*e.x+c*e.y+h*e.z)/u<.74||(this.tmpVec.set(a.x,a.y,a.z).project(this.camera),this.tmpVec.z>1))continue;const d=Math.hypot(this.tmpVec.x,this.tmpVec.y);if(d>.31)continue;const g=d*1.4+u*.0025-.1;g<n&&(n=g,i={type:"boss_wp",id:a.id,worldPos:new D(a.x,a.y,a.z),info:{screenX:(this.tmpVec.x*.5+.5)*100,screenY:(-this.tmpVec.y*.5+.5)*100,dist:Math.round(u),kind:"boss"}})}for(const a of this.crystals){if(a.broken)continue;const l=a.x-t.x,c=a.y-t.y,h=a.z-t.z,u=Math.hypot(l,c,h);if(u>o||u<1.8||(l*e.x+c*e.y+h*e.z)/u<.78||(this.tmpVec.set(a.x,a.y,a.z).project(this.camera),this.tmpVec.z>1))continue;const d=Math.hypot(this.tmpVec.x,this.tmpVec.y);if(d>.27)continue;const g=d*1.8+u*.0035;if(g<n){const v=this.rayHitsSolid(t.x,t.y,t.z,a.x,a.y,a.z,.05);if(v!==null&&v<.92)continue;n=g,i={type:"crystal",id:a.id,worldPos:new D(a.x,a.y,a.z),info:{screenX:(this.tmpVec.x*.5+.5)*100,screenY:(-this.tmpVec.y*.5+.5)*100,dist:Math.round(u),kind:a.kind}}}}for(const a of this.crownSeals){if(a.broken||!a.mesh.visible)continue;const l=a.x-t.x,c=a.y-t.y,h=a.z-t.z,u=Math.hypot(l,c,h);if(u>o+14||u<2.2||(l*e.x+c*e.y+h*e.z)/u<.76||(this.tmpVec.set(a.x,a.y,a.z).project(this.camera),this.tmpVec.z>1))continue;const d=Math.hypot(this.tmpVec.x,this.tmpVec.y);if(d>.29)continue;const g=d*1.5+u*.0028-.06;g<n&&(n=g,i={type:"seal",id:a.id,worldPos:new D(a.x,a.y,a.z),info:{screenX:(this.tmpVec.x*.5+.5)*100,screenY:(-this.tmpVec.y*.5+.5)*100,dist:Math.round(u),kind:"beacon"}})}for(const a of this.beacons){const l=a.x-t.x,c=a.y-t.y,h=a.z-t.z,u=Math.hypot(l,c,h);if(u>o+8||u<3||(l*e.x+c*e.y+h*e.z)/u<.8||(this.tmpVec.set(a.x,a.y,a.z).project(this.camera),this.tmpVec.z>1))continue;const d=Math.hypot(this.tmpVec.x,this.tmpVec.y);if(d>.26)continue;const g=d*1.7+u*.003-(a.awakened?0:.04);if(g<n){const v=this.rayHitsSolid(t.x,t.y,t.z,a.x,a.y,a.z,.05);if(v!==null&&v<.92)continue;n=g,i={type:"beacon",id:a.id,worldPos:new D(a.x,a.y,a.z),info:{screenX:(this.tmpVec.x*.5+.5)*100,screenY:(-this.tmpVec.y*.5+.5)*100,dist:Math.round(u),kind:"beacon"}}}}for(const a of this.glassWalls){if(a.broken)continue;const l=a.x-t.x,c=a.y-t.y,h=a.z-t.z,u=Math.hypot(l,c,h);if(u>u1||u<2.2||(l*e.x+c*e.y+h*e.z)/u<.84||(this.tmpVec.set(a.x,a.y,a.z).project(this.camera),this.tmpVec.z>1))continue;const d=Math.hypot(this.tmpVec.x,this.tmpVec.y);if(d>.22)continue;const g=d*1.9+u*.005+.06;if(g<n){const v=this.rayHitsSolid(t.x,t.y,t.z,a.x,a.y,a.z,.05);if(v!==null&&v<.9)continue;n=g,i={type:"glass",id:a.id,worldPos:new D(a.x,a.y,a.z),info:{screenX:(this.tmpVec.x*.5+.5)*100,screenY:(-this.tmpVec.y*.5+.5)*100,dist:Math.round(u),kind:"glass"}}}}this.lockedTarget=i;const r=i?i.id:-1;r!==-1&&r!==this.lastLockId&&this.sound.playLockTick(),this.lastLockId=r}getActiveObjectiveTarget(){if(this.activeTrial){const i=this.activeTrial.def.gates[this.activeTrial.gateIndex];return{x:i[0],y:i[1],z:i[2],label:`RING ${this.activeTrial.gateIndex+1} / ${this.activeTrial.def.gates.length}`,sub:this.activeTrial.def.name,tone:"trial",beaconId:null}}if(this.boss&&this.boss.active&&!this.boss.defeated&&Math.hypot(this.pos.x,this.pos.y-230,this.pos.z)<155){const i=this.boss.weakpoints.filter(o=>!o.broken&&o.mesh.visible);if(i.length>0){let o=i[0],r=1/0;for(const a of i){const l=Math.hypot(a.x-this.pos.x,a.y-this.pos.y,a.z-this.pos.z);l<r&&(r=l,o=a)}return{x:o.x,y:o.y,z:o.z,label:"BOSS WEAKPOINT",sub:"SOLAR SERAPH",tone:"seal",beaconId:null}}}for(const i of this.fortresses){if(i.liberated)continue;if(Math.hypot(this.pos.x-i.def.corePos[0],this.pos.y-i.def.corePos[1],this.pos.z-i.def.corePos[2])<i.def.engageRadius){const r=i.activeDefenders.filter(a=>a.alive);if(r.length>0){let a=r[0],l=1/0;for(const h of r){const u=Math.hypot(h.x-this.pos.x,h.y-this.pos.y,h.z-this.pos.z);u<l&&(l=u,a=h)}const c=a.kind==="titan"?"TITAN COMMANDER":a.kind==="prism"?"PRISM WARDEN":a.kind==="phantom"?"PHANTOM":a.kind==="aegis"?"AEGIS":a.kind==="sniper"?"SNIPER":a.kind==="bomber"?"BOMBER":"STRIKER";return{x:a.x,y:a.y+2.4,z:a.z,label:c,sub:`STAGE ${i.def.stageNum}/20 · W${i.wave}/${i.waveTotal} · 残${r.length}`,tone:"beacon",beaconId:i.def.beaconId}}if(i.def.beaconId!==null)return{x:i.def.corePos[0],y:i.def.corePos[1]+3.5,z:i.def.corePos[2],label:"要塞コアを斬れ！",sub:i.def.name,tone:"crown",beaconId:i.def.beaconId}}}if(this.pinnedBeaconId!==null){const i=this.beacons.find(o=>o.id===this.pinnedBeaconId&&!o.awakened);if(i)return{x:i.x,y:i.y+4.5,z:i.z,label:i.name,sub:i.isCrown?"FINAL BOSS":"PINNED TARGET",tone:i.isCrown?"crown":"beacon",beaconId:i.id};this.pinnedBeaconId=null}if(this.isCrownUnsealed()&&!this.save.crownCompleted){const i=this.beacons.find(o=>o.isCrown)?.id??13;return{x:this.boss.active?this.boss.x:0,y:this.boss.active?this.boss.y:234,z:this.boss.active?this.boss.z:0,label:"FINAL BOSS · SOLAR SERAPH OMEGA",sub:"STAGE 20 / 20 · ALT 225m",tone:"crown",beaconId:i}}const t=this.getNextUnliberatedFortress();if(t)return{x:t.def.corePos[0],y:t.def.corePos[1]+4.5,z:t.def.corePos[2],label:t.def.jpName,sub:`ACT ${t.def.actNum}/4 · STAGE ${t.def.stageNum}/20`,tone:"beacon",beaconId:t.def.beaconId};let e=null,n=1/0;for(const i of this.beacons){if(i.awakened||i.isCrown)continue;const o=Math.hypot(i.x-this.pos.x,i.y-this.pos.y,i.z-this.pos.z);o<n&&(n=o,e=i)}return e?{x:e.x,y:e.y+4.5,z:e.z,label:e.name,sub:"OPTIONAL BEACON",tone:"beacon",beaconId:e.id}:null}computeWaypoint(){if(this.phase!=="PLAYING")return{info:null,targetBeaconId:null};const t=this.getActiveObjectiveTarget();if(!t)return{info:null,targetBeaconId:null};this.camera.updateMatrixWorld();const e=Math.round(Math.hypot(t.x-this.pos.x,t.y-(this.pos.y+this.eyeOffset),t.z-this.pos.z));this.tmpVec.set(t.x,t.y,t.z);const i=this.tmpVec.clone().applyMatrix4(this.camera.matrixWorldInverse).z<-.1;this.tmpVec.project(this.camera);let o=(this.tmpVec.x*.5+.5)*100,r=(-this.tmpVec.y*.5+.5)*100,a=!i||o<6||o>94||r<11||r>86,l=0;if(a){let c=this.tmpVec.x,h=-this.tmpVec.y;i||(c=-c,h=-h);const u=Math.hypot(c,h)||1;c/=u,h/=u,l=Math.atan2(h,c)*180/Math.PI,o=50+c*43,r=50+h*37,o=Math.max(6,Math.min(94,o)),r=Math.max(12,Math.min(85,r))}return{targetBeaconId:t.beaconId,info:{label:t.label,sub:t.sub,dist:e,screenX:o,screenY:r,offScreen:a,angleDeg:l,tone:t.tone}}}emitHud(){const t=this.warp.active?44:Math.hypot(this.vel.x,this.vel.z),e=dn.find(N=>N.id===this.curRegionId)??dn[0],n=-this.yaw,i=(n*180/Math.PI%360+360)%360,{info:o,targetBeaconId:r}=this.computeWaypoint(),a=[];for(const N of this.beacons){const z=N.x-this.pos.x,U=N.z-this.pos.z,O=Math.round(Math.hypot(z,U)),G=Math.atan2(z,-U),q=Math.PI*2,B=((G-n+Math.PI)%q+q)%q-Math.PI;Math.abs(B)<=Math.PI*.52&&a.push({id:N.id,offsetPct:50+B/(Math.PI*.52)*48,dist:O,awakened:N.awakened,isCrown:N.isCrown,isTarget:r===N.id,region:N.region})}const l=this.activeTrial?{active:!0,trialId:this.activeTrial.def.id,name:this.activeTrial.def.name,gateIndex:this.activeTrial.gateIndex,gateTotal:this.activeTrial.def.gates.length,elapsedSec:this.activeTrial.elapsedSec,timeLeftSec:this.activeTrial.timeLeftSec,goldSec:this.activeTrial.def.goldSec}:null,c=this.getNonCrownAwakenedCount(),h=this.crownSeals.filter(N=>!N.broken&&N.mesh.visible).length,u=this.getFortressesClearedCount(),f=this.getNextUnliberatedFortress(),d=f?f.def.stageNum:20,g=f?f.def.actNum:4,v=(g-1)*5+1,p=[];for(let N=v;N<v+5;N++)if(N<=19){const z=this.fortresses.find(U=>U.def.stageNum===N);z&&p.push({region:z.def.region,jpShort:String(N),cleared:z.liberated,active:f?.def.id===z.def.id})}else p.push({region:"stratosphere",jpShort:"20",cleared:this.save.crownCompleted,active:!f&&!this.save.crownCompleted});let m=null;for(const N of this.fortresses){if(N.liberated)continue;if(Math.hypot(this.pos.x-N.def.corePos[0],this.pos.y-N.def.corePos[1],this.pos.z-N.def.corePos[2])<N.def.engageRadius){const U=N.def.waves[Math.max(0,N.wave-1)]?.length??0,O=N.spawnedWave>0?N.activeDefenders.filter(B=>B.alive).length:U,G=N.spawnedWave>0?N.activeDefenders.length:U,q=Rs[N.def.mutator];m={id:N.def.id,stageNum:N.def.stageNum,name:N.def.name,jpName:N.def.jpName,wave:N.wave,waveTotal:N.waveTotal,defendersAlive:O,defendersTotal:G,shieldBroken:N.shieldBroken,liberated:N.liberated,isLockdown:N.def.beaconId===null,mutator:N.def.mutator,mutatorLabel:q.label,mutatorDesc:q.desc};break}}let x=null;this.boss&&this.boss.active&&!this.boss.defeated&&Math.hypot(this.pos.x,this.pos.y-230,this.pos.z)<165&&(x={name:"SOLAR SERAPH OMEGA",hp:this.boss.hp,maxHp:this.boss.maxHp,phase:this.boss.phase,weakpointsLeft:this.boss.weakpoints.filter(N=>!N.broken).length});const S=[];if(this.phase==="PLAYING"){const N=this.pos.y+this.eyeOffset;for(const z of this.drones){if(!z.alive)continue;const U=Math.hypot(z.x-this.pos.x,z.y-N,z.z-this.pos.z);if(U>105||U<2.2||(this.tmpVec.set(z.x,z.y+1.85,z.z),this.tmpVec.clone().applyMatrix4(this.camera.matrixWorldInverse).z>=-.2))continue;this.tmpVec.project(this.camera);const G=(this.tmpVec.x*.5+.5)*100,q=(-this.tmpVec.y*.5+.5)*100;G>=3&&G<=97&&q>=6&&q<=92&&S.push({id:z.id,screenX:G,screenY:q,dist:Math.round(U),kind:z.kind,aiming:z.aimTimer>0,hp:z.hp,maxHp:z.maxHp})}}const M=this.stage1Cleared&&!m&&!x&&!this.save.crownCompleted,I=f?`ACT ${f.def.actNum} · STAGE ${f.def.stageNum}/20 · ${f.def.name} へ高速発射`:"STAGE 20/20 · 最終ボスへ高速発射";let T=`ACT ${g}/4 · STAGE ${d}/20`,C=o?`${o.label} · ${o.dist}m`:"空域を制圧せよ";l?(T=`トライアル · ${l.name}`,C=`リング ${l.gateIndex+1} / ${l.gateTotal} · ${l.elapsedSec.toFixed(1)}s`):x?(T=`STAGE 20/20 · FINAL BOSS P${x.phase}/5`,C=`弱点破壊・パリィ・Q斬撃波で撃破 (HP ${x.hp}/${x.maxHp})`):m?(T=`ACT ${Math.min(4,Math.ceil(m.stageNum/5))}/4 · ST ${m.stageNum}/20 · W${m.wave}/${m.waveTotal}`,C=m.shieldBroken?"障壁破壊！露出したコアを斬り裂け！":`敵部隊を殲滅（残 ${m.defendersAlive} / ${m.defendersTotal} 体）`):this.save.crownCompleted?(T="全20ステージ制覇 · FREE ROAM",C=o?`自由探索：${o.label} · ${o.dist}m`:"全制覇達成！"):this.isCrownUnsealed()?(T="ACT 4/4 · STAGE 20/20 · 頂上決戦",C="Gキーで即突入 → 最終ボス《SOLAR SERAPH OMEGA》を撃破せよ"):o&&(C=`${o.label}（${o.dist}m） · Gで高速発射`);const E=this.getStyleRank(),b=this.getActiveMutatorId(),y=b!=="standard"?{id:b,label:Rs[b].label,desc:Rs[b].desc}:null,A=this.activeContract?{id:this.activeContract.tpl.id,title:this.activeContract.tpl.title,progress:Math.min(this.activeContract.tpl.target,this.activeContract.progress),target:this.activeContract.tpl.target,rewardLabel:this.activeContract.tpl.rewardLabel,completedFlash:this.activeContract.completedTimer>0}:null;this.callbacks.onHudSync({phase:this.phase,regionId:e.id,regionName:e.name,regionAccent:e.accent,altitudeM:Math.max(0,Math.round(this.pos.y)),speedKmh:Math.round(t*3.6),headingDeg:i,chronoRatio:this.chronoEnergy,chronoActive:this.chronoHeld&&this.chronoEnergy>.02&&this.phase==="PLAYING",overdriveRatio:this.overdriveTimer>0?this.overdriveTimer/this.getOverdriveDurationSec():this.overdriveCharge,overdriveActive:this.overdriveTimer>0,gliding:this.gliding,hp:this.hp,maxHp:this.maxHp,hurtFlash:this.hurtTimer>0,fallDanger:this.fallDanger,fallImpactFlash:Math.min(1,this.fallImpactTimer/.78),airJumpsLeft:this.airJumpsLeft,maxAirJumps:this.getMaxAirJumps(),blinkReady:!!this.lockedTarget||this.slashCd<=0,chain:this.chain,score:this.score,parryCount:this.parryCount,killsTotal:this.killsTotal,waveCharges:this.waveCharges,waveMaxCharges:this.getMaxWaveCharges(),waveCooldownRatio:this.waveCharges<this.getMaxWaveCharges()?Math.min(1,this.waveRechargeTimer/this.getWaveRechargeSec()):1,styleRank:E.rank,styleMeter:E.meter,actCurrent:g,actTotal:4,stageCurrent:d,stageTotal:20,evolutionTier:this.getEvolutionTier(),meteorSlamming:this.meteorSlamming,activeContract:A,activeMutator:y,canFastLaunch:M,fastLaunchLabel:I,wallRunSide:this.wallRunSide,pointerLocked:this.pointerLocked,lockTarget:this.lockedTarget?this.lockedTarget.info:null,waypoint:o,missionTitle:T,missionDetail:C,fortressesCleared:u,fortressesTotal:this.fortresses.length,fortressListStatus:p,activeFortress:m,boss:x,enemyMarkers:S,sealsAwakened:c,sealsRequired:An,crownReady:this.isCrownUnsealed(),crownSealsRemaining:h,beaconsAwakened:this.save.awakenedBeacons.length,beaconsTotal:this.beacons.length,orbsCollected:this.save.collectedOrbs.length,orbsTotal:this.orbs.length,crownUnlocked:this.save.crownCompleted,trial:l,compassMarkers:a,playerX:this.pos.x,playerZ:this.pos.z,pinnedBeaconId:this.pinnedBeaconId,bannerText:this.bannerText,bannerSub:this.bannerSub,bannerTimer:this.bannerTimer})}}const Ro=3650;function ih(s){const t=Math.max(0,Math.floor(s)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=t%60,o=r=>String(r).padStart(2,"0");return e>0?`${e}:${o(n)}:${o(i)}`:`${o(n)}:${o(i)}`}function p1(){try{const s=window.location.protocol,t=window.location.hostname;return!/^https?:$/i.test(s)||/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(t)?null:window.location.href.split("?")[0].split("#")[0]}catch{return null}}function Au(s){return`https://x.com/intent/tweet?text=${encodeURIComponent(s)}`}function m1(s){const t=new Set(s.save.awakenedBeacons),e=new Set(s.save.clearedFortresses),n=["🟦","🟩","🟧","🟪"],i=["","","",""];let o=0;for(const a of qo){const l=e.has(a.id)||a.beaconId!==null&&t.has(a.beaconId);l&&o++;const c=Math.max(0,Math.min(3,a.actNum-1));i[c]+=l?n[c]:"⬜"}const r=s.save.crownCompleted;return r&&o++,i[3]+=r?"👑":"⬜",`⚔️ ${i.join(" ")} (${o}/20)`}function g1(s,t,e){const n=t.fortressesCleared+(t.save.crownCompleted?1:0),i=Math.max(t.speedKmh,t.save.maxSpeedKmh),o=Math.max(t.chain,t.save.maxChain),r=Object.values(t.save.stageBestRanks).filter(a=>a.rank==="S").length;return s==="ascension"||t.save.crownCompleted?(e?.rank??"A")==="S"||r>=10?{code:"ACE // OMEGA",titleJp:"蒼穹の太陽斬殺者",stampText:e?.rank??"S",accent:"#fde047"}:{code:"CROWN // CLEAR",titleJp:"全20ステージ天空制覇者",stampText:e?.rank??"A",accent:"#38bdf8"}:s==="gameover"?t.deathReason==="fall"?{code:"ALTITUDE // 0M",titleJp:"雲海墜落シグナルロスト",stampText:"FALLEN",accent:"#ff2442"}:{code:"SHIELD // 0%",titleJp:"天空激戦・装甲大破",stampText:"SHATTER",accent:"#ff2442"}:t.styleRank==="SS"||o>=15?{code:`STYLE // ${t.styleRank}`,titleJp:"光速ブリンクの剣神",stampText:t.styleRank,accent:"#fde047"}:t.parryCount>=5?{code:"PARRY // ACE",titleJp:"弾丸一閃パリィマスター",stampText:t.styleRank,accent:"#38bdf8"}:i>=140?{code:`MACH // ${i}`,titleJp:"音速プリズムランナー",stampText:t.styleRank,accent:"#38bdf8"}:n>=10?{code:`ACT ${t.actCurrent} // VANGUARD`,titleJp:"空中要塞の制圧者",stampText:`S${t.stageCurrent}`,accent:"#c084fc"}:n>=1?{code:`STAGE ${t.stageCurrent} / 20`,titleJp:"蒼天斬撃ランナー",stampText:t.styleRank,accent:"#38bdf8"}:{code:"OPEN SKY // 10KM",titleJp:"ガラス蒼穹の挑戦者",stampText:t.styleRank,accent:"#38bdf8"}}function v1(s,t,e,n,i){s.save(),s.translate(t,e);const o=s.createRadialGradient(n*.5,n*.5,18,n*.5,n*.5,n*.68);o.addColorStop(0,"#122747"),o.addColorStop(1,"#060a14"),s.fillStyle=o,s.fillRect(0,0,n,n),s.strokeStyle="rgba(148, 163, 184, 0.14)",s.lineWidth=1;for(const u of[.12,.24,.36,.46])s.beginPath(),s.arc(n*.5,n*.5,n*u,0,Math.PI*2),s.stroke();s.beginPath(),s.moveTo(n*.5,14),s.lineTo(n*.5,n-14),s.moveTo(14,n*.5),s.lineTo(n-14,n*.5),s.moveTo(32,32),s.lineTo(n-32,n-32),s.moveTo(n-32,32),s.lineTo(32,n-32),s.stroke();const r=u=>n*.5+u/Ro*(n-50),a=u=>n*.5+u/Ro*(n-50);s.fillStyle="rgba(226, 232, 240, 0.62)",s.font='700 12px "Chakra Petch", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("N",n*.5,14),s.fillText("S",n*.5,n-12),s.fillText("W",13,n*.5),s.fillText("E",n-13,n*.5);for(const u of $t.boxes){const f=Math.max(2.2,u.w/Ro*(n-50)),d=Math.max(2.2,u.d/Ro*(n-50));s.fillStyle=u.kind==="wallrun"?"#0ea5e9":u.kind==="gold"?"#f59e0b":u.kind==="accent"?"#475569":"rgba(226, 232, 240, 0.72)",s.fillRect(r(u.x)-f*.5,a(u.z)-d*.5,f,d)}const l=new Set(i.save.awakenedBeacons);for(const u of $t.beacons){const f=r(u.x),d=a(u.z),g=l.has(u.id),v=u.isCrown?6.2:3.9;s.save(),s.translate(f,d),s.rotate(Math.PI*.25),s.fillStyle=u.isCrown?"#fde047":g?"#38bdf8":"#ff2442",s.fillRect(-v,-v,v*2,v*2),s.strokeStyle="#ffffff",s.lineWidth=1.2,s.strokeRect(-v,-v,v*2,v*2),s.restore()}const c=r(i.playerX),h=a(i.playerZ);s.fillStyle="#ffffff",s.strokeStyle="#38bdf8",s.lineWidth=2.6,s.beginPath(),s.arc(c,h,6,0,Math.PI*2),s.fill(),s.stroke(),s.strokeStyle="rgba(56, 189, 248, 0.5)",s.lineWidth=2,s.strokeRect(0,0,n,n),s.fillStyle="rgba(6, 10, 20, 0.86)",s.fillRect(10,10,266,24),s.fillStyle="#7dd3fc",s.font='700 10.5px "Chakra Petch", sans-serif',s.textAlign="left",s.fillText("10,000M SKY CONTINENT // 14 REGIONS",18,22),s.fillStyle="rgba(6, 10, 20, 0.86)",s.fillRect(10,n-32,n-20,22),s.fillStyle="#cbd5e1",s.font='700 10px "Chakra Petch", sans-serif',s.fillText("● YOU    ◆ AWAKENED    ◆ DORMANT    ◆ CROWN",18,n-21),s.restore()}function sh(s,t,e,n,i,o){s.fillStyle="rgba(6, 11, 22, 0.86)",s.strokeStyle="rgba(148, 163, 184, 0.24)",s.lineWidth=1.4,s.fillRect(t,e,n,i),s.strokeRect(t,e,n,i);const r=new Set(o.save.awakenedBeacons),a=new Set(o.save.clearedFortresses),l=o.fortressesCleared+(o.save.crownCompleted?1:0);s.fillStyle="#94a3b8",s.font='700 10.5px "Chakra Petch", "Noto Sans JP", sans-serif',s.textAlign="left",s.textBaseline="middle",s.fillText("4-ACT CAMPAIGN CONQUEST GRID",t+12,e+15),s.fillStyle="#38bdf8",s.textAlign="right",s.fillText(`${l} / 20 STAGES`,t+n-12,e+15);const c=10,h=5,u=12,f=(n-u*2-h*(c-1))/c,d=(i-36-h)/2;for(let g=0;g<20;g++){const v=g%c,p=Math.floor(g/c),m=t+u+v*(f+h),x=e+28+p*(d+h),S=g+1;let M=!1,I="";const T=S===20;if(T)M=o.save.crownCompleted,I=M?"★":"";else{const b=qo[g];b&&(M=a.has(b.id)||b.beaconId!==null&&r.has(b.beaconId),I=o.save.stageBestRanks[b.id]?.rank??"")}const C=S===o.stageCurrent&&!M;s.fillStyle=M?T?"rgba(245, 158, 11, 0.34)":"rgba(14, 165, 233, 0.28)":C?"rgba(255, 36, 66, 0.32)":"rgba(15, 23, 42, 0.85)",s.strokeStyle=M?T?"#fde047":"#38bdf8":C?"#ff2442":"rgba(148, 163, 184, 0.24)",s.lineWidth=1.3,s.fillRect(m,x,f,d),s.strokeRect(m,x,f,d),s.fillStyle=M?T?"#fde047":"#e0f2fe":C?"#ffffff":"#64748b",s.font='700 10px "Chakra Petch", sans-serif',s.textAlign="center",s.textBaseline="middle";const E=I?`S${S}·${I}`:`S${S}`;s.fillText(E,m+f*.5,x+d*.5,f-4)}}function x1(s,t,e,n,i,o,r){s.save(),s.fillStyle="rgba(6, 11, 22, 0.92)",s.strokeStyle=r,s.lineWidth=2.4,s.fillRect(t,e,n,i),s.strokeRect(t,e,n,i),s.fillStyle=r;const a=o.length<=2?38:o.length<=4?22:17;s.font=`italic 700 ${a}px "Chakra Petch", sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(o,t+n*.5,e+i*.5+1,n-10),s.restore()}function wl(s){const{kind:t,visualMode:e,snap:n,liveFrame:i,ascension:o,spoilerSafe:r=!1}=s,a=1200,l=630,c=document.createElement("canvas");c.width=a,c.height=l;const h=c.getContext("2d"),u=g1(t,n,o),f=t==="ascension"?"#fde047":t==="gameover"?"#ff2442":u.accent,d=Math.max(n.speedKmh,n.save.maxSpeedKmh,o?.maxSpeedKmh??0),g=Math.max(n.chain,n.save.maxChain,o?.maxChain??0),v=Math.max(n.score,n.save.bestScore,o?.score??0),p=Object.values(n.save.trialRecords).filter(yt=>yt.medal==="gold").length,m=Object.values(n.save.trialRecords).filter(yt=>yt.medal!=="none").length,x=h.createLinearGradient(0,0,a,l);if(x.addColorStop(0,"#0a1428"),x.addColorStop(.55,"#070d1b"),x.addColorStop(1,"#04070f"),h.fillStyle=x,h.fillRect(0,0,a,l),e==="snapshot"&&i){h.save(),h.globalAlpha=.22,h.drawImage(i,0,0,a,l),h.restore();const yt=h.createLinearGradient(0,0,a,0);yt.addColorStop(0,"rgba(6, 11, 22, 0.72)"),yt.addColorStop(.55,"rgba(6, 11, 22, 0.84)"),yt.addColorStop(1,"rgba(5, 9, 18, 0.96)"),h.fillStyle=yt,h.fillRect(0,0,a,l)}h.strokeStyle="rgba(148, 163, 184, 0.24)",h.lineWidth=2,h.strokeRect(12,12,a-24,l-24),h.fillStyle=f,h.fillRect(12,12,a-24,4),h.fillStyle="rgba(6, 10, 20, 0.9)",h.fillRect(14,16,a-28,46),h.strokeStyle="rgba(148, 163, 184, 0.18)",h.lineWidth=1,h.beginPath(),h.moveTo(14,62),h.lineTo(a-14,62),h.stroke(),h.font='italic 700 25px "Chakra Petch", sans-serif',h.textAlign="left",h.textBaseline="middle",h.fillStyle="#ffffff",h.fillText("GLASS",28,39);const S=h.measureText("GLASS").width;h.fillStyle="#ff2442",h.fillText("BLINK",28+S,39),h.fillStyle="#94a3b8",h.font='700 12px "Chakra Petch", "Noto Sans JP", sans-serif';const M=t==="ascension"?"// SKY ASCENSION VICTORY REPORT":t==="gameover"?n.deathReason==="fall"?"// SIGNAL LOST · ABYSS FALL IMPACT":"// SIGNAL LOST · SHIELD SHATTERED":e==="atlas"?"// 10,000M OPEN SKY CONTINENTAL ATLAS":"// HIGH-VELOCITY KATANA SKY ASSAULT";h.fillText(M,204,40),h.fillStyle=f,h.font='700 13px "Chakra Petch", sans-serif',h.textAlign="right",h.fillText(`ACT ${n.actCurrent}/4 · STAGE ${n.stageCurrent}/20 · ${ih(o?.playTimeSec??n.save.playTimeSec)}`,a-28,39);const T=r&&(n.actCurrent>=3||n.regionId==="stratosphere")?"CLASSIFIED SKY SECTOR":n.regionName;if(e==="atlas")v1(h,28,82,476,n);else{if(h.fillStyle="#060c18",h.fillRect(28,80,684,374),i)h.drawImage(i,28,80,684,374);else{const Vt=h.createLinearGradient(28,80,28,454);Vt.addColorStop(0,"#1358d1"),Vt.addColorStop(.55,"#57befc"),Vt.addColorStop(1,"#fff5e0"),h.fillStyle=Vt,h.fillRect(28,80,684,374),h.fillStyle="rgba(15, 23, 42, 0.72)",h.font='700 20px "Chakra Petch", sans-serif',h.textAlign="center",h.textBaseline="middle",h.fillText("OPEN SKY CONTINENT // 10,000M",28+684*.5,80+374*.5)}const Tt=h.createLinearGradient(28,344,28,454);Tt.addColorStop(0,"rgba(6, 10, 20, 0)"),Tt.addColorStop(1,"rgba(6, 10, 20, 0.88)"),h.fillStyle=Tt,h.fillRect(28,344,684,110),t==="gameover"&&(h.fillStyle="rgba(185, 28, 28, 0.22)",h.fillRect(28,80,684,374)),h.strokeStyle=f,h.lineWidth=2,h.strokeRect(28,80,684,374),h.fillStyle="rgba(6, 10, 20, 0.84)",h.fillRect(40,92,272,28),h.fillStyle=f,h.fillRect(40,92,4,28),h.fillStyle="#f8fafc",h.font='700 12px "Chakra Petch", sans-serif',h.textAlign="left",h.textBaseline="middle",h.fillText(`● LIVE 3D // ${T}`,52,106,250),h.fillStyle="#ffffff",h.font='italic 700 22px "Chakra Petch", sans-serif',h.fillText(`ALT ${n.altitudeM}M  ·  ${n.speedKmh} KM/H`,44,428),h.fillStyle="#fde047",h.font='700 13px "Chakra Petch", sans-serif',h.textAlign="right",h.fillText(`BEACONS ${n.save.awakenedBeacons.length}/${$t.beacons.length}  ·  SHARDS ${n.save.collectedOrbs.length}/${$t.orbs.length}`,696,429),sh(h,28,466,684,92,n)}const C=e==="atlas"?524:730,E=a-C-28,b=80;h.fillStyle="rgba(10, 17, 32, 0.92)",h.strokeStyle=f,h.lineWidth=1.8,h.fillRect(C,b,E,108),h.strokeRect(C,b,E,108),h.fillStyle=f,h.font='700 11.5px "Chakra Petch", sans-serif',h.textAlign="left",h.textBaseline="middle",h.fillText(`CALLSIGN // ${u.code}`,C+16,b+24),h.fillStyle="#ffffff",h.font='900 24px "Noto Sans JP", "Chakra Petch", sans-serif',h.fillText(u.titleJp,C+16,b+58,E-122);const y=t==="ascension"?r?"全20ステージ踏破・天空最終決戦クリア":"FINAL BOSS SOLAR SERAPH OMEGA 撃破！":t==="gameover"?n.deathReason==="fall"?`${T} にて雲海へ墜落…`:`${T} にてシールド喪失…`:`進化段階 TIER ${n.evolutionTier}/4 · 契約達成 ${n.save.contractsCompleted}件`;h.fillStyle=t==="gameover"?"#fda4af":"#94a3b8",h.font='700 12px "Noto Sans JP", "Chakra Petch", sans-serif',h.fillText(y,C+16,b+88,E-122),x1(h,C+E-96,b+14,82,80,u.stampText,f);let A=b+122;e==="atlas"&&(sh(h,C,A,E,102,n),A+=116);const N=[{lbl:t==="ascension"?"FINAL SCORE":"BEST / SCORE",val:v.toLocaleString("en-US"),col:"#fde047"},{lbl:"TOP SPEED",val:`${d} KM/H`,col:"#38bdf8"},{lbl:"MAX CHAIN",val:`×${g}`,col:"#ff4d6d"},{lbl:"PARRY / KILLS",val:`${n.parryCount} / ${n.killsTotal}`,col:"#6ee7b7"},{lbl:"BEACONS",val:`${n.save.awakenedBeacons.length} / ${$t.beacons.length}`,col:"#7dd3fc"},{lbl:e==="atlas"?"SKY TRIALS":"SHARDS",val:e==="atlas"?`${m}/${Jr.length} (🥇${p})`:`${n.save.collectedOrbs.length} / ${$t.orbs.length}`,col:"#c4b5fd"}],z=e==="atlas"?3:2,U=e==="atlas"?2:3,O=10,G=(E-O*(z-1))/z,B=(558-A-O*(U-1))/U;N.forEach((yt,ut)=>{const Et=ut%z,Bt=Math.floor(ut/z),Tt=C+Et*(G+O),Vt=A+Bt*(B+O);h.fillStyle="rgba(10, 17, 32, 0.9)",h.strokeStyle="rgba(148, 163, 184, 0.24)",h.lineWidth=1.4,h.fillRect(Tt,Vt,G,B),h.strokeRect(Tt,Vt,G,B),h.fillStyle=yt.col,h.fillRect(Tt,Vt,3,B),h.fillStyle="#94a3b8",h.font='700 11px "Chakra Petch", sans-serif',h.textAlign="left",h.textBaseline="middle",h.fillText(yt.lbl,Tt+12,Vt+Math.min(26,B*.28),G-20),h.fillStyle=yt.col,h.font=`italic 700 ${e==="atlas"?25:28}px "Chakra Petch", sans-serif`,h.fillText(yt.val,Tt+12,Vt+B*.66,G-20)}),h.fillStyle="rgba(4, 7, 15, 0.96)",h.fillRect(14,l-52,a-28,38),h.strokeStyle="rgba(148, 163, 184, 0.18)",h.beginPath(),h.moveTo(14,l-52),h.lineTo(a-14,l-52),h.stroke(),h.fillStyle="#e2e8f0",h.font='700 12.5px "Chakra Petch", "Noto Sans JP", sans-serif',h.textAlign="left",h.fillText("GLASSBLINK — 10,000M OPEN SKY KATANA FPS // 14 REGIONS · 20 STAGES",28,l-33),h.fillStyle="#38bdf8",h.font='700 14px "Chakra Petch", "Noto Sans JP", sans-serif',h.textAlign="right",h.fillText("#GLASSBLINK  #ブラウザゲーム",a-28,l-33);const K=m1(n),ht=p1(),gt=ht?`
${ht}`:"";let At="";if(t==="ascension"){const yt=r?"最終決戦":"SOLAR SERAPH OMEGA";At=`【GLASSBLINK 全20ステージ制覇 / RANK ${o?.rank??"S"}】${yt}撃破！クリア ${ih(o?.playTimeSec??n.save.playTimeSec)}`}else t==="gameover"?At=n.deathReason==="fall"?`【GLASSBLINK 雲海墜落!!】STAGE ${n.stageCurrent}/20（${T}）で高度喪失…！`:`【GLASSBLINK 激戦大破!!】STAGE ${n.stageCurrent}/20（${T}）でシールド喪失…！`:At=`【GLASSBLINK 戦績記録】ACT ${n.actCurrent}/4 · STAGE ${n.stageCurrent}/20（${T}）`;const xW=q=>{let w=0;q=q.replace(/https?:\/\/\S+/g,()=>(w+=23,"")).replace(/\ufe0f/g,"");for(const y of q){const k=y.codePointAt(0);w+=k<=4351||k>=8192&&k<=8205||k>=8208&&k<=8223||k>=8242&&k<=8247?1:2}return w},xB=[At,`称号：${u.titleJp}（STYLE ${n.styleRank}）`,K,`SCORE ${v.toLocaleString("en-US")} / 最高 ${d}km/h / ×${g} CHAIN / ビーコン ${n.save.awakenedBeacons.length}/${$t.beacons.length}`],xT=[[xB,"#GLASSBLINK #ブラウザゲーム #HIMAKAJIRI"],[xB,"#GLASSBLINK #HIMAKAJIRI"],[xB.filter(q=>q!==K),"#GLASSBLINK #HIMAKAJIRI"]].map(([q,y])=>[...q,y+gt].join("\n")),et=xT.find(q=>xW(q)<=280)||xT[2],mt=t==="ascension"?`glassblink-clear-rank${o?.rank??"S"}.png`:t==="gameover"?`glassblink-${n.deathReason}-stage${n.stageCurrent}.png`:`glassblink-${e}-stage${n.stageCurrent}.png`;return{canvas:c,dataUrl:c.toDataURL("image/png"),filename:mt,tweetText:et,intentUrl:Au(et)}}function oh(s,t){const e=document.createElement("a");e.href=s,e.download=t,document.body.appendChild(e),e.click(),document.body.removeChild(e)}async function ah(s){if(typeof navigator>"u"||!navigator.clipboard||typeof ClipboardItem>"u")return"unsupported";const t=await new Promise(e=>s.toBlob(e,"image/png"));if(!t)return"unsupported";try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{return"unsupported"}}function Cu(){try{if(typeof navigator>"u"||typeof navigator.share!="function"||typeof navigator.canShare!="function")return!1;const s=new File([new Uint8Array(1)],"test.png",{type:"image/png"});return navigator.canShare({files:[s]})}catch{return!1}}async function y1(s,t,e){if(!Cu())return!1;const n=await new Promise(o=>s.toBlob(o,"image/png"));if(!n)return!1;const i=new File([n],t,{type:"image/png"});try{return await navigator.share({title:"GLASSBLINK — OPEN SKY",text:e,files:[i]}),!0}catch{return!1}}const _l=document.getElementById("webgl-canvas"),Ru=document.getElementById("chrono-vignette"),Pu=document.getElementById("overdrive-vignette"),Lu=document.getElementById("glide-wings"),Iu=document.getElementById("speed-lines"),Xo=document.getElementById("fall-danger-overlay"),Du=document.getElementById("fall-impact-overlay"),rh=document.getElementById("flash-overlay"),qr=document.getElementById("enemy-markers-layer"),Zi=document.getElementById("obj-pin"),M1=document.getElementById("obj-arrow"),S1=document.getElementById("obj-lbl"),b1=document.getElementById("obj-dist"),Ji=document.getElementById("combat-boss-bar"),lh=document.getElementById("cb-tag"),ch=document.getElementById("cb-name"),hh=document.getElementById("cb-stat"),uh=document.getElementById("cb-fill"),Kr=document.getElementById("trial-hud"),w1=document.getElementById("th-name"),_1=document.getElementById("th-gates"),T1=document.getElementById("th-time"),E1=document.getElementById("th-left"),Qi=document.getElementById("lock-reticle"),A1=document.getElementById("lock-dist"),jr=document.getElementById("crosshair"),dh=document.getElementById("hit-marker"),Gs=document.getElementById("fast-launch-pill"),C1=document.getElementById("fast-launch-lbl"),Nu=document.getElementById("lock-hint"),fh=document.getElementById("world-banner"),R1=document.getElementById("wb-title"),P1=document.getElementById("wb-sub"),L1=document.getElementById("hud-top"),I1=document.getElementById("hud-bottom"),D1=document.getElementById("hud-region-card"),N1=document.getElementById("hud-region-name"),k1=document.getElementById("hud-alt"),z1=document.getElementById("hud-beacons"),U1=document.getElementById("hud-orbs"),F1=document.getElementById("hud-objective-card"),B1=document.getElementById("hud-obj-kicker"),O1=document.getElementById("hud-fort-pips"),G1=document.getElementById("hud-obj-line"),ja=document.getElementById("hud-contract-row"),H1=document.getElementById("hc-tag"),V1=document.getElementById("hc-title"),W1=document.getElementById("hc-prog"),Za=document.getElementById("hud-mutator-pill"),Y1=document.getElementById("hm-label"),X1=document.getElementById("hm-desc"),$1=document.getElementById("compass-ticks"),q1=document.getElementById("compass-markers"),K1=document.getElementById("hud-speed"),ph=document.getElementById("speed-readout"),j1=document.getElementById("glide-tag"),mh=document.getElementById("shield-lbl"),gh=document.getElementById("hp-cells"),vh=document.getElementById("wave-cells"),Z1=document.getElementById("wave-cd-fill"),J1=document.getElementById("chrono-fill"),xh=document.getElementById("od-lbl"),yh=document.getElementById("od-fill"),Q1=document.getElementById("pip-jump1"),Mh=document.getElementById("pip-jump2"),tx=document.getElementById("pip-blink"),ex=document.getElementById("style-card"),nx=document.getElementById("style-rank"),ix=document.getElementById("style-fill"),sx=document.getElementById("hud-score"),Po=document.getElementById("score-pop-feed"),vi=document.getElementById("chain-card"),ox=document.getElementById("hud-chain"),Sh=document.getElementById("btn-hud-map"),bh=document.getElementById("btn-hud-share"),wh=document.getElementById("btn-hud-home"),Zr=document.getElementById("btn-hud-mute"),ax=document.getElementById("title-overlay"),ku=document.getElementById("btn-title-mute"),rx=document.getElementById("btn-play"),lx=document.getElementById("btn-play-main"),cx=document.getElementById("btn-play-sub"),hx=document.getElementById("btn-world-map"),ux=document.getElementById("btn-title-share"),dx=document.getElementById("btn-map-sub"),fx=document.getElementById("title-records"),Ee=document.getElementById("modal-backdrop"),qt=new Yu;let jn=!1,Nn=!1,Kn=!1,_h=0,Th=0,gn=null,Ja=0,Eh=0,Ah=0;const $o=()=>{qt.unlock(),window.removeEventListener("pointerdown",$o),window.removeEventListener("keydown",$o)};window.addEventListener("pointerdown",$o,{passive:!0});window.addEventListener("keydown",$o,{passive:!0});document.addEventListener("visibilitychange",()=>qt.setBackgroundPaused(document.hidden));const Rt=new f1(_l,qt,{onPhaseChange:s=>vx(s),onHudSync:s=>Mx(s),onImpactFlash:s=>gx(s),onAscended:s=>Sx(s),onScorePop:(s,t)=>mx(s,t),onHitMarker:s=>px(s)});Rt.initTitleDemo();function px(s){window.clearTimeout(Th),dh.className=`hit-marker active ${s}`,Th=window.setTimeout(()=>{dh.className="hit-marker"},s==="parry"?240:170)}function mx(s,t){if(!Po||s===0)return;for(;Po.childElementCount>=4;)Po.firstElementChild?.remove();const e=document.createElement("div");e.className=`score-pop ${t}`,e.textContent=s>0?`+${s.toLocaleString()}`:`-${Math.abs(s).toLocaleString()}`,Po.appendChild(e),window.setTimeout(()=>e.remove(),920)}function gx(s){window.clearTimeout(_h),rh.className=`flash-overlay ${s}`,_h=window.setTimeout(()=>{rh.className="flash-overlay"},s==="fall"?320:150)}function Tl(){const s=Rt.save,t=$t.beacons.length,e=$t.orbs.length,n=Rt.getFortressesClearedCount()+(s.crownCompleted?1:0);lx.textContent=n>0||s.awakenedBeacons.length>0?"CONTINUE CAMPAIGN":"START CAMPAIGN",cx.textContent=s.crownCompleted?"ALL 20 STAGES CLEAR · FREE ROAM":`ACT I–IV // 20-STAGE SKY CAMPAIGN (${n}/20)`,dx.textContent=`${s.awakenedBeacons.length} / ${t} BEACONS`,fx.textContent=`STAGES ${n} / 20 · BEACONS ${s.awakenedBeacons.length} / ${t} · SHARDS ${s.collectedOrbs.length} / ${e} · BEST ${s.bestScore.toLocaleString()}`,ku.textContent=qt.muted?"SFX: OFF":"SFX: ON",Zr.textContent=qt.muted?"SFX OFF":"SFX ON"}function Ze(){jn=!1,Nn=!1,Ee.classList.remove("open")}function vx(s){const t=s==="TITLE",e=s==="PLAYING",n=e||s==="PAUSED";ax.classList.toggle("hidden",!t),L1.style.display=n?"flex":"none",I1.style.display=n?"flex":"none",jr.style.display=e?"block":"none",e||(Qi.style.display="none",Nu.style.display="none",Gs.style.display="none",Zi.style.display="none",Kr.style.display="none",Ji.style.display="none",qr.innerHTML="",Ru.classList.remove("active"),Pu.classList.remove("active"),Lu.classList.remove("active"),Iu.style.opacity="0",Xo.style.opacity="0",Xo.classList.remove("warn"),Du.style.opacity="0"),Tl(),t||e?Ze():s==="PAUSED"?!jn&&!Nn&&zu():s==="GAMEOVER"&&bx()}const xx=[[0,"N",!0],[45,"NE",!1],[90,"E",!0],[135,"SE",!1],[180,"S",!0],[225,"SW",!1],[270,"W",!0],[315,"NW",!1]];function yx(s){let t="";const e=Number.isFinite(s.headingDeg)?s.headingDeg:0;for(const[o,r,a]of xx){const l=((o-e+180)%360+360)%360-180;if(Math.abs(l)<=95){const c=50+l/95*48;t+=`<span class="c-dir${a?" major":""}" style="left:${c.toFixed(1)}%">${r}</span>`}}$1.innerHTML=t;const n=[...s.compassMarkers].sort((o,r)=>o.isTarget?-1:r.isTarget?1:o.dist-r.dist),i=[];q1.innerHTML=n.map(o=>{const r=`c-mark${o.awakened?" awakened":""}${o.isCrown?" crown":""}${o.isTarget?" target":""}`,a=i.every(l=>Math.abs(l-o.offsetPct)>13);return a&&i.push(o.offsetPct),`<span class="${r}" style="left:${o.offsetPct.toFixed(1)}%"><i></i>${a?`${o.dist}m`:""}</span>`}).join("")}function Mx(s){if(gn=s,s.phase==="TITLE")return;D1.style.setProperty("--reg",s.regionAccent),N1.textContent=s.regionName,k1.textContent=`ALT ${s.altitudeM}m`,z1.textContent=`${s.beaconsAwakened} / ${s.beaconsTotal}`,U1.textContent=`${s.orbsCollected} / ${s.orbsTotal}`;const t=O1.querySelectorAll("i");if(s.fortressListStatus.forEach((a,l)=>{const c=t[l];c&&(c.textContent=a.jpShort,c.classList.toggle("lit",a.cleared),c.classList.toggle("cur",a.active))}),F1.className=`hud-objective-card${s.trial?" trial":s.boss||s.crownReady||s.crownUnlocked?" crown":s.activeFortress?" combat":""}`,B1.textContent=s.missionTitle,G1.textContent=s.missionDetail,s.phase==="PLAYING"&&s.activeContract?(ja.style.display="flex",ja.classList.toggle("done",s.activeContract.completedFlash),H1.textContent=s.activeContract.completedFlash?"CLEAR!":"BONUS",V1.textContent=s.activeContract.completedFlash?s.activeContract.rewardLabel:s.activeContract.title,W1.textContent=s.activeContract.completedFlash?"✓":`${s.activeContract.progress}/${s.activeContract.target}`):ja.style.display="none",s.phase==="PLAYING"&&s.activeMutator?(Za.style.display="flex",Za.className=`hud-mutator-pill mut-${s.activeMutator.id}`,Y1.textContent=s.activeMutator.label,X1.textContent=s.activeMutator.desc):Za.style.display="none",s.phase==="PLAYING"&&s.canFastLaunch&&!s.trial?(Gs.style.display="inline-flex",C1.textContent=s.fastLaunchLabel):Gs.style.display="none",s.phase==="PLAYING"&&s.boss)Ji.style.display="block",Ji.className="combat-boss-bar boss",lh.textContent=`STAGE 20 / 20 · FINAL BOSS PHASE ${s.boss.phase} / 5`,ch.textContent=s.boss.name,hh.textContent=`HP ${s.boss.hp} / ${s.boss.maxHp}`,uh.style.width=`${Math.round(s.boss.hp/s.boss.maxHp*100)}%`;else if(s.phase==="PLAYING"&&s.activeFortress&&!s.trial){Ji.style.display="block",Ji.className=`combat-boss-bar${s.activeFortress.shieldBroken?" exposed":""}`;const a=Math.min(4,Math.ceil(s.activeFortress.stageNum/5));lh.textContent=s.activeFortress.shieldBroken?"SHIELD SHATTERED":s.activeFortress.isLockdown?`STAGE 1 LOCKDOWN · WAVE ${s.activeFortress.wave}/${s.activeFortress.waveTotal}`:`ACT ${a} · STAGE ${s.activeFortress.stageNum}/20 · WAVE ${s.activeFortress.wave}/${s.activeFortress.waveTotal}`,ch.textContent=s.activeFortress.name,hh.textContent=s.activeFortress.shieldBroken?"コアを斬り裂け！":`敵 残 ${s.activeFortress.defendersAlive} / ${s.activeFortress.defendersTotal}`;const l=s.activeFortress.shieldBroken?100:Math.round(s.activeFortress.defendersAlive/Math.max(1,s.activeFortress.defendersTotal)*100);uh.style.width=`${l}%`}else Ji.style.display="none";s.phase==="PLAYING"&&s.enemyMarkers.length>0?qr.innerHTML=s.enemyMarkers.map(a=>{const l=a.aiming?a.kind==="sniper"?"SNIPE!":a.kind==="titan"?"SIEGE!":a.kind==="bomber"?"BLAST!":"LOCK!":a.kind==="titan"?`TITAN ${a.dist}m`:a.kind==="prism"?`PRM ${a.dist}m`:a.kind==="phantom"?`PHM ${a.dist}m`:a.kind==="sniper"?`SNP ${a.dist}m`:a.kind==="bomber"?`BMB ${a.dist}m`:a.kind==="aegis"?`AEG ${a.dist}m`:`${a.dist}m`;return`<div class="enemy-marker ${a.kind}${a.aiming?" aiming":""}" style="left:${a.screenX.toFixed(1)}%;top:${a.screenY.toFixed(1)}%"><i></i><span>${l}</span></div>`}).join(""):qr.innerHTML="",s.phase==="PLAYING"&&s.trial?(Kr.style.display="flex",w1.textContent=s.trial.name,_1.textContent=`RING ${s.trial.gateIndex+1} / ${s.trial.gateTotal}`,T1.textContent=`${s.trial.elapsedSec.toFixed(1)}s`,E1.textContent=`LEFT ${Math.max(0,s.trial.timeLeftSec).toFixed(0)}s`):Kr.style.display="none",Eh!==s.maxHp&&(Eh=s.maxHp,gh.innerHTML=Array.from({length:s.maxHp},()=>"<i></i>").join("")),gh.querySelectorAll("i").forEach((a,l)=>{a.classList.toggle("on",l<s.hp),a.classList.toggle("crit",s.hp===1&&l===0)}),mh.classList.toggle("crit",s.hp===1),mh.textContent=s.hp===1?"CRITICAL":`SHIELD ${s.hp}/${s.maxHp}`,Ah!==s.waveMaxCharges&&(Ah=s.waveMaxCharges,vh.innerHTML=Array.from({length:s.waveMaxCharges},()=>"<i></i>").join("")),vh.querySelectorAll("i").forEach((a,l)=>a.classList.toggle("on",l<s.waveCharges)),Z1.style.width=`${Math.round(s.waveCooldownRatio*100)}%`,nx.textContent=s.styleRank,ex.className=`style-card rank-${s.styleRank.toLowerCase()}`,ix.style.width=`${Math.round(s.styleMeter*100)}%`,s.phase==="PLAYING"&&s.waypoint?(Zi.style.display="flex",Zi.style.left=`${s.waypoint.screenX.toFixed(1)}%`,Zi.style.top=`${s.waypoint.screenY.toFixed(1)}%`,Zi.className=`obj-pin ${s.waypoint.tone}${s.waypoint.offScreen?" offscreen":""}`,S1.textContent=s.waypoint.label,b1.textContent=`${s.waypoint.dist}m`,s.waypoint.offScreen&&(M1.style.transform=`rotate(${s.waypoint.angleDeg.toFixed(1)}deg)`)):Zi.style.display="none",yx(s),K1.textContent=String(s.speedKmh),ph.classList.toggle("fast",s.speedKmh>=85&&s.speedKmh<120),ph.classList.toggle("supersonic",s.speedKmh>=120),j1.classList.toggle("on",s.gliding),Lu.classList.toggle("active",s.gliding),J1.style.width=`${Math.round(s.chronoRatio*100)}%`,yh.style.width=`${Math.round(s.overdriveRatio*100)}%`,yh.classList.toggle("active",s.overdriveActive),xh.classList.toggle("active",s.overdriveActive),xh.textContent=s.overdriveActive?"OVERDRIVE!":"OVERDRIVE",Pu.classList.toggle("active",s.overdriveActive),Q1.classList.toggle("on",s.airJumpsLeft>=1),Mh.style.display=s.maxAirJumps>=2?"inline-block":"none",Mh.classList.toggle("on",s.airJumpsLeft>=2),tx.classList.toggle("on",s.blinkReady),sx.textContent=s.score.toLocaleString(),Ru.classList.toggle("active",s.chronoActive);const i=s.meteorSlamming?.92:s.speedKmh>75?Math.min(.82,(s.speedKmh-75)/60):0;Iu.style.opacity=String(i);const o=s.phase==="PLAYING"?Math.max(0,Math.min(1,s.fallDanger)):0;Xo.style.opacity=o>.01?String(Math.min(1,.25+o*.85)):"0",Xo.classList.toggle("warn",o>=.16);const r=s.phase==="PLAYING"?Math.max(0,Math.min(1,s.fallImpactFlash)):0;Du.style.opacity=r>.01?String(Math.min(1,r*1.15)):"0",s.chain>=2?(vi.classList.add("show"),vi.classList.toggle("tier-high",s.chain>=6),vi.classList.toggle("tier-mid",s.chain>=3&&s.chain<6),s.chain!==Ja&&(vi.classList.remove("pop"),vi.offsetWidth,vi.classList.add("pop"),Ja=s.chain),ox.textContent=`×${s.chain}`):(vi.classList.remove("show","tier-mid","tier-high","pop"),Ja=0),s.bannerTimer>0&&s.bannerText?(R1.textContent=s.bannerText,P1.textContent=s.bannerSub,fh.classList.add("show")):fh.classList.remove("show"),Nu.style.display=s.phase==="PLAYING"&&!s.pointerLocked&&!s.trial&&!s.activeFortress&&!s.boss?"block":"none",s.phase==="PLAYING"&&s.lockTarget?(Qi.style.display="block",Qi.style.left=`${s.lockTarget.screenX}%`,Qi.style.top=`${s.lockTarget.screenY}%`,Qi.className=`lock-reticle ${s.lockTarget.kind}`,A1.textContent=`${s.lockTarget.dist}m`,jr.classList.add("locked")):(Qi.style.display="none",jr.classList.remove("locked"))}const ns=3650;function Ch(s){const t=s.getContext("2d");if(!t)return;const e=s.width,n=s.height;t.clearRect(0,0,e,n);const i=t.createRadialGradient(e*.5,n*.5,20,e*.5,n*.5,e*.65);i.addColorStop(0,"#10213b"),i.addColorStop(1,"#060a14"),t.fillStyle=i,t.fillRect(0,0,e,n),t.strokeStyle="rgba(148, 163, 184, 0.1)",t.lineWidth=1;for(const f of[52,104,156,202])t.beginPath(),t.arc(e*.5,n*.5,f,0,Math.PI*2),t.stroke();t.beginPath(),t.moveTo(e*.5,14),t.lineTo(e*.5,n-14),t.moveTo(14,n*.5),t.lineTo(e-14,n*.5),t.moveTo(34,34),t.lineTo(e-34,n-34),t.moveTo(e-34,34),t.lineTo(34,n-34),t.stroke();const o=f=>e*.5+f/ns*(e-50),r=f=>n*.5+f/ns*(n-50);t.fillStyle="rgba(226, 232, 240, 0.58)",t.font='700 11px "Chakra Petch", sans-serif',t.textAlign="center",t.fillText("N",e*.5,16),t.fillText("S",e*.5,n-7),t.fillText("W",14,n*.5+4),t.fillText("E",e-14,n*.5+4),t.fillStyle="rgba(148, 163, 184, 0.5)",t.font='700 9.5px "Chakra Petch", sans-serif';const a=148;t.fillText("NW",e*.5-a,n*.5-a),t.fillText("NE",e*.5+a,n*.5-a),t.fillText("SW",e*.5-a,n*.5+a+6),t.fillText("SE",e*.5+a,n*.5+a+6);for(const f of $t.boxes){const d=Math.max(2.2,f.w/ns*(e-50)),g=Math.max(2.2,f.d/ns*(n-50));t.fillStyle=f.kind==="wallrun"?"#0ea5e9":f.kind==="gold"?"#f59e0b":f.kind==="accent"?"#475569":"rgba(226, 232, 240, 0.72)",t.fillRect(o(f.x)-d*.5,r(f.z)-g*.5,d,g)}const l=new Set(Rt.save.awakenedBeacons),c=gn?.pinnedBeaconId??null;for(const f of $t.beacons){const d=o(f.x),g=r(f.z),v=l.has(f.id),p=f.isCrown?6:3.8;c===f.id&&(t.strokeStyle="#38bdf8",t.lineWidth=2,t.beginPath(),t.arc(d,g,p+6,0,Math.PI*2),t.stroke()),t.save(),t.translate(d,g),t.rotate(Math.PI*.25),t.fillStyle=f.isCrown?"#fde047":v?"#38bdf8":"#ff2442",t.fillRect(-p,-p,p*2,p*2),t.strokeStyle="#ffffff",t.lineWidth=1.4,t.strokeRect(-p,-p,p*2,p*2),t.restore()}const h=o(gn?gn.playerX:$t.spawn[0]),u=r(gn?gn.playerZ:$t.spawn[2]);t.fillStyle="#ffffff",t.strokeStyle="#38bdf8",t.lineWidth=2.5,t.beginPath(),t.arc(h,u,5.5,0,Math.PI*2),t.fill(),t.stroke()}function gs(s){jn=!0,s&&Rt.phase==="PLAYING"&&Rt.setPaused(!0);const t=new Set(Rt.save.awakenedBeacons),e=Rt.getFortressesClearedCount(),n=Rt.getEvolutionTier(),i=gn?gn.stageCurrent:Math.min(20,e+1),o=gn?gn.actCurrent:Math.min(4,Math.ceil(i/5));Ee.innerHTML=`
    <div class="modal-panel">
      <div class="m-head">
        <div>
          <div class="m-kicker">ACT ${o} / 4 · STAGE ${i} / 20 · CONQUER ${An} SKY FORTRESSES → STAGE 20 FINAL BOSS</div>
          <div class="m-title">WORLD ATLAS</div>
        </div>
        <div class="m-head-actions">
          <button type="button" class="m-close x-accent" id="btn-atlas-share">𝕏 ATLAS SHARE</button>
          <button type="button" class="m-close" id="btn-map-close">ESC · CLOSE ✕</button>
        </div>
      </div>

      <div class="power-strip">
        <div class="pw-chip${n>=1?" on":""}"><span>ACT I (5 STAGES)</span><strong>斬撃波 3発＆貫通UP</strong></div>
        <div class="pw-chip${n>=2?" on":""}"><span>ACT II (10 STAGES)</span><strong>最大SHIELD 4＆スラム強化</strong></div>
        <div class="pw-chip${n>=3?" on":""}"><span>ACT III (15 STAGES)</span><strong>ブリンク+18m＆OD11秒</strong></div>
        <div class="pw-chip crown${n>=4?" on":""}"><span>STAGE 20 CLEAR</span><strong>斬撃波4発＆BOSS RUSH</strong></div>
      </div>

      <div class="atlas-stage-bar">
        <div class="atlas-stage-lbl">CAMPAIGN STAGES (クリックで解放済ステージへ即突入 / 再挑戦)</div>
        <div class="atlas-stage-grid">
          ${qo.map(a=>{const l=Rt.save.clearedFortresses.includes(a.id)||a.beaconId!==null&&t.has(a.beaconId),c=l||a.stageNum<=i,h=Rt.save.stageBestRanks[a.id],u=a.stageNum===i&&!l;return`<button type="button" class="stg-chip${l?" cleared":""}${u?" cur":""}" data-replay-stage="${a.stageNum}" ${c?"":"disabled"} title="${a.jpName}"><span>S${a.stageNum}</span>${h?`<b>${h.rank}</b>`:""}</button>`}).join("")}
          <button type="button" class="stg-chip boss${Rt.save.crownCompleted?" cleared":""}${Rt.isCrownUnsealed()&&!Rt.save.crownCompleted?" cur":""}" data-replay-stage="20" ${!Rt.isCrownUnsealed()&&!Rt.save.crownCompleted?"disabled":""} title="STAGE 20 FINAL BOSS"><span>S20</span><b>★</b></button>
        </div>
      </div>

      <div class="atlas-body">
        <div class="atlas-canvas-box">
          <div class="atlas-tip">10,000M CONTINENT (14 REGIONS · 40 BEACONS) · CLICK ANY BEACON TO SET 3D WAYPOINT</div>
          <canvas id="atlas-canvas" width="440" height="440"></canvas>
          <div class="atlas-legend">
            <span><i style="background:#ffffff"></i>YOU</span>
            <span><i style="background:#ff2442"></i>DORMANT</span>
            <span><i style="background:#38bdf8"></i>AWAKENED</span>
            <span><i style="background:#fde047"></i>CROWN</span>
          </div>
        </div>

        <div class="region-list">
          <div class="region-scroll">
          ${dn.map(a=>{const l=Rt.isRegionFastTravelUnlocked(a.id),c=$t.beacons.filter(v=>v.region===a.id),h=c.filter(v=>t.has(v.id)).length,u=Jr.find(v=>v.region===a.id),f=u?Rt.save.trialRecords[u.id]:void 0,d=f&&f.medal!=="none"?` · TRIAL ${f.medal.toUpperCase()} (${f.bestSec.toFixed(1)}s)`:"",g=c.length>0?`BEACONS ${h} / ${c.length}${d}`:"CENTRAL LAUNCH SANCTUARY · 8 SKY TRIALS";return`
              <button
                type="button"
                class="reg-row"
                data-region="${a.id}"
                style="--acc:${a.accent}"
                ${l?"":"disabled"}
              >
                <div>
                  <div class="reg-row-name">${a.name}</div>
                  <div class="reg-row-sub">${g}</div>
                </div>
                <span class="reg-row-act">${l?"FAST TRAVEL ▸":a.id==="stratosphere"?`${An} STAGES`:"UNDISCOVERED"}</span>
              </button>
            `}).join("")}
          </div>

          <div class="atlas-stats">
            <div class="st-box"><span>BEACONS</span><strong>${Rt.save.awakenedBeacons.length} / ${$t.beacons.length}</strong></div>
            <div class="st-box"><span>SHARDS</span><strong>${Rt.save.collectedOrbs.length} / ${$t.orbs.length}</strong></div>
            <div class="st-box"><span>BEST SCORE</span><strong>${Rt.save.bestScore.toLocaleString()}</strong></div>
          </div>
        </div>
      </div>
    </div>
  `;const r=document.getElementById("atlas-canvas");r&&(Ch(r),r.addEventListener("click",a=>{const l=r.getBoundingClientRect(),c=(a.clientX-l.left)/l.width*r.width,h=(a.clientY-l.top)/l.height*r.height,u=v=>r.width*.5+v/ns*(r.width-50),f=v=>r.height*.5+v/ns*(r.height-50);let d=null,g=20;for(const v of $t.beacons){const p=Math.hypot(c-u(v.x),h-f(v.z));p<g&&(g=p,d=v.id)}d!==null&&(qt.unlock(),qt.playUiClick(),Rt.setPinnedBeacon(d),Ch(r))})),Ee.querySelectorAll("[data-replay-stage]").forEach(a=>{a.addEventListener("click",()=>{const l=Number(a.dataset.replayStage);Number.isFinite(l)&&(qt.unlock(),qt.playUiClick(),Rt.replayStage(l)&&Ze())})}),Ee.querySelectorAll("[data-region]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.region;Rt.isRegionFastTravelUnlocked(l)&&(qt.unlock(),qt.playUiClick(),Ze(),Rt.fastTravelToRegion(l))})}),document.getElementById("btn-atlas-share")?.addEventListener("click",()=>{qt.playUiClick(),oa({kind:"campaign",initialMode:"atlas",fromGame:!1,onBack:()=>gs(!1),backLabelJp:"WORLD MAP へ戻る"})}),document.getElementById("btn-map-close")?.addEventListener("click",()=>{qt.playUiClick(),Ze(),Rt.phase==="PAUSED"&&Rt.setPaused(!1)}),Ee.classList.add("open")}function Qa(s){return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function El(s,t,e){const n=Cu();return`
    <div class="x-share-layout">
      <div class="x-img-frame">
        <img id="x-share-preview-img" src="${s.dataUrl}" alt="GLASSBLINK 戦績カード" />
      </div>
      <div class="x-share-panel">
        <div class="x-share-panel-head">
          <div class="x-vis-tabs" role="tablist" aria-label="カード表示切替">
            <button type="button" class="x-vis-tab${t==="snapshot"?" active":""}" data-vis-mode="snapshot">📸 3D SNAP</button>
            <button type="button" class="x-vis-tab${t==="atlas"?" active":""}" data-vis-mode="atlas">🗺️ 10KM ATLAS</button>
          </div>
          <label class="x-spoiler-toggle" title="終盤の空域名や最終ボス名を伏せます">
            <input type="checkbox" id="chk-x-spoiler" ${e?"checked":""} />
            <span>ネタバレ配慮</span>
          </label>
        </div>
        <textarea id="x-tweet-textarea" class="x-tweet-preview" rows="4" spellcheck="false" aria-label="X投稿文プレビュー">${Qa(s.tweetText)}</textarea>
        <div class="x-share-actions">
          <a
            id="btn-x-post"
            class="m-btn x-post-btn"
            href="${Qa(s.intentUrl)}"
            data-x-intent-url="${Qa(s.intentUrl)}"
            target="_blank"
            rel="noopener noreferrer"
          >𝕏 でポストする</a>
          <button type="button" class="m-btn x-sub-btn" id="btn-x-copy-img">画像をコピー</button>
          <button type="button" class="m-btn x-sub-btn" id="btn-x-save-img">画像を保存 (.png)</button>
          <button type="button" class="m-btn x-sub-btn" id="btn-x-copy-text">文章コピー</button>
          ${n?'<button type="button" class="m-btn x-sub-btn" id="btn-x-native">端末から共有</button>':""}
        </div>
        <div class="x-share-status" id="x-share-status">
          「画像をコピー」または「画像を保存」後、開いたX投稿画面へ貼付（Ctrl+V）すると1200×630戦績画像付きで投稿できます。
        </div>
      </div>
    </div>
  `}function Al(s,t,e,n){let i=t,o=e;const r=s.querySelector("#x-share-preview-img"),a=s.querySelector("#x-tweet-textarea"),l=s.querySelector("#btn-x-post"),c=s.querySelector("#chk-x-spoiler"),h=s.querySelector("#x-share-status"),u=s.querySelector("#btn-x-copy-img"),f=s.querySelector("#btn-x-save-img"),d=s.querySelector("#btn-x-copy-text"),g=s.querySelector("#btn-x-native"),v=Array.from(s.querySelectorAll("[data-vis-mode]")),p=()=>{if(!a||!l)return;const x=Au(a.value);l.href=x,l.dataset.xIntentUrl=x},m=x=>{i=n(o,Kn),r&&(r.src=i.dataUrl),a&&(a.value=i.tweetText),p(),h&&x&&(h.textContent=x)};a?.addEventListener("input",p),v.forEach(x=>{x.addEventListener("click",()=>{const S=x.dataset.visMode;!S||S===o||(qt.playUiClick(),o=S,v.forEach(M=>M.classList.toggle("active",M.dataset.visMode===o)),m(o==="atlas"?"10,000M 大陸レーダー＆20ステージ踏破マップに切替えました。":"リアルタイム3Dスカイ・スナップショットモードに切替えました。"))})}),c?.addEventListener("change",()=>{Kn=!!c.checked,qt.playUiClick(),m(Kn?"ネタバレ配慮モードON：後半空域名・最終ボス名を伏せたカードに更新しました。":"通常表示に戻しました：全空域名と戦績を反映しています。")}),l?.addEventListener("click",()=>{p(),qt.playUiClick(),ah(i.canvas).then(x=>{h&&(x==="copied"?h.textContent="X投稿画面を開きました。1200×630 PNGをコピー済みなので投稿欄で Ctrl+V 貼付できます！":h.textContent="X投稿画面を開きました。「画像を保存 (.png)」から戦績画像を添付してポストできます。")})}),u?.addEventListener("click",async()=>{qt.playUiClick(),await ah(i.canvas)==="copied"?(u.textContent="画像コピー完了！",h&&(h.textContent="クリップボードに1200×630 PNGをコピーしました。X投稿欄で Ctrl+V 貼付できます！")):(oh(i.dataUrl,i.filename),u.textContent="PNG保存に切替",h&&(h.textContent="この環境では画像クリップボード非対応のため、PNGファイルとして保存しました。")),window.setTimeout(()=>{u.isConnected&&(u.textContent="画像をコピー")},2200)}),f?.addEventListener("click",()=>{qt.playUiClick(),oh(i.dataUrl,i.filename),f.textContent="保存完了！",h&&(h.textContent=`${i.filename} を保存しました。`),window.setTimeout(()=>{f.isConnected&&(f.textContent="画像を保存 (.png)")},2e3)}),d?.addEventListener("click",()=>{qt.playUiClick();const x=a?a.value:i.tweetText;navigator.clipboard?.writeText(x).catch(()=>{}),d.textContent="文章コピー済！",h&&(h.textContent="X投稿テキストをクリップボードにコピーしました。"),window.setTimeout(()=>{d.isConnected&&(d.textContent="文章コピー")},2e3)}),g?.addEventListener("click",async()=>{qt.playUiClick();const x=a?a.value:i.tweetText,S=await y1(i.canvas,i.filename,x);h&&(h.textContent=S?"共有シートから画像付きで送信しました。":"共有がキャンセルされたか、このブラウザでは非対応です。")})}function oa(s){const t=Rt.captureLiveSnapshot(),e=Rt.getShareSnapshot();jn=!1,Nn=!0,s.fromGame&&Rt.phase==="PLAYING"&&Rt.setPaused(!0);const n=(o,r)=>wl({kind:s.kind,visualMode:o,snap:e,liveFrame:t,spoilerSafe:r}),i=n(s.initialMode,Kn);Ee.innerHTML=`
    <div class="modal-panel share-modal-panel">
      <div class="m-head">
        <div>
          <div class="m-kicker">𝕏 POST STUDIO // 1200×630 LIVE 3D SNAPSHOT & 10KM ATLAS</div>
          <div class="m-title">SKY RECORD SHARE</div>
        </div>
        <button type="button" class="m-close" id="btn-share-close">${s.backLabelJp??"ESC · CLOSE ✕"}</button>
      </div>
      ${El(i,s.initialMode,Kn)}
    </div>
  `,Al(Ee,i,s.initialMode,n),document.getElementById("btn-share-close")?.addEventListener("click",()=>{qt.playUiClick(),s.onBack?(Nn=!1,s.onBack()):(Ze(),Rt.phase==="PAUSED"&&Rt.setPaused(!1))}),Ee.classList.add("open")}function Sx(s){const t=Rt.captureLiveSnapshot(),e=Rt.getShareSnapshot();jn=!1,Nn=!0;const n=(o,r)=>wl({kind:"ascension",visualMode:o,snap:e,liveFrame:t,ascension:s,spoilerSafe:r}),i=n("snapshot",Kn);Ee.innerHTML=`
    <div class="modal-panel share-modal-panel">
      <div class="victory-head">
        <div>
          <div class="m-kicker">STRATOSPHERE CROWN CONQUERED · ALL 20 STAGES CLEAR</div>
          <div class="m-title">SKY ASCENSION CLEAR</div>
        </div>
        <div class="victory-rank">${s.rank}</div>
      </div>

      ${El(i,"snapshot",Kn)}

      <div class="m-footer">
        <button type="button" class="m-btn" id="btn-v-title">TITLE</button>
        <button type="button" class="m-btn" id="btn-v-map">WORLD MAP</button>
        <button type="button" class="m-btn primary" id="btn-v-continue">CONTINUE EXPLORING</button>
      </div>
    </div>
  `,Al(Ee,i,"snapshot",n),document.getElementById("btn-v-continue")?.addEventListener("click",()=>{qt.playUiClick(),Ze(),Rt.continueAfterAscension()}),document.getElementById("btn-v-map")?.addEventListener("click",()=>{qt.playUiClick(),Nn=!1,gs(!1)}),document.getElementById("btn-v-title")?.addEventListener("click",()=>{qt.playUiClick(),Ze(),Rt.initTitleDemo()}),Ee.classList.add("open")}function bx(){const s=Rt.captureLiveSnapshot(),t=Rt.getShareSnapshot();jn=!1,Nn=!0;const e=Rt.getDeathReason()==="fall",n=(o,r)=>wl({kind:"gameover",visualMode:o,snap:t,liveFrame:s,spoilerSafe:r}),i=n("snapshot",Kn);Ee.innerHTML=`
    <div class="modal-panel share-modal-panel gameover">
      <div class="m-head">
        <div>
          <div class="m-kicker gameover-kicker">${e?"ALTITUDE LOST // ABYSS IMPACT":"SHIELD DEPLETED // SIGNAL LOST"}</div>
          <div class="m-title gameover-title">${e?"FALLEN":"SHATTERED"}</div>
        </div>
      </div>
      ${El(i,"snapshot",Kn)}
      <div class="m-footer">
        <button type="button" class="m-btn" id="btn-go-title">TITLE</button>
        <button type="button" class="m-btn" id="btn-go-home">SANCTUARY</button>
        <button type="button" class="m-btn primary" id="btn-go-retry">R · リトライ</button>
      </div>
    </div>
  `,Al(Ee,i,"snapshot",n),document.getElementById("btn-go-retry")?.addEventListener("click",()=>{qt.playUiClick(),Ze(),Rt.retryFromCheckpoint()}),document.getElementById("btn-go-home")?.addEventListener("click",()=>{qt.playUiClick(),Ze(),Rt.returnToSanctuary()}),document.getElementById("btn-go-title")?.addEventListener("click",()=>{qt.playUiClick(),Ze(),Rt.initTitleDemo()}),Ee.classList.add("open")}function zu(){Ee.innerHTML=`
    <div class="modal-panel compact">
      <div class="m-head">
        <div>
          <div class="m-kicker">${gn?gn.regionName:"OPEN SKY WORLD"}</div>
          <div class="m-title">PAUSED</div>
        </div>
      </div>
      <div class="m-footer">
        <button type="button" class="m-btn" id="btn-p-title">TITLE</button>
        <button type="button" class="m-btn" id="btn-p-new">NEW RUN</button>
        <button type="button" class="m-btn" id="btn-p-map">WORLD MAP</button>
        <button type="button" class="m-btn x-post-trigger" id="btn-p-share">𝕏 SHARE</button>
        <button type="button" class="m-btn primary" id="btn-p-resume">RESUME</button>
      </div>
    </div>
  `,document.getElementById("btn-p-resume")?.addEventListener("click",()=>{qt.playUiClick(),Rt.setPaused(!1)}),document.getElementById("btn-p-new")?.addEventListener("click",()=>{qt.playUiClick(),Ze(),Rt.enterOpenWorld(!0)}),document.getElementById("btn-p-map")?.addEventListener("click",()=>{qt.playUiClick(),gs(!1)}),document.getElementById("btn-p-share")?.addEventListener("click",()=>{qt.playUiClick(),oa({kind:"campaign",initialMode:"snapshot",fromGame:!1,onBack:()=>zu(),backLabelJp:"PAUSE へ戻る"})}),document.getElementById("btn-p-title")?.addEventListener("click",()=>{qt.playUiClick(),Rt.initTitleDemo()}),Ee.classList.add("open")}rx.addEventListener("click",()=>{qt.unlock(),qt.playUiClick(),Rt.enterOpenWorld(!1)});hx.addEventListener("click",()=>{qt.unlock(),qt.playUiClick(),gs(!1)});ux.addEventListener("click",()=>{qt.unlock(),qt.playUiClick(),oa({kind:"campaign",initialMode:"snapshot",fromGame:!1})});const Uu=()=>{qt.unlock(),qt.setMuted(!qt.muted),Tl()};ku.addEventListener("click",Uu);Zr.addEventListener("click",()=>{Zr.blur(),Uu()});Sh.addEventListener("click",()=>{Sh.blur(),qt.playUiClick(),gs(!0)});bh.addEventListener("click",()=>{bh.blur(),qt.playUiClick(),oa({kind:"campaign",initialMode:"snapshot",fromGame:!0})});wh.addEventListener("click",()=>{wh.blur(),Rt.returnToSanctuary()});Gs.addEventListener("click",()=>{Gs.blur(),qt.unlock(),qt.playUiClick(),Rt.launchToNextStage()});Ee.addEventListener("click",s=>{s.target===Ee&&(jn||Nn&&Rt.phase!=="GAMEOVER"&&Rt.phase!=="ASCENDED")&&(qt.playUiClick(),Ze(),Rt.phase==="PAUSED"&&Rt.setPaused(!1))});_l.addEventListener("contextmenu",s=>s.preventDefault());_l.addEventListener("mousedown",s=>{Ee.classList.contains("open")||Rt.onMouseDown(s.button,s.clientX,s.clientY)});window.addEventListener("mouseup",s=>Rt.onMouseUp(s.button));window.addEventListener("mousemove",s=>{Rt.onMouseMove(s.movementX,s.movementY,s.clientX,s.clientY)});document.addEventListener("pointerlockchange",()=>Rt.onPointerLockChange());window.addEventListener("keydown",s=>{const t=document.activeElement?.tagName;if(!((t==="TEXTAREA"||t==="INPUT")&&s.code!=="Escape")){if((s.code==="KeyM"||s.code==="Tab")&&!s.repeat){if(s.preventDefault(),jn){qt.playUiClick(),Ze(),Rt.phase==="PAUSED"&&Rt.setPaused(!1);return}if(Nn)return;if(Rt.phase==="PLAYING"||Rt.phase==="TITLE"){qt.playUiClick(),gs(Rt.phase==="PLAYING");return}}if((s.code==="Escape"||s.code==="KeyP")&&!s.repeat){if(Nn){const n=Ee.querySelector("#btn-share-close");if(n){n.click();return}}if(jn){qt.playUiClick(),Ze(),Rt.phase==="PAUSED"&&Rt.setPaused(!1);return}if(Rt.phase==="PLAYING"){Rt.setPaused(!0);return}if(Rt.phase==="PAUSED"){Rt.setPaused(!1);return}}if(s.code==="KeyR"&&!s.repeat){if(Rt.phase==="GAMEOVER"){Ze(),Rt.retryFromCheckpoint();return}if(Rt.phase==="PLAYING"&&!Ee.classList.contains("open")){Rt.returnToSanctuary();return}}Ee.classList.contains("open")||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(s.code)&&s.preventDefault(),Rt.onKeyDown(s.code,s.repeat))}});window.addEventListener("keyup",s=>Rt.onKeyUp(s.code));window.addEventListener("resize",()=>Rt.resize());let Rh=performance.now();function Fu(s){requestAnimationFrame(Fu);const t=Math.min(.05,Math.max(1e-4,(s-Rh)/1e3));if(Rh=s,!document.hidden)try{Rt.update(t)}catch(e){console.error("[GLASSBLINK] Frame update error:",e)}}Tl();requestAnimationFrame(Fu);
