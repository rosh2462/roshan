/* One native-WebGL field: emission -> spiral -> native title -> BMW photograph.
 * No RAF, input interception, image fetch, texture, dependency, or per-frame
 * particle loop. The owner supplies both clocks and the live DOM rectangles. */
(() => {
  const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, Number(value) || 0));
  const seeded = (seed) => () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let value = Math.imul(seed ^ seed >>> 15, 1 | seed);
    value = (value + Math.imul(value ^ value >>> 7, 61 | value)) ^ value;
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
  function distributed(index) {
    let result = 0, scale = 0.5;
    while (index) { result += (index & 1) * scale; index >>>= 1; scale *= 0.5; }
    return result;
  }
  const vertexSource = `
    precision highp float;
    attribute vec4 aSeed;
    attribute float aId;
    attribute vec2 aText;
    attribute vec2 aBMW;
    attribute vec3 aBMWColor;
    uniform vec2 uViewport;
    uniform vec2 uPointer;
    uniform float uInputActive;
    uniform vec4 uTitleRect;
    uniform vec4 uCopyRect;
    uniform vec4 uBMWRect;
    uniform float uTime;
    uniform float uProgress;
    uniform float uTransition;
    uniform float uHandoff;
    uniform float uBMWProgress;
    uniform vec2 uFlow;
    uniform vec3 uNativeLight;
    uniform float uMobile;
    uniform float uAmbientCount;
    uniform float uDpr;
    uniform float uOpening;
    uniform float uOpenDur;
    uniform float uPointBase;
    uniform float uVisit;
    varying mediump vec3 vColor;
    varying mediump float vAlpha;
    varying mediump float vGlow;
    varying mediump float vPx;
    varying mediump float vDisc;
    varying mediump float vR;
    varying mediump float vBloom;
    varying mediump float vEdge;
    varying mediump float vSoft;
    varying mediump float vHalo;
    float ease(float a, float b, float value) {
      float t = clamp((value - a) / max(0.0001, b - a), 0.0, 1.0);
      return t * t * (3.0 - 2.0 * t);
    }
    vec2 screen(vec2 pixel) { return vec2(pixel.x - uViewport.x * 0.5, uViewport.y * 0.5 - pixel.y); }
    void main() {
      float pi = 3.14159265;
      float p = uProgress;
      float t = uTransition;
      float foreground = 1.0 - aSeed.z;
      float ambient = 1.0 - step(uAmbientCount, aId);
      vec2 titleCenter = screen(uTitleRect.xy + uTitleRect.zw * 0.5);
      vec2 titlePoint = screen(uTitleRect.xy + aText * uTitleRect.zw);
      vec2 carCenter = screen(uBMWRect.xy + uBMWRect.zw * 0.5);
      vec2 carPoint = screen(uBMWRect.xy + aBMW * uBMWRect.zw);

      // Accelerated descent from above the viewport bends into an unequal
      // spiral. No wrapped time or spawning: each immutable ID keeps its path.
      float descent = clamp((p - aSeed.y * 0.065) / 0.255, 0.0, 1.0);
      descent = descent * descent * (2.0 - descent);
      // Under one unhurried turn (once 1.3 turns), so the vortex reads as a drift.
      float orbitClock = ease(0.08, 0.62, p);
      float angle = aSeed.x * pi * 2.0 + orbitClock * pi * 1.6 + aSeed.w * 0.7;
      float radius = mix(0.36, 0.43, uMobile) * uViewport.x * (0.32 + aSeed.y * 0.68);
      radius *= 1.0 - ease(0.25, 0.71, p) * 0.38;
      float depth = 0.55 + aSeed.z * 1.3 + sin(angle) * 0.26;
      float lens = 1.45 / (1.0 + depth * 0.55);
      vec2 orbit = titleCenter + vec2(
        cos(angle) * radius * lens - uViewport.x * 0.035,
        sin(angle) * mix(uViewport.y * 0.21, uViewport.y * 0.17, uMobile)
          * (0.42 + aSeed.y * 0.58) * lens + cos(angle * 0.5) * uViewport.y * 0.042);
      vec2 emission = vec2((aSeed.x - 0.5) * uViewport.x * 0.86,
        uViewport.y * (0.63 + aSeed.w * 0.47));
      vec2 intro = mix(emission, orbit, descent);
      intro.x += sin(descent * pi) * uViewport.x * (aSeed.z - 0.45) * 0.21;
      // Native title wipe uses the same x-delayed soft band. The point title
      // settles first, then gives way to the original sharp DOM glyphs.
      float assembly = ease(0.33 + aText.x * 0.13 + aSeed.z * 0.045,
        0.72 + aText.x * 0.09 + aSeed.z * 0.025, p);
      intro = mix(intro, titlePoint, assembly);
      // After the site's opening (js/opening.js) these points are the stream's own dust, in the
      // opening's tunnel exactly as it drew it (its shape, its lens, its pace, its size and
      // brightness), flowing on at you and past you. The name is made of the dust that comes up
      // out of the dark behind it: each mote leaves the stream at the stream's own speed and slows
      // as dust in air does (critically damped: no stop, no turn back, no overshoot), coming to
      // rest a little way down the tunnel as its letter, with a breath of air in it on the way.
      // Nothing gathers in or shrinks: everything keeps moving the way the stream moved. And
      // the camera's focus settles on the name as it forms, so dust passing close goes soft.
      float tauO = p * uOpenDur;
      float rateO = 2.2 * (0.6 + 0.5 * aSeed.w);
      float phO = fract(aSeed.y * 7.31 + aSeed.z * 3.17);
      float angO = aSeed.x * pi * 2.0;
      float RO = (0.09 + 0.07 * sqrt(aSeed.z)) * mix(1.0, max(1.0, uViewport.x / uViewport.y), 0.35);
      float FO = uViewport.x < uViewport.y ? 1.664 : 2.747;
      float projO = FO * uViewport.y * 0.5;
      // Only as many are in the stream as the opening had; the rest are still in the dark beyond
      // its far end. Those come up out of it at once (the name's middle first); the ones in the
      // stream go on past you first, and come round again out of the dark.
      float shownO = step(fract(aSeed.w * 13.1 + aSeed.x * 3.3), 0.33);
      // (one after another, over most of a second, so the letters build up as the dust settles)
      float leaveO = mix(0.03 + 0.8 * fract(aSeed.z * 5.71 + aSeed.y * 1.37) + 0.14 * abs(aText.x - 0.5),
        (1.0 - phO) / rateO, shownO);
      float leftO = leaveO;
      float zLeft = -3.0 - 0.6 * fract(aSeed.y * 5.3 + aSeed.w * 2.9);
      float zName = -1.8;
      vec3 goalO = vec3(titlePoint * -zName / projO, zName);
      // (from the dark behind its own letter, a little in towards the stream: so it comes to you
      // out of the depth, nearly where it will rest, rather than the name being drawn in or out)
      vec3 awayO = vec3(mix(goalO.xy * zLeft / zName, vec2(cos(angO), sin(angO) * 0.78) * RO, 0.18), zLeft) - goalO;
      float speedO = 2.4 * rateO;
      float wO = max(5.2, 1.15 * speedO / max(0.05, -awayO.z));
      float sO = max(0.0, tauO - leftO);
      float kO = exp(-wO * sO);
      vec3 flightO = goalO + (awayO + (vec3(0.0, 0.0, speedO) + wO * awayO) * sO) * kO;
      float airO = wO * sO * exp(1.0 - wO * sO);
      flightO.xy += vec2(sin(aSeed.w * 37.0 + sO * 2.1), cos(aSeed.x * 41.0 + sO * 1.7)) * 0.03 * airO;
      float settleO = 1.0 - (1.0 + wO * sO) * kO;
      vec3 streamO = vec3(cos(angO) * RO, sin(angO) * RO * 0.78, -0.06 - 2.4 * (1.0 - fract(phO + rateO * tauO)));
      vec3 atO = tauO >= leftO ? flightO : mix(vec3(streamO.xy, -3.6), streamO, shownO);
      vec2 tunnelO = atO.xy * projO / -atO.z;
      // as the opening drew it: out of the dark far away, gone just before it reaches you, and only
      // as many in the stream as the opening had (the rest come up out of the dark as the name)
      float lifeO = tauO >= leftO ? smoothstep(-3.0, -2.1, atO.z)
        : smoothstep(-2.4, -1.32, atO.z) * (1.0 - smoothstep(-0.35, -0.08, atO.z));
      float alphaO = lifeO * mix(1.3, 0.95, settleO) * smoothstep(0.0, 0.46, tauO);
      // Its size as the opening drew it (in device pixels), a little finer once at rest, and the
      // camera's depth of field: in focus at the name once it has racked there, and the further
      // from it, the wider the same light spreads (a soft disc, as a lens draws it).
      float sizeO = min((0.0028 + 0.0028 * aSeed.w) * projO / -atO.z * uDpr, 9.0);
      // (a speck of dust is finer than a pixel or two: a larger one is a near one, out of focus,
      // its light spread wider and fainter, never a big hard disc)
      float coreO = mix(min(0.3 * sizeO, 1.2), 0.7 * uDpr, settleO);
      float spreadO = sqrt(max(0.09 * sizeO * sizeO - coreO * coreO, 0.0)) * (1.0 - settleO);
      float focusO = smoothstep(0.12, 0.9, tauO);
      float cocO = min(1.7 * abs(1.0 / -atO.z - 1.0 / -zName) * focusO, 3.2) * uDpr;
      intro = mix(intro, tunnelO, uOpening);
      assembly = mix(assembly, settleO, uOpening);
      float nativeTitle = ease(0.72 + aText.x * 0.20, 0.80 + aText.x * 0.20, p);
      float ambientMix = ease(0.83, 1.0, p) * ambient;
      // A sparse depth field, never an orbit or outline around the name.
      // Immutable seeds keep it continuous when scrolling reverses.
      vec2 idle = vec2((aSeed.x - 0.5) * uViewport.x * 0.90,
        (0.5 - (0.16 + aSeed.y * 0.68)) * uViewport.y);
      idle += vec2(sin(uTime * 0.19 + aSeed.w * 6.0),
        cos(uTime * 0.16 + aSeed.z * 7.0)) * (3.0 + foreground * 4.0);
      intro = mix(intro, idle, ambientMix);
      float introAlpha = mix(0.64 + foreground * 0.25, 0.91, assembly)
        * (1.0 - nativeTitle);
      introAlpha = mix(introAlpha, alphaO * (1.0 - nativeTitle), uOpening);
      vec2 fromCopy = abs(idle - screen(uCopyRect.xy + uCopyRect.zw * 0.5)) - uCopyRect.zw * 0.5;
      float copySpace = smoothstep(8.0, 34.0, max(fromCopy.x, fromCopy.y));
      float quietAlpha = (0.12 + foreground * 0.22) * copySpace * ease(0.94, 1.0, p);
      introAlpha = mix(introAlpha, quietAlpha, ambientMix);
      // ---- The light on the dust ----
      // Each mote is a flake: a tiny flat mirror, tumbling as it flies and turning slowly once at
      // rest. It is lit a little by the key light whichever way it faces, and flashes only while
      // its face turns between the light and you (a narrow highlight), so the dust sparkles as
      // real dust in a beam of light does, never twice the same. The light comes from a new side
      // on every visit, drifts slowly, and follows the pointer.
      float azL = uVisit * 6.2832 + uTime * 0.06 + uPointer.x * 1.1 * uInputActive;
      vec3 lightL = normalize(vec3(cos(azL) * 0.8, sin(azL) * 0.5 + 0.55 - uPointer.y * 0.35 * uInputActive, 0.75));
      float turnL = 0.6 + 0.8 * fract(aSeed.y * 9.1);
      float tumbleL = (uTime * 0.25 + 5.0 * (1.0 - assembly) + uOpening * min(tauO, leftO) * 1.4) * turnL;
      float thL = aSeed.x * 6.2832 + tumbleL;
      float phL = aSeed.w * 6.2832 + tumbleL * 0.73 * (fract(aSeed.z * 3.3) > 0.5 ? 1.0 : -1.0);
      vec3 normalL = vec3(sin(thL) * cos(phL), sin(thL) * sin(phL), cos(thL));
      float glintL = pow(abs(dot(normalL, normalize(lightL + vec3(0.0, 0.0, 1.0)))), 40.0);
      float diffuseL = abs(dot(normalL, lightL));
      float shineL = mix(mix(0.2 + 0.8 * diffuseL * diffuseL + 3.6 * glintL, 0.85 + 0.2 * diffuseL + 1.1 * glintL, assembly),
        0.2 + 0.8 * diffuseL * diffuseL + 3.6 * glintL, ambientMix);
      introAlpha *= shineL;

      // ---- The journey into the headlamps, in BMW scroll progress (bp) ----
      // The name evaporates left to right (bp .012-.11), sharing its band
      // with the native DOM mask. Each released point lifts out of its glyph
      // and hovers a moment, then arcs to its lamp, arriving in contour order
      // so the brow and corona are drawn like a line (bp .125-.215). The
      // outline holds, charging, until the photograph's own lamps ignite
      // (from .245) and take the energy over. Everything is a function of bp
      // or of its glide clocks (which follow it and equal it at rest), so
      // reversing the scroll reverses the flight exactly.
      float bp = uBMWProgress;
      // A restrained subset carries energy all the way; the rest of the name
      // rises as embers and fades, never packed into two balls.
      float carriesEnergy = 1.0 - step(0.30, aSeed.z);
      // The flight runs on the root's glide clocks (uFlow: quick, slow), not
      // on raw scroll: deeper points trail on the slower one, so the stream
      // layers by depth and eases after each notch or flick. Release is never
      // later than flight, so reversing returns points before the DOM wipe
      // restores their glyphs. Both clocks equal bp whenever scrolling rests.
      float depthLayer = mix(aSeed.z, aSeed.z / 0.30, carriesEnergy);
      float nearness = 1.0 - depthLayer;
      float flight = mix(uFlow.x, uFlow.y, depthLayer * 0.85);
      float lift = max(uFlow.x, flight);
      float releaseAt = 0.012 + aText.x * 0.070 + aSeed.w * 0.010;
      float release = ease(releaseAt, releaseAt + 0.022, lift);
      float rightLamp = step(0.5, aBMW.x);
      float side = mix(-1.0, 1.0, rightLamp);
      // aBMW contains the native corona/brow centerline UV.
      vec2 lampPoint = screen(uBMWRect.xy + aBMW * uBMWRect.zw);
      vec2 sourcePoint = mix(titlePoint, idle, ambient);
      // aSeed.x is also the measured distance along each LED contour.
      float traceAt = mix(0.125, 0.150, rightLamp) + aSeed.x * 0.065;
      float travelStart = releaseAt + 0.030 + aSeed.y * 0.018;
      float travelEnd = max(traceAt, travelStart + 0.045) + 0.010;
      float travel = ease(travelStart, travelEnd, flight) * carriesEnergy;
      // The lift: up and a little away from the name, with a slow living sway.
      float hover = ease(releaseAt, travelStart, lift);
      vec2 away = sourcePoint - titleCenter;
      away /= max(length(away), 1.0);
      float rise = mix(mix(16.0, 11.0, uMobile) + aSeed.y * 14.0, 34.0 + aSeed.y * 46.0, 1.0 - carriesEnergy);
      vec2 hovered = sourcePoint + (vec2(0.0, rise) + away * (6.0 + aSeed.z * 14.0)) * hover
        + vec2(sin(uTime * 0.9 + aSeed.w * 6.28), cos(uTime * 0.8 + aSeed.x * 6.28)) * 2.4 * hover;
      float verticalGap = max(72.0, hovered.y - lampPoint.y);
      // Nearer points swing wider than deeper ones: a little parallax.
      float arc = mix(0.80, 1.10, nearness);
      vec2 control1 = hovered + vec2(side * uViewport.x * mix(0.085, 0.11, rightLamp) * arc,
        -max(26.0, verticalGap * 0.34));
      vec2 control2 = lampPoint + vec2(side * uViewport.x * mix(0.045, 0.06, rightLamp) * arc,
        max(26.0, verticalGap * 0.29));
      float inverseTravel = 1.0 - travel;
      vec2 curved = inverseTravel * inverseTravel * inverseTravel * hovered
        + 3.0 * inverseTravel * inverseTravel * travel * control1
        + 3.0 * inverseTravel * travel * travel * control2
        + travel * travel * travel * lampPoint;
      float travelPulse = sin(travel * pi);
      float depthPulse = 1.0 / (1.0 + (0.4 + aSeed.w * 1.2) * travelPulse * 0.38);
      vec2 curveCenter = mix(hovered, lampPoint, travel);
      curved = curveCenter + (curved - curveCenter) * depthPulse;
      curved += vec2((aSeed.x - 0.5) * mix(15.0, 10.0, uMobile),
        sin(aSeed.w * 6.0 + travel * 2.0) * mix(5.0, 3.5, uMobile)) * travelPulse;
      // A slow, coherent current (the curl of a drifting cellular field)
      // bends the streams like smoke. Neighbours share it, and it vanishes
      // at both ends of the flight, so glyph and lamp registration stay exact.
      vec2 cell = curved * vec2(0.0058, 0.0071) + vec2(uTime * 0.045, -uTime * 0.035);
      vec2 fine = vec2(cell.x + cell.y, cell.y - cell.x) * 2.1 + vec2(1.7, -0.6);
      vec2 current = vec2(sin(cell.x * 1.3) * cos(cell.y), -1.3 * cos(cell.x * 1.3) * sin(cell.y))
        + vec2(sin(fine.x) * cos(fine.y), -cos(fine.x) * sin(fine.y)) * 0.45;
      curved += current * travelPulse * mix(24.0, 15.0, uMobile) * (0.75 + aSeed.y * 0.5);
      float converge = ease(traceAt - 0.008, travelEnd, flight) * carriesEnergy;
      vec2 journey = mix(sourcePoint, curved, release);
      journey = mix(journey, lampPoint, converge);
      // A short seeded tail remains above each lens while its leaders arrive;
      // it contracts completely into the photograph's measured LED contours.
      journey += normalize(control2 - lampPoint) * pow(aSeed.y, 1.5)
        * mix(34.0, 24.0, uMobile) * ease(0.10, 0.15, flight) * (1.0 - converge) * carriesEnergy;
      // Charging: the drawn outline brightens toward ignition, a slow wave
      // running along it, and flares as the real lamp takes over.
      float charge = ease(0.19, 0.25, bp) * converge;
      float shimmer = 0.5 + 0.5 * sin(uTime * 2.4 - aSeed.x * 18.0);
      float nativeLamp = mix(uNativeLight.y, uNativeLight.z, rightLamp);
      float nativeContribution = clamp(uNativeLight.x * mix(1.0, 1.55, nativeLamp), 0.0, 1.0);
      float lampHandoff = ease(0.28, 0.94, nativeContribution);
      float flare = sin(lampHandoff * pi) * converge;
      float ember = ease(releaseAt, releaseAt + 0.018, lift) * (1.0 - ease(releaseAt + 0.02, releaseAt + 0.085, lift));
      // A bright front runs across the name as each glyph lets go.
      float releaseFlash = sin(release * pi) * (1.0 - travel);
      float consumed = (1.0 - carriesEnergy) * 0.26 * ember * (1.0 + releaseFlash * 0.9);
      float energy = carriesEnergy * mix(0.62, mix(0.66, 0.54, uMobile), converge);
      energy *= 1.0 + releaseFlash * 0.7 + charge * (0.20 + 0.25 * shimmer) + flare * 0.55;
      float bridgeAlpha = release * (consumed + energy);
      // Deeper points read a little fainter in flight; all match at the lamps.
      bridgeAlpha *= mix(1.0, mix(0.72, 1.0, nearness), travelPulse);
      // Transfer energy only as this lamp's original photographed light
      // strengthens, rather than dimming both patterns on a separate clock.
      bridgeAlpha *= (1.0 - lampHandoff) * (1.0 - ease(0.92, 1.0, uHandoff));
      float bridgeMix = ease(0.0, 0.04, t);
      vec2 point = mix(intro, journey, bridgeMix);
      float alpha = mix(introAlpha, bridgeAlpha, bridgeMix);

      // Tiny autonomous/input displacement is zero for settled glyphs and
      // the exact BMW endpoint. Scrolling backwards reproduces registration.
      float motion = mix((1.0 - assembly) * 0.7 * (1.0 - uOpening) + ambientMix,
        ease(releaseAt, releaseAt + 0.03, lift) * (1.0 - max(travel, converge)) * 0.50, bridgeMix);
      point += vec2(sin(uTime * 0.50 + aSeed.w * 6.0), cos(uTime * 0.43 + aSeed.y * 5.0)) * motion * 3.3;
      point += vec2(uPointer.x, -uPointer.y) * vec2(5.0, 3.5)
        * (foreground - 0.5) * uInputActive * (1.0 - uMobile)
        * ambientMix * (1.0 - bridgeMix);
      vec2 cursor = vec2(uPointer.x, -uPointer.y) * uViewport * 0.5;
      vec2 delta = point - cursor;
      float distance = length(delta);
      float influence = 1.0 - smoothstep(0.0, mix(145.0, 110.0, uMobile), distance);
      vec2 outward = delta / max(distance, 1.0);
      point += (outward * 0.88 + vec2(-outward.y, outward.x) * 0.22)
        * influence * influence * motion * 18.0 * uInputActive * (1.0 - uMobile);
      gl_Position = vec4(point * 2.0 / uViewport, 0.0, 1.0);
      float pearl = step(0.97, aSeed.y) * (1.0 - uOpening);
      float pointSize = uPointBase * (0.77 + foreground * 0.36) * mix(lens, 1.0, assembly);
      pointSize = mix(pointSize, uPointBase * 1.2, pearl * (1.0 - assembly));
      pointSize = mix(pointSize, 0.95 + foreground * 0.55, ambientMix);
      pointSize = mix(pointSize, (1.25 + aSeed.w * 0.20 + (charge * 0.45 + flare * 0.6) * carriesEnergy)
        * mix(1.0, mix(0.80, 1.18, nearness), travelPulse * carriesEnergy), bridgeMix);
      float minimumSize = mix(mix(1.35, 1.65, uMobile), 0.8, ambientMix);
      // Points on the drawn LED outline carry a soft halo, so the contour
      // reads as light rather than wire; the sprite grows, its core doesn't.
      float glow = clamp(converge * 0.55 + charge * 0.30 + flare * 0.45, 0.0, 1.0) * bridgeMix;
      float discSize = clamp(pointSize, mix(minimumSize, 0.84, bridgeMix), 2.6) * (1.0 + 1.7 * glow) * uDpr;
      // A crisp mote (its own edge, antialiased to the pixel, never a soft blob): the opening's
      // dust at its own size and focus, the rest at the size they always had. One finer than a
      // pixel is a pixel, dimmer. Out of focus, the same light spreads over a wider disc. A glint
      // blooms, as a bright point does in a lens. (The BMW journey keeps its own light.)
      float onOpen = uOpening * (1.0 - ambientMix);
      float coreR = mix(discSize * 0.36, coreO, onOpen);
      float blurR = sqrt(cocO * cocO + spreadO * spreadO) * onOpen;
      float spotR = sqrt(coreR * coreR + blurR * blurR);
      float lightK = pow(coreR / spotR, 1.6) * min(1.0, coreR * coreR * 4.0);
      spotR = max(spotR, 0.5);
      float softO = 1.0 - bridgeMix;
      alpha *= mix(1.0, lightK, softO);
      vHalo = 0.3 * pow(glintL, 1.5) * mix(1.0, 0.45, assembly) * softO * lightK;
      vBloom = 2.0 * uDpr;
      gl_PointSize = softO > 0.001 ? max(discSize, max(2.0 * spotR + 2.0 + blurR, vHalo > 0.01 ? 6.0 * vBloom : 0.0)) : discSize;
      vPx = gl_PointSize; vDisc = discSize; vR = spotR; vSoft = softO; vEdge = 1.0 + 0.6 * blurR;
      vGlow = glow;
      vec2 rim = uViewport * 0.5 - abs(point);
      alpha *= ease(0.0, min(uViewport.x, uViewport.y) * 0.018, min(rim.x, rim.y));
      vAlpha = alpha;
      vec3 gold = mix(vec3(1.0, 0.74, 0.39), vec3(0.80, 0.86, 0.96), aSeed.w * 0.40);
      vec3 titleColor = vec3(0.94, 0.95, 0.98);
      vec3 energyColor = mix(vec3(0.91, 0.74, 0.47), vec3(0.75, 0.88, 1.0), ease(0.02, 0.18, lift));
      energyColor = mix(energyColor, vec3(0.88, 0.95, 1.0), clamp(charge * 0.45 + flare * 0.5, 0.0, 1.0));
      // after the opening: the tunnel's warm gold while it flies, white only as it lands
      gold = mix(gold, mix(vec3(1.0, 0.82, 0.6), vec3(1.0, 0.92, 0.8), step(0.85, aSeed.w)), uOpening);
      vColor = mix(gold, titleColor, mix(assembly, smoothstep(0.55, 1.0, settleO), uOpening));
      vColor = mix(vColor, vec3(0.69, 0.76, 0.84), ambientMix);
      // (a glint is the light's own colour, a little warmer than white)
      vColor = mix(vColor, vec3(1.0, 0.96, 0.9), clamp(glintL * 0.7, 0.0, 1.0));
      vColor = mix(vColor, energyColor, bridgeMix);
    }
  `;
  const fragmentSource = `
    precision mediump float;
    varying mediump vec3 vColor;
    varying mediump float vAlpha;
    varying mediump float vGlow;
    varying mediump float vPx;
    varying mediump float vDisc;
    varying mediump float vR;
    varying mediump float vBloom;
    varying mediump float vEdge;
    varying mediump float vSoft;
    varying mediump float vHalo;
    void main() {
      // (in device pixels, so the disc is the one it always was, whatever size the sprite is)
      float r = length(gl_PointCoord - vec2(0.5)) * vPx;
      float core = 1.0 - smoothstep(0.24 * vDisc, 0.5 * vDisc, r * (1.0 + 1.7 * vGlow));
      float halo = 1.0 - smoothstep(0.0, 0.5 * vDisc, r);
      float disc = core + halo * halo * 0.32 * vGlow;
      // (a lens draws a mote out of focus as a disc with a slightly brighter rim)
      float edge = clamp((vR - r) / vEdge + 0.5, 0.0, 1.0) * (vR > 2.0 ? 0.82 + 0.3 * smoothstep(0.55 * vR, vR, r) : 1.0);
      float mote = edge + vHalo * exp(-r * r / (2.0 * vBloom * vBloom));
      float alpha = mix(disc, mote, vSoft) * vAlpha;
      if (alpha < 0.004) discard;
      gl_FragColor = vec4(vColor * alpha, min(alpha, 1.0));
    }
  `;

  // Raster only at layout/font changes. Text-node Range geometry preserves the
  // native baseline, kerning and letter spacing; decorative cat is excluded.
  function sampleTitle(element) {
    if (!element) throw new Error('Hero flow title is missing');
    const box = element.getBoundingClientRect();
    if (!(box.width > 0 && box.height > 0)) throw new Error('Hero flow title has no measurable layout');
    const raster = document.createElement('canvas');
    const scale = Math.min(2, 2048 / box.width, 512 / box.height);
    raster.width = Math.ceil(box.width * scale); raster.height = Math.ceil(box.height * scale);
    const context = raster.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Hero flow title sampler is unavailable');
    context.scale(scale, scale); context.textBaseline = 'alphabetic'; context.fillStyle = '#fff';
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT), range = document.createRange();
    let node, characters = 0;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest('[aria-hidden="true"], script, style')) continue;
      const style = getComputedStyle(parent);
      if (style.display === 'none') continue;
      context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const metrics = context.measureText('Hg'), fontSize = parseFloat(style.fontSize) || 16;
      const ascent = metrics.fontBoundingBoxAscent ?? metrics.actualBoundingBoxAscent ?? fontSize * .8;
      const descent = metrics.fontBoundingBoxDescent ?? metrics.actualBoundingBoxDescent ?? fontSize * .2;
      for (let index = 0; index < node.length; index++) {
        const character = node.textContent[index];
        if (!character.trim()) continue;
        range.setStart(node, index); range.setEnd(node, index + 1);
        const rect = range.getBoundingClientRect();
        if (!(rect.width > 0 && rect.height > 0)) continue;
        const baseline = rect.top - box.top + (rect.height - ascent - descent) * .5 + ascent;
        context.fillText(style.textTransform === 'uppercase' ? character.toUpperCase() : character,
          rect.left - box.left, baseline); characters++;
      }
    }
    range.detach?.();
    const pixels = context.getImageData(0, 0, raster.width, raster.height).data, samples = [];
    for (let y = 0; y < raster.height; y++) {
      for (let x = 0; x < raster.width; x++) {
        if (pixels[(y * raster.width + x) * 4 + 3] >= 112)
          samples.push((x + .5) / raster.width, (y + .5) / raster.height);
      }
    }
    if (!samples.length || characters < 6) throw new Error('Hero flow title sampling produced no name');
    return { samples, characters, rect: [box.x, box.y, box.width, box.height] };
  }
  function decodeBMW(cache) {
    if (!cache?.packed || !(cache.count > 0) || (cache.stride && cache.stride !== 7))
      throw new Error('Hero flow BMW point cache is unavailable');
    const binary = atob(cache.packed), bytes = new Uint8Array(binary.length);
    for (let i = 0; i < bytes.length; i++) bytes[i] = binary.charCodeAt(i);
    if (bytes.length !== cache.count * 7) throw new Error('Hero flow BMW point cache has invalid length');
    return { count: cache.count, bytes, view: new DataView(bytes.buffer) };
  }
  const rectValues = (rect, fallback) => {
    const values = rect ? [rect.x ?? rect.left, rect.y ?? rect.top, rect.width, rect.height] : fallback;
    return values?.every(Number.isFinite) && values[2] > 0 && values[3] > 0 ? values : fallback;
  };

  // The lamps of assets/m4-front.webp, in its pixels: to each its brow and its two rings
  // (js/bmw/shoot-front.mjs prints them).
  const headlightPaths = [[[[178,1912],[194,1915],[211,1918],[228,1921],[245,1924],[262,1927],[279,1930],[296,1933],[313,1936],[331,1939],[348,1942],[366,1946],[384,1949],[402,1952],[420,1955]],[[322,1942],[325,1949],[328,1955],[330,1962],[331,1969],[331,1976],[331,1983],[330,1990],[328,1997],[326,2004],[322,2010],[319,2016],[314,2021],[309,2026],[304,2031],[298,2035],[292,2038],[284,2037],[277,2037],[271,2036],[264,2035],[258,2034],[252,2034],[246,2033],[240,2032],[233,2031],[225,2030],[219,2026],[214,2021],[210,2016],[206,2010],[203,2004],[200,1997],[198,1990],[197,1983],[197,1976],[197,1969],[198,1962],[200,1955],[202,1949],[206,1942],[209,1936],[214,1931],[219,1926]],[[444,1963],[448,1969],[451,1975],[454,1981],[455,1988],[456,1994],[457,2001],[456,2008],[455,2014],[454,2021],[451,2027],[448,2033],[445,2039],[441,2044],[436,2049],[431,2053],[425,2056],[418,2056],[411,2056],[405,2056],[399,2056],[393,2056],[387,2056],[382,2056],[375,2056],[369,2056],[362,2056],[356,2053],[351,2049],[346,2044],[342,2039],[338,2033],[335,2027],[333,2021],[331,2014],[330,2008],[329,2001],[330,1994],[331,1988],[332,1981],[335,1975],[338,1969],[341,1963],[345,1958],[350,1953],[355,1949]]],[[[1648,1955],[1667,1952],[1686,1949],[1705,1946],[1724,1943],[1743,1939],[1762,1936],[1781,1933],[1799,1930],[1818,1927],[1836,1924],[1854,1921],[1873,1918],[1891,1914],[1909,1911]],[[1628,1964],[1624,1969],[1621,1975],[1618,1982],[1617,1988],[1616,1995],[1615,2002],[1616,2008],[1617,2015],[1618,2022],[1621,2028],[1624,2034],[1627,2040],[1632,2045],[1636,2050],[1642,2054],[1648,2057],[1655,2057],[1662,2057],[1668,2057],[1674,2057],[1680,2057],[1686,2057],[1692,2057],[1698,2057],[1705,2058],[1712,2058],[1718,2054],[1723,2050],[1728,2045],[1732,2040],[1736,2034],[1739,2028],[1742,2022],[1743,2015],[1745,2009],[1745,2002],[1745,1995],[1744,1988],[1742,1982],[1739,1975],[1736,1969],[1733,1964],[1728,1958],[1724,1954],[1718,1949]],[[1760,1942],[1756,1949],[1754,1956],[1752,1962],[1751,1970],[1750,1977],[1751,1984],[1752,1991],[1753,1998],[1756,2004],[1759,2011],[1763,2017],[1768,2022],[1773,2027],[1778,2032],[1784,2036],[1791,2039],[1798,2039],[1805,2038],[1812,2037],[1819,2036],[1825,2035],[1831,2035],[1837,2034],[1844,2033],[1851,2032],[1858,2031],[1865,2027],[1870,2022],[1874,2017],[1878,2011],[1881,2005],[1884,1998],[1886,1991],[1887,1984],[1888,1977],[1887,1970],[1886,1962],[1884,1956],[1882,1949],[1879,1943],[1875,1936],[1870,1931],[1865,1926]]]];
  const headlightContours = headlightPaths.map((paths, side) => {
    const segments = []; let total = 0;
    const ordered = side ? [paths[1], paths[2], paths[0]] : paths;
    for (const path of ordered) {
      for (let i = 1; i < path.length; i++) {
        const a = path[i - 1], b = path[i], length = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (!length) continue;
        segments.push({ a, b, start: total, length }); total += length;
      }
    }
    return { segments, total };
  });
  const mappedLampFields = new WeakSet();
  function assignHeadlightTargets(field) {
    if (mappedLampFields.has(field)) return;
    for (let offset = 0; offset < field.length; offset += 12) {
      const side = field[offset + 5] >= .48 + field[offset + 3] * .08 ? 1 : 0;
      const contour = headlightContours[side], distance = field[offset] * contour.total;
      let low = 0, high = contour.segments.length - 1;
      while (low < high) {
        const middle = (low + high) >>> 1, segment = contour.segments[middle];
        if (distance >= segment.start + segment.length) low = middle + 1; else high = middle;
      }
      const segment = contour.segments[low], along = (distance - segment.start) / segment.length;
      // Only these dormant entry target slots change. Seed, ID, native title
      // targets and cache colors retain their original exact Float32 values.
      field[offset + 7] = (segment.a[0] + (segment.b[0] - segment.a[0]) * along) / 2160;
      field[offset + 8] = (segment.a[1] + (segment.b[1] - segment.a[1]) * along) / 3840;
    }
    mappedLampFields.add(field);
  }

  window.createHeroFlow = ({ canvas, hero, title, onError } = {}) => {
    if (!canvas || !hero || !title) throw new Error('Hero flow requires canvas, hero and title');
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false,
      stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
    if (!gl) throw new Error('Hero flow WebGL is unavailable');
    const memory = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
    const mobile = matchMedia('(pointer: coarse)').matches || innerWidth <= 720;
    const low = memory <= 2 || cores <= 2;
    const cache = decodeBMW(window.HeroBMWPoints);
    const initialCount = Math.min(cache.count, low ? 2000 : mobile ? 3500 : 6000);
    const ambientCount = low ? 60 : mobile ? 76 : 108;
    // Every pixel the screen has (a 3x phone gets 3x), as the opening draws its stream: the dust
    // is the same dust on both sides of the handoff, and never softer than the page's type.
    const dprCap = low ? 2 : 3;
    let dpr = Math.min(devicePixelRatio || 1, dprCap), count = initialCount;
    // where the light on the dust comes from: new on every visit
    const visit = Math.random();
    let width = 1, height = 1, frames = 0, drawCalls = 0, drawnCount = 0;
    let disposed = false, lost = false, error = null, ready = false;
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    let compileStarted = 0, compileMs = null;
    let lastProgress = 0, lastTransition = 0, lastHandoff = 0, lastTime = 0, lastScrollOffset = 0;
    let lastBMWProgress = 0, lastFlow = [0, 0], nativeLight = [0, 0, 0];
    let lastInputActive = 0;
    let previousTick = 0, slowFrames = 0, reductions = 0, pointerX = 0, pointerY = 0;
    let titleRect = [0, 0, 1, 1], copyRect = [0, 0, 1, 1], bmwRect = [0, 0, 1, 1], textCount = 0, textCharacters = 0;
    let field, fieldSignature = '', uploads = 0;
    const shaders = [], uniforms = {};
    let program, buffer;
    const reportError = (problem) => { error = String(problem?.message || problem); onError?.(problem); };
    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source); gl.compileShader(shader); shaders.push(shader); return shader;
    }
    function uploadField() {
      if (!ready || !field) return;
      assignHeadlightTargets(field);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, field, gl.STATIC_DRAW); uploads++;
    }
    function prepare() {
      if (ready) return true;
      if (disposed || lost) return false;
      if (parallel && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) return false;
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const detail = shaders.map(shader => gl.getShaderInfoLog(shader)).filter(Boolean).join('\n');
        throw new Error(`Hero flow link: ${gl.getProgramInfoLog(program) || detail || 'unknown shader error'}`);
      }
      for (const name of ['uViewport', 'uPointer', 'uInputActive', 'uTitleRect', 'uCopyRect', 'uBMWRect', 'uTime', 'uProgress',
        'uTransition', 'uHandoff', 'uBMWProgress', 'uFlow', 'uNativeLight', 'uMobile', 'uAmbientCount', 'uDpr', 'uPointBase', 'uOpening', 'uOpenDur', 'uVisit'])
        uniforms[name] = gl.getUniformLocation(program, name);
      buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.useProgram(program);
      const layout = [['aSeed', 4, 0], ['aId', 1, 16], ['aText', 2, 20], ['aBMW', 2, 28], ['aBMWColor', 3, 36]];
      for (const [name, size, offset] of layout) {
        const location = gl.getAttribLocation(program, name);
        if (location >= 0) { gl.enableVertexAttribArray(location); gl.vertexAttribPointer(location, size, gl.FLOAT, false, 48, offset); }
      }
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0); ready = true; uploadField();
      compileMs = performance.now() - compileStarted; return true;
    }
    // A phone's toolbar sliding away changes the height a little, frame after frame, on the very
    // first swipe. Making the drawing buffer again each time dropped frames and could blink, so
    // the canvas keeps its size (never stretched) until the height has settled.
    let slidAt = 0, slidTo = 0;
    // Once the headlamps have taken over there is nothing on it: after a few seconds its buffer (up to
    // 60 MB on a large tablet) is given back, and made again when the visitor comes back up.
    let parked = false, parking = 0;
    function park() {
      if (parked || parking) return;
      parking = setTimeout(() => {
        parking = 0;
        // (in a pause: it can hold the page for a moment)
        (window.SceneIdle ? window.SceneIdle.quiet(250, 8000) : Promise.resolve()).then(() => {
          if (disposed || lost || parked || lastHandoff < .999) return;
          parked = true; canvas.width = canvas.height = 1;
        });
      }, 3000);
    }
    window.SceneIdle?.holds('hero', () => {
      if (disposed || lost || parked || lastHandoff < .999) return;
      clearTimeout(parking); parking = 0; parked = true; canvas.width = canvas.height = 1;
    });
    // (the page has gone past the field without its last frame being drawn)
    function rest() { lastHandoff = 1; previousTick = 0; slowFrames = 0; park(); }
    function resizeViewport() {
      if (disposed || lost || parked || gl.isContextLost()) return;
      const nextWidth = Math.max(1, Math.round(canvas.parentElement?.clientWidth || document.documentElement.clientWidth || innerWidth));
      const nextHeight = Math.max(1, Math.round(canvas.parentElement?.clientHeight || innerHeight));
      if (mobile && frames && nextWidth === width && nextHeight !== height && Math.abs(nextHeight - height) < height * .25) {
        const now = performance.now();
        if (slidTo !== nextHeight) { slidTo = nextHeight; slidAt = now; }
        if (now - slidAt < 130) { canvas.style.height = `${height}px`; return; }
      }
      const pixelWidth = Math.round(nextWidth * dpr), pixelHeight = Math.round(nextHeight * dpr);
      if (width === nextWidth && height === nextHeight && canvas.width === pixelWidth && canvas.height === pixelHeight) return;
      width = nextWidth; height = nextHeight; canvas.style.height = '';
      canvas.width = pixelWidth; canvas.height = pixelHeight;
      gl.viewport(0, 0, pixelWidth, pixelHeight);
    }
    function resize() {
      if (disposed || lost) return;
      try {
        resizeViewport();
        const box = title.getBoundingClientRect(), style = getComputedStyle(title);
        titleRect = [box.x, box.y + (window.scrollY || 0), box.width, box.height];
        const signature = [box.width.toFixed(2), box.height.toFixed(2), style.font, style.letterSpacing,
          document.fonts?.status, document.documentElement.classList.contains('identity-fonts-ready')].join('|');
        if (!field || signature !== fieldSignature) {
          const sampled = sampleTitle(title), samples = sampled.samples, random = seeded(0x4EAF10);
          field = new Float32Array(initialCount * 12); textCount = samples.length / 2; textCharacters = sampled.characters;
          for (let i = 0; i < initialCount; i++) {
            const at = i * 7, textAt = Math.min(textCount - 1, Math.floor(distributed(i + 1) * textCount)) * 2;
            field.set([random(), random(), random(), random(), i, samples[textAt], samples[textAt + 1],
              cache.view.getUint16(at, true) / 65535, cache.view.getUint16(at + 2, true) / 65535,
              cache.bytes[at + 4] / 255, cache.bytes[at + 5] / 255, cache.bytes[at + 6] / 255], i * 12);
          }
          fieldSignature = signature; uploadField();
        }
        if (ready) {
          const issue = gl.getError();
          if (issue !== gl.NO_ERROR) throw new Error(`Hero flow resize WebGL error ${issue}`);
        }
      } catch (problem) { reportError(problem); throw problem; }
    }
    try {
      compileStarted = performance.now(); program = gl.createProgram();
      gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource)); gl.linkProgram(program);
      // Submit the link once while the nonblocking completion check polls.
      // Do not wait for GPU completion or delay the native loading fallback.
      gl.flush();
      resize(); if (!parallel) prepare();
    } catch (problem) {
      if (buffer) gl.deleteBuffer(buffer); if (program) gl.deleteProgram(program);
      shaders.forEach(shader => gl.deleteShader(shader)); reportError(problem); throw problem;
    }
    function render({ time = 0, progress = 0, transition = 0, handoff = 0, pointer = [0, 0],
      inputActive = 0,
      bmwProgress = 0, flow = null, nativeLight: nextLight = [0, 0, 0],
      bmwRect: nextBMW, titleRect: nextTitle, copyRect: nextCopy, scrollOffset = 0 } = {}) {
      if (disposed || lost || document.hidden) { previousTick = 0; return; }
      if (!ready) {
        try { if (!prepare()) return; }
        catch (problem) { reportError(problem); dispose(); throw problem; }
      }
      // No stretched old framebuffer while mobile browser chrome resizes.
      if (clamp(handoff) < .999) { if (parked) window.SceneIdle?.claim('hero'); parked = false; if (parking) { clearTimeout(parking); parking = 0; } }
      resizeViewport();
      lastProgress = clamp(progress); lastTransition = clamp(transition); lastHandoff = clamp(handoff);
      lastBMWProgress = clamp(bmwProgress);
      lastFlow = flow ? [clamp(flow[0]), clamp(flow[1])] : [lastBMWProgress, lastBMWProgress];
      nativeLight = [clamp(nextLight[0]), clamp(nextLight[1]), clamp(nextLight[2])];
      lastInputActive = clamp(inputActive);
      lastTime = Math.max(0, Number(time) || 0); lastScrollOffset = Math.max(0, Number(scrollOffset) || 0);
      titleRect = rectValues(nextTitle, titleRect); copyRect = rectValues(nextCopy, copyRect); bmwRect = rectValues(nextBMW, bmwRect);
      gl.clear(gl.COLOR_BUFFER_BIT); drawCalls = 0; drawnCount = 0;
      if (lastHandoff >= .999) { previousTick = 0; slowFrames = 0; park(); return; }
      const start = performance.now();
      const dt = previousTick ? Math.min(.05, Math.max(0, (start - previousTick) / 1000)) : .016;
      const targetX = clamp(pointer[0], -1, 1), targetY = clamp(pointer[1], -1, 1);
      const follow = 1 - Math.exp(-dt * (Math.abs(targetX) + Math.abs(targetY) < .001 ? 4.2 : 9));
      pointerX += (targetX - pointerX) * follow; pointerY += (targetY - pointerY) * follow;
      gl.useProgram(program); gl.uniform2f(uniforms.uViewport, width, height);
      gl.uniform2f(uniforms.uPointer, pointerX, pointerY); gl.uniform4f(uniforms.uTitleRect, ...titleRect);
      gl.uniform1f(uniforms.uInputActive, lastInputActive);
      gl.uniform4f(uniforms.uCopyRect, ...copyRect);
      gl.uniform4f(uniforms.uBMWRect, ...bmwRect); gl.uniform1f(uniforms.uTime, lastTime);
      gl.uniform1f(uniforms.uProgress, lastProgress); gl.uniform1f(uniforms.uTransition, lastTransition);
      gl.uniform1f(uniforms.uHandoff, lastHandoff); gl.uniform1f(uniforms.uMobile, mobile || width <= 720 ? 1 : 0);
      gl.uniform1f(uniforms.uBMWProgress, lastBMWProgress); gl.uniform2f(uniforms.uFlow, ...lastFlow);
      gl.uniform3f(uniforms.uNativeLight, ...nativeLight);
      gl.uniform1f(uniforms.uAmbientCount, ambientCount); gl.uniform1f(uniforms.uDpr, dpr);
      gl.uniform1f(uniforms.uOpening, window.HeroFromOpening ? 1 : 0);
      gl.uniform1f(uniforms.uOpenDur, window.HeroIntroState?.duration || 3);
      gl.uniform1f(uniforms.uPointBase, mobile ? 2.10 : 1.95);
      gl.uniform1f(uniforms.uVisit, visit);
      drawnCount = lastProgress >= .999 && lastTransition <= .00001 ? Math.min(count, ambientCount) : count;
      // the opening's dust is light, as the opening drew it: where motes cross, their light adds
      const light = window.HeroFromOpening && lastProgress < .999 && lastTransition <= .00001;
      if (light) gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      else gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.POINTS, 0, drawnCount); drawCalls = 1; frames++;
      const now = performance.now(), gap = previousTick ? now - previousTick : 0;
      const activelyMoving = lastProgress < .99 || (lastTransition > .001 && lastTransition < .90);
      if (gap >= 180 || !activelyMoving) slowFrames = 0;
      else slowFrames = gap > 55 || now - start > 12 ? slowFrames + 1 : Math.max(0, slowFrames - 2);
      previousTick = now;
      // (what is learnt here, the scenes further down start with: see js/scene-idle.js)
      if (mobile && slowFrames >= 20) window.SceneWeak = 1;
      if (!window.HeroIntroState?.noAdapt && activelyMoving && slowFrames >= 20 && reductions < 2) {
        count = Math.max(Math.min(initialCount, low ? 1500 : mobile ? 2000 : 3500), Math.floor(count * .75));
        reductions++; slowFrames = 0;   // (fewer motes, never a coarser picture)
      }
    }
    function contextLost(event) {
      // Preventing the default asks the browser to restore the context; the
      // owner rebuilds the field then (see contextLost on the reported error).
      event.preventDefault(); lost = true; drawCalls = 0;
      const problem = new Error('Hero flow WebGL context lost'); problem.contextLost = true;
      reportError(problem);
    }
    canvas.addEventListener('webglcontextlost', contextLost);
    function dispose() {
      if (disposed) return;
      disposed = true; drawCalls = 0; canvas.removeEventListener('webglcontextlost', contextLost);
      if (buffer) gl.deleteBuffer(buffer); if (program) gl.deleteProgram(program);
      shaders.forEach(shader => gl.deleteShader(shader)); gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
    return { render, resize, rest, dispose, stats: () => ({ width, height, dpr, particles: count, count, initialCount,
      ambient: ambientCount, drawnCount, drawCalls, gpuFrames: frames, textures: 0, buffers: ready && !disposed ? 1 : 0,
      pointer: [pointerX, pointerY], renderProgress: lastProgress, renderTransition: lastTransition, renderHandoff: lastHandoff,
      inputActive: lastInputActive, ambientLayout: 'sparse-depth-field', copyRect: [...copyRect],
      renderBMWProgress: lastBMWProgress, renderFlow: [...lastFlow], nativeLight: [...nativeLight],
      renderTime: lastTime, scrollOffset: lastScrollOffset, titleRect: [...titleRect], bmwRect: [...bmwRect],
      textSamples: textCount, textCharacters, carSamples: cache.count, uploads, qualityReductions: reductions,
      ready: ready && !disposed && !lost, parallelCompilation: Boolean(parallel), compileMs, error }) };
  };
})();
