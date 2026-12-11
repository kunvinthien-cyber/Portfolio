<script setup>
import { computed } from 'vue'
import { usePreferencesStore } from '@/stores/preferences'

const preferences = usePreferencesStore()
const theme = computed(() => preferences.seasonalTheme || 'default')
const lights = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 29 + 7) % 100}%`,
  top: `${(i * 43 + 11) % 75}%`,
  delay: `${(i % 9) * -0.43}s`,
  duration: `${2.2 + (i % 5) * 0.55}s`,
}))
const stars = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 3) % 100}%`,
  top: `${(i * 61 + 5) % 70}%`,
  delay: `${(i % 11) * -0.31}s`,
}))
</script>

<template>
  <div class="seasonal-environment" :data-theme="theme" aria-hidden="true">
    <div class="environment-sky"></div>
    <div class="environment-glow"></div>
    <div class="environment-stars">
      <i v-for="star in stars" :key="star.id" :style="{ left: star.left, top: star.top, animationDelay: star.delay }"></i>
    </div>
    <div class="environment-moon"></div>
    <div class="environment-aurora"></div>

    <div class="environment-distant environment-landmark">
      <template v-if="theme === 'newyear'">
        <i v-for="n in 13" :key="n" class="city-tower" :style="{ '--n': n, left: `${(n - 1) * 7.5}%`, height: `${90 + (n % 5) * 35}px` }"><b></b></i>
        <i class="city-bridge"></i>
      </template>
      <template v-else-if="theme === 'halloween'">
        <i class="haunted-castle"><b></b><b></b><b></b><em></em></i>
        <i class="bare-tree tree-left"></i><i class="bare-tree tree-right"></i>
      </template>
      <template v-else-if="theme === 'spring'">
        <i class="spring-pagoda"><b></b><b></b><b></b></i>
        <i class="spring-hill hill-left"></i><i class="spring-hill hill-right"></i>
      </template>
      <template v-else-if="theme === 'valentines'">
        <i class="heart-arch"></i><i class="rose-garden"></i>
      </template>
      <template v-else-if="theme === 'default'">
        <i class="sci-planet"></i><i class="sci-ring"></i><i class="sci-platform"></i>
      </template>
      <template v-else>
        <i class="snow-mountain mountain-a"></i><i class="snow-mountain mountain-b"></i><i class="snow-mountain mountain-c"></i>
      </template>
    </div>

    <div class="environment-midground">
      <template v-if="theme === 'christmas'">
        <i v-for="n in 9" :key="n" class="winter-cabin" :style="{ '--n': n, left: `${(n - 1) * 11.5}%` }"><b></b><em></em><span></span></i>
        <i v-for="n in 18" :key="n" class="pine-tree" :style="{ '--n': n, left: `${(n - 1) * 6}%` }"><b></b><em></em></i>
      </template>
      <template v-else-if="theme === 'newyear'">
        <i v-for="n in 18" :key="n" class="city-window" :style="{ '--n': n, left: `${(n - 1) * 5.5}%`, height: `${45 + (n % 4) * 24}px` }"></i>
        <i class="newyear-reflection"></i>
      </template>
      <template v-else-if="theme === 'valentines'">
        <i v-for="n in 17" :key="n" class="rose-bush" :style="{ '--n': n, left: `${(n - 1) * 6.3}%` }"><b></b><em></em></i>
        <i class="valentine-heart"></i>
      </template>
      <template v-else-if="theme === 'halloween'">
        <i v-for="n in 7" :key="n" class="haunt-house" :style="{ '--n': n, left: `${(n - 1) * 15}%` }"><b></b><em></em></i>
        <i v-for="n in 5" :key="n" class="jack-o" :style="{ '--n': n, left: `${(n - 1) * 15}%` }"></i>
      </template>
      <template v-else-if="theme === 'spring'">
        <i v-for="n in 14" :key="n" class="sakura-tree" :style="{ '--n': n, left: `${(n - 1) * 7}%` }"><b></b><em></em></i>
        <i class="spring-bridge"></i><i class="spring-torii"></i><i class="spring-lantern lantern-left"></i><i class="spring-lantern lantern-right"></i><i class="spring-pond"></i>
      </template>
      <template v-else>
        <i v-for="n in 9" :key="n" class="sci-crystal" :style="{ '--n': n, left: `${(n - 1) * 10}%`, bottom: `${16 + (n % 4) * 5}%` }"></i>
      </template>
    </div>

    <div class="environment-ground"></div>
    <div class="environment-lights">
      <i v-for="light in lights" :key="light.id" :style="{ left: light.left, top: light.top, animationDelay: light.delay, animationDuration: light.duration }"></i>
    </div>
    <div class="environment-particles" :class="`particles-${theme}`">
      <i v-for="n in 46" :key="n" :style="{ '--n': n, left: `${(n - 1) * 2.7}%`, bottom: `${16 + (n % 4) * 5}%` }"></i>
    </div>
    <div v-if="theme === 'christmas'" class="environment-snow">
      <i v-for="n in 48" :key="n" :style="{ '--n': n, left: `${(n * 17) % 90}%`, top: `${(n * 13) % 45}%` }"></i>
    </div>
    <div v-if="theme === 'newyear'" class="environment-fireworks">
      <i v-for="n in 6" :key="n" :style="{ '--n': n, left: `${(n * 17) % 90}%`, top: `${(n * 13) % 45}%` }"></i>
    </div>
  </div>
</template>

<style>
.seasonal-environment {
  position: fixed; inset: 0; z-index: 0; overflow: hidden; pointer-events: none;
  isolation: isolate; background: #06152e;
  --scene-accent: #8bdcff;
}
.environment-sky,.environment-glow,.environment-stars,.environment-moon,.environment-aurora,
.environment-distant,.environment-midground,.environment-ground,.environment-lights,
.environment-particles,.environment-snow,.environment-fireworks { position:absolute; inset:0; }
.environment-sky { background: radial-gradient(ellipse at 50% 75%,#174777 0,transparent 54%),linear-gradient(180deg,#030b20 0%,#09234a 57%,#102d4a 100%); }
.environment-glow { background: radial-gradient(ellipse at 76% 35%,color-mix(in srgb,var(--scene-accent) 23%,transparent),transparent 38%),linear-gradient(0deg,#06101eaa,transparent 35%); }
.environment-stars i { position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;box-shadow:0 0 7px #c9edff;animation:scene-twinkle 2.8s ease-in-out infinite alternate; }
.environment-moon { inset:6% 9% auto auto;width:clamp(68px,9vw,138px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#c9e5ff 55%,#8aa9d5);box-shadow:0 0 45px #b9d9ff88;opacity:.86; }
.environment-aurora { background:linear-gradient(112deg,transparent 22%,#40ffc522 40%,#8c70ff22 52%,transparent 70%);filter:blur(28px);animation:aurora-drift 14s ease-in-out infinite alternate; }
.environment-distant { top:auto;height:54%;bottom:12%; }
.environment-ground { inset:auto 0 0;height:22%;background:linear-gradient(180deg,#17334d,#071524 75%);clip-path:polygon(0 38%,10% 22%,22% 42%,37% 16%,50% 40%,66% 18%,81% 37%,100% 12%,100% 100%,0 100%); }
.environment-lights i { position:absolute;width:5px;height:5px;border-radius:50%;background:#ffe59b;box-shadow:0 0 8px 3px #ffcb65aa;animation:scene-twinkle 2s infinite alternate; }
.environment-particles i { position:absolute;left:0;top:0;width:4px;height:4px;border-radius:50%;background:var(--scene-accent);box-shadow:0 0 12px var(--scene-accent);animation:float-particle calc(4s + (var(--n)%5)*1s) ease-in-out infinite alternate; }
.environment-snow i { position:absolute;left:calc(var(--n)*2.05%);top:-5%;width:3px;height:3px;border-radius:50%;background:#fff;box-shadow:0 0 5px #d9f3ff;animation:fall-snow calc(7s + (var(--n)%7)*1s) linear infinite;animation-delay:calc(var(--n)*-.41s); }
@keyframes scene-twinkle { from{opacity:.28;transform:scale(.7)}to{opacity:1;transform:scale(1.45)} }
@keyframes aurora-drift { from{transform:translateX(-5%) skewY(-5deg);opacity:.35}to{transform:translateX(6%) skewY(4deg);opacity:.8} }
@keyframes float-particle { from{transform:translate3d(0,12px,0);opacity:.15}to{transform:translate3d(18px,-24px,0);opacity:.9} }
@keyframes fall-snow { to{transform:translate3d(30px,110vh,0);opacity:.15} }

/* Christmas: alpine village, layered snowy peaks, warm lit cabins and pines */
.seasonal-environment[data-theme="christmas"] { --scene-accent:#ffe5a0; }
[data-theme="christmas"] .environment-sky { background:radial-gradient(ellipse at 72% 34%,#24598a 0,transparent 35%),linear-gradient(#04132e,#0d3761 67%,#b4d8ef 100%); }
.snow-mountain { position:absolute;bottom:10%;width:48%;height:65%;background:linear-gradient(135deg,#27496a,#102b4d 58%,#d9efff 59%,#fff 66%,#567b9b 68%);clip-path:polygon(0 100%,42% 5%,53% 28%,63% 13%,100% 100%);filter:drop-shadow(0 0 18px #bdeaff55); }
.mountain-a{left:-5%;transform:scale(1.2)}.mountain-b{left:28%;height:78%;opacity:.8;transform:scale(.9)}.mountain-c{right:-8%;height:66%;transform:scale(1.15)}
.winter-cabin { position:absolute;bottom:12%;left:0;width:clamp(45px,7vw,110px);height:clamp(34px,5vw,70px);background:linear-gradient(90deg,#5a2e25,#9a5735);border:1px solid #f8d59a66;box-shadow:0 0 22px #ffb85b66; }
.winter-cabin:before { content:"";position:absolute;left:-12%;top:-40%;width:124%;height:48%;background:linear-gradient(160deg,#fff,#c6e8ff);clip-path:polygon(50% 0,100% 100%,0 100%); }
.winter-cabin b,.winter-cabin em,.winter-cabin span {position:absolute;top:25%;width:18%;height:28%;background:#ffd47a;box-shadow:0 0 14px #ffc45e;left:17%}
.winter-cabin em{left:63%}.winter-cabin span{left:43%;top:57%;width:15%;height:43%;background:#38251e}
.pine-tree {position:absolute;bottom:10%;left:0;width:clamp(24px,4vw,58px);height:clamp(90px,17vw,220px);background:linear-gradient(90deg,#063c38,#08765a,#0b382e);clip-path:polygon(50% 0,62% 24%,100% 50%,70% 50%,100% 76%,58% 76%,70% 100%,30% 100%,42% 76%,0 76%,30% 50%,0 50%,38% 24%);filter:drop-shadow(0 0 8px #37d5a344)}
.pine-tree b,.pine-tree em {position:absolute;left:40%;top:40%;width:5px;height:5px;background:#ffdf7a;border-radius:50%;box-shadow:0 0 12px 4px #ffcb5a}
.pine-tree em{left:65%;top:68%;background:#ff5774;box-shadow:0 0 10px #ff5774}
.seasonal-environment[data-theme="christmas"] .environment-ground{background:linear-gradient(#f4fbff,#b5d9ef 40%,#173c5a);}

/* New Year: illuminated skyline and fireworks */
.seasonal-environment[data-theme="newyear"] {--scene-accent:#ffd166}
.seasonal-environment[data-theme="newyear"] .environment-sky{background:radial-gradient(ellipse at 50% 65%,#37165e,#100d36 55%,#030819)}
.city-tower{position:absolute;bottom:14%;left:calc((var(--n) - 1)*7.5%);width:clamp(18px,4vw,55px);height:130px;background:linear-gradient(90deg,#101b42,#31456e,#10152d);clip-path:polygon(15% 100%,15% 22%,35% 22%,35% 0,65% 0,65% 22%,85% 22%,85% 100%);box-shadow:0 0 15px #ffb85b44}
.city-tower b{position:absolute;inset:20% 35%;background:repeating-linear-gradient(#ffd56a 0 4px,transparent 4px 12px)}
.city-bridge{position:absolute;bottom:17%;left:12%;width:75%;height:28%;border-top:3px solid #ffcf76;border-radius:50%;filter:drop-shadow(0 0 9px #ffcf76)}
.city-window{position:absolute;bottom:16%;left:0;width:4%;height:65px;background:repeating-linear-gradient(90deg,#1c2850 0 8px,#ffcb6a 8px 11px);opacity:.9}
.newyear-reflection{position:absolute;bottom:0;left:0;width:100%;height:17%;background:linear-gradient(90deg,transparent,#f9b95a33,transparent);filter:blur(16px)}
.environment-fireworks i{position:absolute;left:calc(var(--n)*13%);top:calc(var(--n)*6%);width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:0 0 0 0 #ffce7a;animation:firework-burst 2.8s ease-out infinite;animation-delay:calc(var(--n)*-.47s)}
@keyframes firework-burst{0%,100%{box-shadow:0 0 0 0 #ffce7a;opacity:.2}45%{box-shadow:0 0 3px 18px #ffce7a88,0 0 7px 34px #f05dca55,0 0 12px 48px #58cfff33;opacity:1}}

/* Valentine's: rose garden and glowing heart arch */
.seasonal-environment[data-theme="valentines"]{--scene-accent:#ff8db9}
.seasonal-environment[data-theme="valentines"] .environment-sky{background:radial-gradient(ellipse at 50% 40%,#852b65,#321342 60%,#100b24)}
.heart-arch{position:absolute;left:38%;top:7%;width:24%;height:58%;border:clamp(5px,1vw,12px) solid #ff8fbd;border-bottom:0;border-radius:50% 50% 0 0;filter:drop-shadow(0 0 16px #ff4d9b);box-shadow:inset 0 0 25px #ff8fbd55}
.rose-garden{position:absolute;bottom:13%;left:0;width:100%;height:26%;background:radial-gradient(ellipse,#a21d58,#411331 65%,transparent 70%)}
.rose-bush{position:absolute;bottom:12%;left:0;width:8%;height:18%;border-radius:50% 50% 20% 20%;background:linear-gradient(#315b3e,#123322)}
.rose-bush b{position:absolute;top:5%;left:40%;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffd1e2,#ff347e 50%,#8b174a);box-shadow:0 0 14px #ff5b9d}
.valentine-heart{position:absolute;top:12%;left:47%;width:80px;height:80px;background:#ff477f;transform:rotate(-45deg);filter:drop-shadow(0 0 22px #ff4c9c);animation:heart-pulse 2s infinite}
.valentine-heart:before,.valentine-heart:after{content:"";position:absolute;width:80px;height:80px;border-radius:50%;background:inherit}.valentine-heart:before{top:-40px}.valentine-heart:after{left:40px}
@keyframes heart-pulse{50%{scale:1.12}}

/* Halloween: moonlit haunted castle, crooked trees and lantern pumpkins */
.seasonal-environment[data-theme="halloween"]{--scene-accent:#ff9b43}
.seasonal-environment[data-theme="halloween"] .environment-sky{background:radial-gradient(ellipse at 76% 23%,#52618d,#202044 25%,#090b20 75%)}
.haunted-castle{position:absolute;left:37%;bottom:12%;width:28%;height:57%;background:linear-gradient(90deg,#17182d,#35314c,#17182c);clip-path:polygon(0 100%,0 38%,15% 38%,15% 15%,25% 0,35% 15%,35% 45%,48% 45%,48% 8%,58% 0,68% 8%,68% 45%,82% 45%,82% 18%,92% 4%,100% 18%,100% 100%);filter:drop-shadow(0 0 20px #a58bff55)}
.haunted-castle b{position:absolute;bottom:30%;left:20%;width:8%;height:15%;background:#ffad48;box-shadow:0 0 12px #ff8a2b}.haunted-castle b:nth-child(2){left:48%}.haunted-castle b:nth-child(3){left:78%}
.bare-tree{position:absolute;bottom:12%;width:17%;height:54%;border-left:7px solid #171626;transform:rotate(-8deg)}
.bare-tree:before,.bare-tree:after{content:"";position:absolute;left:0;top:15%;width:80%;height:3px;background:#171626;transform:rotate(-35deg);transform-origin:left}
.tree-left{left:2%}.tree-right{right:3%;transform:scaleX(-1) rotate(-8deg)}
.haunt-house{position:absolute;bottom:13%;left:0;width:11%;height:17%;background:#171a2c;clip-path:polygon(50% 0,100% 40%,90% 40%,90% 100%,10% 100%,10% 40%,0 40%)}
.haunt-house b{position:absolute;top:48%;left:40%;width:18%;height:25%;background:#ff8b2e;box-shadow:0 0 9px #ff8b2e}
.jack-o{position:absolute;bottom:10%;left:4%;width:clamp(20px,4vw,50px);aspect-ratio:1;border-radius:48%;background:radial-gradient(circle at 35% 30%,#ffb45b,#e65a0b 70%);box-shadow:0 0 25px #ff791d}
.jack-o:before{content:"▲ ▲";position:absolute;top:30%;left:18%;font-size:9px;color:#40182a}.jack-o:after{content:"⌣";position:absolute;top:43%;left:34%;color:#40182a}

/* Spring: sakura canopy, Japanese pagoda and bridge */
.seasonal-environment[data-theme="spring"]{--scene-accent:#ffc1da}
.seasonal-environment[data-theme="spring"] .environment-sky{background:linear-gradient(#6eb7f1,#b4d8f8 52%,#f6b8d0)}
.spring-pagoda{position:absolute;right:12%;bottom:12%;width:20%;height:57%;background:linear-gradient(90deg,#762d25,#c35a3e,#70241f);clip-path:polygon(30% 100%,30% 22%,0 32%,50% 0,100% 32%,70% 22%,70% 100%)}
.spring-pagoda b{position:absolute;left:15%;top:34%;width:70%;height:7%;background:#e7a15c;box-shadow:0 0 10px #ffcf8a}.spring-pagoda b:nth-child(2){top:56%}.spring-pagoda b:nth-child(3){top:77%}
.spring-hill{position:absolute;bottom:11%;width:55%;height:32%;border-radius:50% 50% 0 0;background:linear-gradient(#8cc98d,#3c875f)}
.hill-left{left:-8%}.hill-right{right:-12%;height:25%}
.sakura-tree{position:absolute;bottom:12%;left:0;width:8%;height:43%;border-left:5px solid #69483e}
.sakura-tree:before{content:"";position:absolute;left:-42px;top:-20px;width:100px;height:90px;border-radius:50%;background:radial-gradient(circle,#fff2f7 0 18%,#f7a9c6 48%,#d75d92 72%,transparent 74%);filter:drop-shadow(0 0 12px #ffb6d5)}
.spring-bridge{position:absolute;bottom:12%;left:22%;width:45%;height:18%;border-top:8px solid #c74d55;border-radius:50% 50% 0 0;filter:drop-shadow(0 0 9px #ff9da4)}

/* Default: futuristic portal, planet and crystalline structures */
.seasonal-environment[data-theme="default"]{--scene-accent:#42d9ff}
.seasonal-environment[data-theme="default"] .environment-sky{background:radial-gradient(ellipse at 50% 65%,#123c83,#07142f 55%,#020817)}
.sci-planet{position:absolute;right:17%;top:10%;width:clamp(90px,17vw,230px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 28%,#a9edff,#2269d8 38%,#07143d 72%);box-shadow:0 0 45px #188effaa}
.sci-ring{position:absolute;right:8%;top:24%;width:36%;height:18%;border:5px solid #37caff;border-radius:50%;transform:rotate(-18deg);box-shadow:0 0 22px #2b9dff}
.sci-platform{position:absolute;bottom:12%;left:28%;width:44%;height:16%;border:3px solid #38cfff;border-radius:50%;box-shadow:0 0 40px #0ca9ff,inset 0 0 28px #197bff77;background:#0c4d9b66}
.sci-crystal{position:absolute;bottom:16%;left:10%;width:clamp(12px,2vw,30px);aspect-ratio:1;background:linear-gradient(135deg,#9ffaff,#1765d6 55%,#081a4d);clip-path:polygon(50% 0,100% 35%,75% 100%,25% 100%,0 35%);filter:drop-shadow(0 0 12px #2cbcff);animation:float-particle 5s infinite alternate}

/* Japanese spring garden details: torii gate, lanterns and reflective pond */
.spring-torii{position:absolute;left:23%;bottom:13%;width:19%;height:28%;border-left:9px solid #b93d4c;border-right:9px solid #b93d4c;border-top:10px solid #d65360;filter:drop-shadow(0 0 10px #ff8f9b88)}
.spring-torii:before{content:"";position:absolute;left:-17%;top:-14%;width:134%;height:9px;border-radius:50%;background:#d65360;box-shadow:0 0 12px #ff9ba5}
.spring-torii:after{content:"";position:absolute;left:15%;right:15%;top:40%;height:7px;background:#d65360}
.spring-lantern{position:absolute;bottom:19%;width:clamp(12px,2vw,24px);height:clamp(24px,4vw,44px);border-radius:7px;background:linear-gradient(90deg,#a83d35,#f5b76b,#a83d35);box-shadow:0 0 20px #ffb66a;animation:lantern-glow 3s ease-in-out infinite alternate}
.lantern-left{left:17%}.lantern-right{right:29%}
.spring-pond{position:absolute;bottom:0;left:0;width:100%;height:15%;background:linear-gradient(180deg,#7fc5dfaa,#234e70);clip-path:polygon(0 35%,20% 15%,42% 38%,65% 8%,84% 30%,100% 12%,100% 100%,0 100%);opacity:.85}
@keyframes lantern-glow{from{filter:brightness(.8);box-shadow:0 0 9px #ffb66a}to{filter:brightness(1.35);box-shadow:0 0 24px #ffb66a}}

@media(max-width:700px){.environment-moon{width:62px;top:9%;right:7%}.winter-cabin{height:38px}.pine-tree{height:105px}.haunted-castle{left:30%;width:40%}.spring-pagoda{right:4%;width:25%}.heart-arch{left:28%;width:44%}}
@media(prefers-reduced-motion:reduce){.seasonal-environment *{animation:none!important}}
</style>
