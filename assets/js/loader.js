/* ============================================================
   PAGE LOADER ENGINE — Exact vector neon-draw -> plasma fill ->
   echo shockwave & ribbons -> volumetric glint pulse -> reveal
   Runs immediately inside <body> before external CDNs/images.
   ============================================================ */
(function initArPageLoader() {
    'use strict';
    if (window.__arLoaderActive) return;
    window.__arLoaderActive = true;

    var loader = document.getElementById('pageLoader');
    var canvas = document.getElementById('loaderCanvas');
    var echoSvg = document.getElementById('loaderEcho');
    var echoPath = document.getElementById('loaderEchoPath');
    var mistEl = document.getElementById('loaderMist');
    var ambientEl = document.getElementById('loaderAmbient');
    if (!loader || !canvas) return;

    document.body.classList.add('is-loading');

    var LOGO_W = 527;
    var LOGO_H = 473;
    var LOGO_CX = 255.5;
    var LOGO_CY = 239.5;
    var LOGO_COLOR = '#ff3b2f';
    var SVG_PATH = "M 44.50 425.64 L 44.07 423.50 C 48.85 413.17, 55.34 402.75, 61.92 393.50 C 78.77 368.01, 101.33 346.77, 125.50 328.32 L 153.50 309.36 L 188.50 289.47 L 223.50 272.29 L 243.50 262.93 L 244.53 261.50 C 243.38 256.14, 239.65 249.88, 236.50 245.28 L 233.50 245.19 L 224.37 249.50 L 222.28 249.50 L 222.61 247.50 L 231.86 231.50 L 239.50 218.12 L 247.74 203.50 C 249.51 199.63, 251.51 196.03, 254.50 193.19 C 257.84 196.64, 259.98 201.14, 262.30 205.50 L 284.50 243.30 C 291.55 241.40, 300.26 236.26, 306.50 232.20 L 328.50 217.48 C 342.22 207.40, 363.64 189.81, 359.14 170.50 C 357.99 165.07, 354.95 160.16, 350.50 156.82 C 341.14 149.61, 322.76 146.58, 311.28 147.50 L 311.50 150.40 L 322.22 169.50 C 325.64 174.90, 330.33 181.25, 331.12 187.50 C 328.84 191.62, 325.31 194.35, 321.50 197.18 C 314.71 202.93, 306.49 208.97, 298.50 212.85 L 294.50 212.95 C 290.49 208.72, 287.68 202.70, 284.89 197.50 L 265.27 163.50 L 257.10 148.50 L 255.50 147.20 L 187.50 265.90 L 140.50 293.41 L 116.50 309.39 L 108.76 315.50 L 106.50 315.86 C 107.71 309.95, 112.57 302.95, 115.77 297.50 L 130.86 271.50 L 167.65 207.50 L 255.50 53.59 C 259.48 57.90, 262.39 64.17, 265.26 69.50 L 289.50 111.11 L 318.50 112.24 L 347.50 117.09 L 370.50 125.28 C 403.61 143.59, 417.08 171.05, 399.82 207.50 C 392.71 220.44, 384.45 229.95, 374.24 240.50 C 361.26 252.65, 347.64 262.32, 332.50 271.54 L 321.50 277.75 L 309.50 283.98 L 308.06 285.50 L 348.50 357.61 L 346.50 358.87 L 317.50 355.02 C 309.16 353.84, 299.17 352.04, 291.50 348.74 L 266.50 304.80 C 257.89 306.56, 247.53 312.63, 239.50 316.69 L 226.50 322.91 L 214.50 328.76 L 212.99 330.50 C 218.25 336.65, 226.55 342.17, 233.50 346.37 C 269.71 371.03, 317.21 380.12, 360.50 380.01 L 384.50 379.41 L 387.28 378.50 L 350.80 313.50 L 340.16 294.50 L 339.90 291.50 L 376.50 266.11 C 379.85 269.68, 381.87 274.13, 384.33 278.50 L 396.30 299.50 L 429.10 356.50 L 452.07 396.50 L 462.42 414.50 L 467.50 422.96 L 467.85 425.50 L 395.50 426.15 L 338.50 425.72 C 317.05 423.53, 297.50 420.16, 276.50 415.74 C 254.00 408.39, 235.26 401.16, 214.50 389.56 L 186.50 369.95 L 169.50 355.47 C 163.16 357.67, 155.95 363.50, 150.50 367.80 C 136.16 378.42, 123.47 390.71, 112.16 404.50 L 103.39 416.50 C 101.54 419.98, 99.42 423.24, 96.50 425.83 L 44.50 425.64 Z";
    var SEGS = [[44.5,425.64,44.5,425.64,44.07,423.5,44.07,423.5],[44.07,423.5,48.85,413.17,55.34,402.75,61.92,393.5],[61.92,393.5,78.77,368.01,101.33,346.77,125.5,328.32],[125.5,328.32,125.5,328.32,153.5,309.36,153.5,309.36],[153.5,309.36,153.5,309.36,188.5,289.47,188.5,289.47],[188.5,289.47,188.5,289.47,223.5,272.29,223.5,272.29],[223.5,272.29,223.5,272.29,243.5,262.93,243.5,262.93],[243.5,262.93,243.5,262.93,244.53,261.5,244.53,261.5],[244.53,261.5,243.38,256.14,239.65,249.88,236.5,245.28],[236.5,245.28,236.5,245.28,233.5,245.19,233.5,245.19],[233.5,245.19,233.5,245.19,224.37,249.5,224.37,249.5],[224.37,249.5,224.37,249.5,222.28,249.5,222.28,249.5],[222.28,249.5,222.28,249.5,222.61,247.5,222.61,247.5],[222.61,247.5,222.61,247.5,231.86,231.5,231.86,231.5],[231.86,231.5,231.86,231.5,239.5,218.12,239.5,218.12],[239.5,218.12,239.5,218.12,247.74,203.5,247.74,203.5],[247.74,203.5,249.51,199.63,251.51,196.03,254.5,193.19],[254.5,193.19,257.84,196.64,259.98,201.15,262.3,205.5],[262.3,205.5,262.3,205.5,284.5,243.3,284.5,243.3],[284.5,243.3,291.55,241.4,300.26,236.26,306.5,232.19],[306.5,232.19,306.5,232.19,328.5,217.48,328.5,217.48],[328.5,217.48,342.22,207.4,363.64,189.81,359.14,170.5],[359.14,170.5,357.99,165.07,354.95,160.16,350.5,156.82],[350.5,156.82,341.14,149.61,322.76,146.58,311.28,147.5],[311.28,147.5,311.28,147.5,311.5,150.4,311.5,150.4],[311.5,150.4,311.5,150.4,322.22,169.5,322.22,169.5],[322.22,169.5,325.64,174.9,330.33,181.25,331.12,187.5],[331.12,187.5,328.84,191.62,325.31,194.35,321.5,197.18],[321.5,197.18,314.71,202.93,306.49,208.97,298.5,212.85],[298.5,212.85,298.5,212.85,294.5,212.95,294.5,212.95],[294.5,212.95,290.49,208.72,287.68,202.7,284.89,197.5],[284.89,197.5,284.89,197.5,265.27,163.5,265.27,163.5],[265.27,163.5,265.27,163.5,257.1,148.5,257.1,148.5],[257.1,148.5,257.1,148.5,255.5,147.2,255.5,147.2],[255.5,147.2,255.5,147.2,187.5,265.9,187.5,265.9],[187.5,265.9,187.5,265.9,140.5,293.41,140.5,293.41],[140.5,293.41,140.5,293.41,116.5,309.39,116.5,309.39],[116.5,309.39,116.5,309.39,108.76,315.5,108.76,315.5],[108.76,315.5,108.76,315.5,106.5,315.86,106.5,315.86],[106.5,315.86,107.72,309.95,112.57,302.95,115.77,297.5],[115.77,297.5,115.77,297.5,130.86,271.5,130.86,271.5],[130.86,271.5,130.86,271.5,167.65,207.5,167.65,207.5],[167.65,207.5,167.65,207.5,255.5,53.59,255.5,53.59],[255.5,53.59,259.48,57.9,262.39,64.17,265.26,69.5],[265.26,69.5,265.26,69.5,289.5,111.11,289.5,111.11],[289.5,111.11,289.5,111.11,318.5,112.24,318.5,112.24],[318.5,112.24,318.5,112.24,347.5,117.08,347.5,117.08],[347.5,117.08,347.5,117.08,370.5,125.28,370.5,125.28],[370.5,125.28,403.61,143.59,417.08,171.05,399.82,207.5],[399.82,207.5,392.71,220.44,384.45,229.95,374.24,240.5],[374.24,240.5,361.26,252.65,347.64,262.32,332.5,271.54],[332.5,271.54,332.5,271.54,321.5,277.75,321.5,277.75],[321.5,277.75,321.5,277.75,309.5,283.98,309.5,283.98],[309.5,283.98,309.5,283.98,308.06,285.5,308.06,285.5],[308.06,285.5,308.06,285.5,348.5,357.61,348.5,357.61],[348.5,357.61,348.5,357.61,346.5,358.87,346.5,358.87],[346.5,358.87,346.5,358.87,317.5,355.02,317.5,355.02],[317.5,355.02,309.17,353.84,299.17,352.04,291.5,348.75],[291.5,348.75,291.5,348.75,266.5,304.8,266.5,304.8],[266.5,304.8,257.89,306.56,247.53,312.63,239.5,316.69],[239.5,316.69,239.5,316.69,226.5,322.91,226.5,322.91],[226.5,322.91,226.5,322.91,214.5,328.76,214.5,328.76],[214.5,328.76,214.5,328.76,212.99,330.5,212.99,330.5],[212.99,330.5,218.25,336.65,226.55,342.17,233.5,346.37],[233.5,346.37,269.71,371.03,317.21,380.12,360.5,380.01],[360.5,380.01,360.5,380.01,384.5,379.41,384.5,379.41],[384.5,379.41,384.5,379.41,387.28,378.5,387.28,378.5],[387.28,378.5,387.28,378.5,350.8,313.5,350.8,313.5],[350.8,313.5,350.8,313.5,340.16,294.5,340.16,294.5],[340.16,294.5,340.16,294.5,339.9,291.5,339.9,291.5],[339.9,291.5,339.9,291.5,376.5,266.11,376.5,266.11],[376.5,266.11,379.85,269.68,381.87,274.13,384.33,278.5],[384.33,278.5,384.33,278.5,396.3,299.5,396.3,299.5],[396.3,299.5,396.3,299.5,429.1,356.5,429.1,356.5],[429.1,356.5,429.1,356.5,452.07,396.5,452.07,396.5],[452.07,396.5,452.07,396.5,462.42,414.5,462.42,414.5],[462.42,414.5,462.42,414.5,467.5,422.96,467.5,422.96],[467.5,422.96,467.5,422.96,467.85,425.5,467.85,425.5],[467.85,425.5,467.85,425.5,395.5,426.14,395.5,426.14],[395.5,426.14,395.5,426.14,338.5,425.72,338.5,425.72],[338.5,425.72,317.05,423.53,297.5,420.16,276.5,415.74],[276.5,415.74,254,408.39,235.26,401.16,214.5,389.56],[214.5,389.56,214.5,389.56,186.5,369.95,186.5,369.95],[186.5,369.95,186.5,369.95,169.5,355.47,169.5,355.47],[169.5,355.47,163.16,357.67,155.95,363.5,150.5,367.8],[150.5,367.8,136.16,378.42,123.47,390.7,112.16,404.5],[112.16,404.5,112.16,404.5,103.39,416.5,103.39,416.5],[103.39,416.5,101.54,419.98,99.42,423.24,96.5,425.82],[96.5,425.82,96.5,425.82,44.5,425.64,44.5,425.64]];

    if (echoPath) {
        echoPath.setAttribute('d', SVG_PATH);
    }

    var ctx = canvas.getContext('2d');
    var logoPath2D = new Path2D(SVG_PATH);

    // ── Build uniform arc-length sampled contour table (~1500 points) ──
    var samples = [];
    var totalLen = 0;

    function evalCubic(s, t) {
        var mt = 1 - t;
        var mt2 = mt * mt;
        var t2 = t * t;
        var a = mt2 * mt;
        var b = 3 * mt2 * t;
        var c = 3 * mt * t2;
        var d = t2 * t;
        return [
            a * s[0] + b * s[2] + c * s[4] + d * s[6],
            a * s[1] + b * s[3] + c * s[5] + d * s[7]
        ];
    }

    (function buildArcTable() {
        var rawPts = [];
        var rawCum = [0];
        var rawTotal = 0;

        for (var i = 0; i < SEGS.length; i++) {
            var seg = SEGS[i];
            var chord = Math.hypot(seg[6] - seg[0], seg[7] - seg[1]);
            var steps = Math.max(4, Math.min(28, Math.ceil(chord / 3)));
            if (i === 0) rawPts.push([seg[0], seg[1]]);
            for (var k = 1; k <= steps; k++) {
                var pt = evalCubic(seg, k / steps);
                var prev = rawPts[rawPts.length - 1];
                rawTotal += Math.hypot(pt[0] - prev[0], pt[1] - prev[1]);
                rawPts.push(pt);
                rawCum.push(rawTotal);
            }
        }

        // Resample cleanly every ~1.8px for uniform speed drawing & glints
        var N = 1560;
        var cursor = 0;
        for (var j = 0; j <= N; j++) {
            var targetS = (j / N) * rawTotal;
            while (cursor < rawCum.length - 2 && rawCum[cursor + 1] < targetS) {
                cursor++;
            }
            var s0 = rawCum[cursor];
            var s1 = rawCum[cursor + 1];
            var frac = s1 > s0 ? (targetS - s0) / (s1 - s0) : 0;
            var p0 = rawPts[cursor];
            var p1 = rawPts[cursor + 1];
            samples.push([
                p0[0] + (p1[0] - p0[0]) * frac,
                p0[1] + (p1[1] - p0[1]) * frac
            ]);
        }
        totalLen = rawTotal;
    })();

    // Helper: sample index for an arc-length ratio on the 2898-unit perimeter
    function lenToIdx(sLen) {
        var norm = sLen / totalLen;
        if (norm < 0) norm = 0;
        if (norm > 1) norm = 1;
        return norm * (samples.length - 1);
    }

    function pointAtSample(fIdx) {
        var maxI = samples.length - 1;
        var clamped = ((fIdx % maxI) + maxI) % maxI;
        var i0 = Math.floor(clamped);
        var i1 = Math.min(maxI, i0 + 1);
        var f = clamped - i0;
        var a = samples[i0];
        var b = samples[i1];
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    }

    // Trace a sub-slice [idxA -> idxB] into current canvas path (supports forward OR reverse!)
    function traceSubSlice(idxA, idxB) {
        var steps = Math.max(1, Math.ceil(Math.abs(idxB - idxA)));
        var startPt = pointAtSample(idxA);
        ctx.beginPath();
        ctx.moveTo(startPt[0], startPt[1]);
        for (var k = 1; k <= steps; k++) {
            var f = k / steps;
            var pt = pointAtSample(idxA + (idxB - idxA) * f);
            ctx.lineTo(pt[0], pt[1]);
        }
    }

    // Draw a glowing neon laser stroke segment between idxStart and idxCurrent, plus hot optical tip
    function drawLaserStream(idxStart, idxCurrent, bloomWidth, coreWidth, tipIntensity) {
        if (Math.abs(idxCurrent - idxStart) < 0.5) return;

        // 1. Soft crimson atmospheric outer glow
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        traceSubSlice(idxStart, idxCurrent);
        ctx.shadowBlur = 22;
        ctx.shadowColor = 'rgba(255, 50, 34, 0.95)';
        ctx.strokeStyle = 'rgba(255, 55, 38, 0.34)';
        ctx.lineWidth = bloomWidth;
        ctx.stroke();

        // 2. Crisp electric red neon tube
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ff3b2f';
        ctx.strokeStyle = '#ff4b3a';
        ctx.lineWidth = coreWidth;
        ctx.stroke();

        // 3. Bright peach-white hot inner filament along recent tail (last 90 samples)
        var tailSpan = Math.min(Math.abs(idxCurrent - idxStart), 95);
        var tailDir = idxCurrent >= idxStart ? -1 : 1;
        var tailStart = idxCurrent + tailDir * tailSpan;
        traceSubSlice(tailStart, idxCurrent);
        var tipPt = pointAtSample(idxCurrent);
        var tailPt = pointAtSample(tailStart);
        var grad = ctx.createLinearGradient(tailPt[0], tailPt[1], tipPt[0], tipPt[1]);
        grad.addColorStop(0, 'rgba(255, 110, 88, 0)');
        grad.addColorStop(0.65, 'rgba(255, 195, 175, 0.85)');
        grad.addColorStop(1, 'rgba(255, 248, 244, 0.98)');
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(255, 180, 155, 0.9)';
        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.max(1.2, coreWidth * 0.62);
        ctx.stroke();

        // 4. Optical laser tip spark
        if (tipIntensity > 0.02) {
            ctx.globalAlpha = tipIntensity;
            var rGlow = 15;
            var flare = ctx.createRadialGradient(tipPt[0], tipPt[1], 0, tipPt[0], tipPt[1], rGlow);
            flare.addColorStop(0, 'rgba(255, 255, 255, 1)');
            flare.addColorStop(0.22, 'rgba(255, 210, 190, 0.92)');
            flare.addColorStop(0.55, 'rgba(255, 65, 45, 0.45)');
            flare.addColorStop(1, 'rgba(255, 50, 35, 0)');
            ctx.shadowBlur = 0;
            ctx.fillStyle = flare;
            ctx.beginPath();
            ctx.arc(tipPt[0], tipPt[1], rGlow, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    // Easing utilities
    function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
    function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
    function easeInOutSine(t) { return -(Math.cos(Math.PI * t) - 1) / 2; }

    // 6 synchronized laser streams covering exact 100% of perimeter [0..2898]
    // Matches the multi-line laser drawing choreography of loding animnasi.mp4
    var STREAMS = [
        // Top apex (1292) sweeping down outer-left slant -> wing tip (990) -> up inner notch (758)
        { fromS: 1292, toS: 758,  startMs: 0,   durMs: 880 },
        // Inner bridge (290) sweeping down-left to bottom-left tip (0)
        { fromS: 290,  toS: 0,    startMs: 40,  durMs: 680 },
        // Inner bridge (290) sweeping up to inner A peak (364) -> inner R bowl (593) -> inner notch (758)
        { fromS: 290,  toS: 758,  startMs: 120, durMs: 840 },
        // Top apex (1292) -> outer right R dome (1540) -> throat (1662) -> lower inner angle (1890)
        { fromS: 1292, toS: 1890, startMs: 280, durMs: 860 },
        // Bottom-right corner (2428) -> sweeping upward along inner right leg -> meets 1890
        { fromS: 2428, toS: 1890, startMs: 400, durMs: 780 },
        // Bottom-left corner (totalLen) -> sweeping right across curved base floor -> meets 2428
        { fromS: 2898, toS: 2428, startMs: 500, durMs: 720 }
    ];

    // Viewport & scaling metrics
    var vw = 0, vh = 0, dpr = 1, targetW = 300, targetH = 269, drawScale = 1, originX = 0, originY = 0;

    function updateMetrics() {
        vw = window.innerWidth || document.documentElement.clientWidth || 1280;
        vh = window.innerHeight || document.documentElement.clientHeight || 720;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
        canvas.style.width = vw + 'px';
        canvas.style.height = vh + 'px';

        // Logo proportions: sleek centered sizing with generous breathing room
        if (vw <= 560) {
            targetW = Math.min(vw * 0.54, vh * 0.42, 240);
        } else {
            targetW = Math.min(vw * 0.24, vh * 0.34, 260);
        }
        targetW = Math.max(targetW, 140);
        targetH = targetW * (LOGO_H / LOGO_W);
        drawScale = targetW / LOGO_W;
        originX = (vw - targetW) / 2;
        originY = (vh - targetH) / 2;

        if (echoSvg) {
            echoSvg.style.width = targetW + 'px';
            echoSvg.style.height = targetH + 'px';
        }
    }

    updateMetrics();
    window.addEventListener('resize', updateMetrics, { passive: true });

    // Animation timeline (ms)
    var MIN_PLAY_MS = 3700;
    var startTime = performance.now();
    var startWall = Date.now();
    var pageReady = document.readyState === 'complete';
    var finished = false;
    var exitStartMs = null;
    var rafId = null;

    // Draw swirling curved crimson energy crescent waves behind solid logo (Act 2B: frame_008)
    function drawSwirlRibbons(burstT) {
        if (burstT <= 0 || burstT >= 1) return;
        var alpha = Math.sin(burstT * Math.PI);
        alpha = Math.pow(alpha, 0.7) * 0.62;
        if (alpha < 0.01) return;

        ctx.save();
        var expand = 0.90 + burstT * 0.45;
        ctx.translate(LOGO_CX, LOGO_CY);
        ctx.scale(expand, expand);
        ctx.rotate(-0.10 + burstT * 0.22);
        ctx.translate(-LOGO_CX, -LOGO_CY);

        // Open diagonal sweep 1: surges from lower-left upward over the R dome
        ctx.save();
        var cg1 = ctx.createLinearGradient(-30, 310, 490, 120);
        cg1.addColorStop(0, 'rgba(255, 55, 38, 0)');
        cg1.addColorStop(0.32, 'rgba(215, 32, 22, ' + (alpha * 0.50).toFixed(3) + ')');
        cg1.addColorStop(0.68, 'rgba(255, 85, 58, ' + (alpha * 0.36).toFixed(3) + ')');
        cg1.addColorStop(1, 'rgba(255, 50, 34, 0)');
        ctx.fillStyle = cg1;
        ctx.beginPath();
        ctx.moveTo(-60, 290);
        ctx.bezierCurveTo(35, 95, 290, 25, 520, 155);
        ctx.bezierCurveTo(340, 85, 80, 145, -60, 290);
        ctx.closePath();
        ctx.fill();

        ctx.shadowBlur = 18;
        ctx.shadowColor = 'rgba(255, 72, 48, 0.95)';
        var fg1 = ctx.createLinearGradient(-35, 275, 495, 145);
        fg1.addColorStop(0, 'rgba(255, 75, 55, 0)');
        fg1.addColorStop(0.38, 'rgba(255, 165, 138, ' + (alpha * 0.88).toFixed(3) + ')');
        fg1.addColorStop(0.76, 'rgba(255, 68, 45, ' + (alpha * 0.42).toFixed(3) + ')');
        fg1.addColorStop(1, 'rgba(255, 50, 34, 0)');
        ctx.strokeStyle = fg1;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-40, 270);
        ctx.bezierCurveTo(65, 105, 295, 45, 505, 145);
        ctx.stroke();
        ctx.restore();

        // Open sweep 2: broad crimson trail flaring right-to-lower-right behind base leg
        ctx.save();
        var cg2 = ctx.createLinearGradient(540, 250, 110, 445);
        cg2.addColorStop(0, 'rgba(255, 50, 34, 0)');
        cg2.addColorStop(0.35, 'rgba(210, 30, 20, ' + (alpha * 0.48).toFixed(3) + ')');
        cg2.addColorStop(0.75, 'rgba(255, 70, 50, ' + (alpha * 0.30).toFixed(3) + ')');
        cg2.addColorStop(1, 'rgba(255, 50, 34, 0)');
        ctx.fillStyle = cg2;
        ctx.beginPath();
        ctx.moveTo(565, 315);
        ctx.bezierCurveTo(475, 435, 265, 468, 95, 415);
        ctx.bezierCurveTo(275, 435, 455, 395, 565, 315);
        ctx.closePath();
        ctx.fill();

        ctx.shadowBlur = 16;
        ctx.shadowColor = 'rgba(255, 65, 45, 0.9)';
        var fg2 = ctx.createLinearGradient(555, 325, 115, 418);
        fg2.addColorStop(0, 'rgba(255, 70, 50, 0)');
        fg2.addColorStop(0.36, 'rgba(255, 158, 128, ' + (alpha * 0.82).toFixed(3) + ')');
        fg2.addColorStop(1, 'rgba(255, 50, 34, 0)');
        ctx.strokeStyle = fg2;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(550, 325);
        ctx.bezierCurveTo(465, 428, 275, 452, 115, 415);
        ctx.stroke();
        ctx.restore();

        ctx.restore();
    }

    function renderFrame(now) {
        if (finished) return;
        var t = now - startTime;

        // Check if we can smoothly start exit after full hero sequence (~3.7s)
        if (!exitStartMs && pageReady && t >= MIN_PLAY_MS) {
            exitStartMs = now;
        }

        // Dynamic zoom & breath curve matching video rhythm
        var logoZoom = 1.0;
        if (t >= 1480 && t < 2350) {
            var z1 = (t - 1480) / 870;
            logoZoom = 1.0 + 0.032 * Math.sin(z1 * Math.PI);
        } else if (t >= 2350 && !exitStartMs) {
            var zLoop = ((t - 2350) % 2400) / 2400;
            logoZoom = 1.0 + 0.025 * Math.sin(zLoop * Math.PI * 2);
        }
        if (exitStartMs) {
            var exT = clamp01((now - exitStartMs) / 550);
            logoZoom = 1.0 + 0.14 * easeOutCubic(exT);
        }

        // ── Update GPU CSS volumetric mist & SVG Ghost Echo behind Canvas ──
        if (mistEl) {
            var mistOpacity = 0;
            if (t >= 1550) {
                var mCycle = ((t - 1550) % 2800) / 2800;
                mistOpacity = 0.28 + 0.42 * Math.sin(mCycle * Math.PI);
                var sweepX = -18 + Math.sin(mCycle * Math.PI * 2) * 18;
                var sweepY = 12 - Math.cos(mCycle * Math.PI * 2) * 12;
                mistEl.style.transform = 'translate3d(' + sweepX.toFixed(1) + '%, ' + sweepY.toFixed(1) + '%, 0) rotate(-32deg)';
            }
            mistEl.style.opacity = mistOpacity.toFixed(3);
        }

        if (echoSvg) {
            var echoScale = logoZoom;
            var echoOp = 0;
            var echoBlur = 6;
            if (t >= 1450 && t < 2350) {
                // Sharp-edged expanding ghost echo silhouette (frame_008)
                var bT = clamp01((t - 1450) / 900);
                echoScale = 1.0 + 0.68 * easeOutCubic(bT);
                echoOp = 0.34 * Math.pow(1 - bT, 1.15) * Math.min(1, bT * 7);
                echoBlur = 1.5 + 6.5 * bT;
            } else if (t >= 2350) {
                // Ambient pulsing shadow aura (frame_012 / frame_015)
                var aCycle = ((t - 2350) % 2200) / 2200;
                var wave = Math.sin(aCycle * Math.PI);
                echoScale = logoZoom + 0.16 * easeOutCubic(wave);
                echoOp = 0.32 * wave;
                echoBlur = 8 + 8 * wave;
            }
            echoSvg.style.opacity = echoOp.toFixed(3);
            echoSvg.style.filter = 'blur(' + echoBlur.toFixed(1) + 'px)';
            echoSvg.style.transform = 'translate(-50%, -50%) scale(' + echoScale.toFixed(4) + ')';
        }

        // ── Render HiDPI Canvas (transparent over CSS backdrop, mist & echo SVG) ──
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, vw, vh);

        // Ambient center red glow intensity
        if (ambientEl) {
            var centerRed = t > 1300 ? clamp01((t - 1300) / 900) * 0.65 : 0;
            if (exitStartMs) {
                centerRed = Math.min(1, centerRed + clamp01((now - exitStartMs) / 550) * 0.35);
            }
            ambientEl.style.opacity = centerRed.toFixed(3);
        }

        // Apply logo coordinate space (527x473 centered with dynamic scale around visual center)
        ctx.save();
        ctx.translate(originX + LOGO_CX * drawScale, originY + LOGO_CY * drawScale);
        ctx.scale(drawScale * logoZoom, drawScale * logoZoom);
        ctx.translate(-LOGO_CX, -LOGO_CY);

        // 1. Swirling crimson light ribbons during shockwave burst (behind solid fill)
        if (t >= 1450 && t <= 2400) {
            drawSwirlRibbons((t - 1450) / 950);
        }

        // 2. Act 2 interior crimson glow -> solid #ff3b2f plasma flood
        var solidOpacity = 0;
        if (t >= 1000 && t < 1300) {
            // Subtle dark-red inner shadow glow inside completed outline (frame_005)
            var preGlow = easeInOutCubic((t - 1000) / 300) * 0.34;
            ctx.save();
            ctx.clip(logoPath2D);
            var preGrad = ctx.createRadialGradient(255, 245, 20, 255, 245, 260);
            preGrad.addColorStop(0, 'rgba(200, 34, 24, ' + preGlow.toFixed(3) + ')');
            preGrad.addColorStop(1, 'rgba(130, 16, 12, ' + (preGlow * 0.75).toFixed(3) + ')');
            ctx.fillStyle = preGrad;
            ctx.fillRect(0, 0, LOGO_W, LOGO_H);
            ctx.restore();
        }
        if (t >= 1220) {
            solidOpacity = clamp01((t - 1220) / 420);
            var solidEase = easeOutCubic(solidOpacity);

            ctx.save();
            ctx.globalAlpha = solidEase;
            ctx.fillStyle = LOGO_COLOR;
            ctx.fill(logoPath2D);

            // Plasma bloom hotspot in lower-center bridge while filling (frame_006)
            if (t < 2050) {
                var flareT = clamp01((t - 1250) / 800);
                var flareAlpha = Math.sin(flareT * Math.PI) * 0.55;
                if (flareAlpha > 0.01) {
                    ctx.clip(logoPath2D);
                    var pGrad = ctx.createRadialGradient(225, 275, 5, 225, 275, 190 * (0.35 + flareT));
                    pGrad.addColorStop(0, 'rgba(255, 205, 180, ' + flareAlpha.toFixed(3) + ')');
                    pGrad.addColorStop(0.45, 'rgba(255, 95, 70, ' + (flareAlpha * 0.55).toFixed(3) + ')');
                    pGrad.addColorStop(1, 'rgba(255, 59, 47, 0)');
                    ctx.fillStyle = pGrad;
                    ctx.fillRect(0, 0, LOGO_W, LOGO_H);
                }
            }
            ctx.restore();

            // Subtle crisp perimeter rim so edges remain razor sharp during Act 2 & Act 3
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 92, 74, ' + (0.45 * solidEase).toFixed(3) + ')';
            ctx.lineWidth = 1.6;
            ctx.stroke(logoPath2D);
            ctx.restore();
        }

        // 3. Act 1: Multi-stream Neon Contour Laser Draw (0ms -> 1220ms)
        // Gradually fades full static neon wireframe once solid fill takes over
        var outlineFade = t < 1260 ? 1 : clamp01(1 - (t - 1260) / 480);
        if (outlineFade > 0.01) {
            ctx.save();
            ctx.globalAlpha = outlineFade;
            for (var si = 0; si < STREAMS.length; si++) {
                var st = STREAMS[si];
                if (t < st.startMs) continue;
                var localP = clamp01((t - st.startMs) / st.durMs);
                var eased = easeInOutCubic(localP);
                var fromIdx = lenToIdx(st.fromS);
                var toIdx = lenToIdx(st.toS);
                var curIdx = fromIdx + (toIdx - fromIdx) * eased;
                if (Math.abs(curIdx - fromIdx) < 4) continue;
                var tipVis = localP < 0.99 ? Math.sin(clamp01((localP - 0.03) / 0.14) * Math.PI * 0.5) * clamp01((1 - localP) * 6) : 0;
                drawLaserStream(fromIdx, curIdx, 11, 2.8, tipVis);
            }
            ctx.restore();
        }

        // 4. Act 3: Traveling Neon Rim Laser Glints along exact edges (1500ms+)
        // Matches frame_007, 009, 010, 013, 020, 024, 026, 028
        if (t >= 1480) {
            // Burst opening left-slope spark up to top apex (1480ms -> 2150ms)
            if (t <= 2220) {
                var gOpen = clamp01((t - 1480) / 740);
                var eOpen = easeInOutCubic(gOpen);
                var headA = lenToIdx(990 + (1292 - 990) * eOpen);
                var tailA = lenToIdx(990 + (1292 - 990) * Math.max(0, eOpen - 0.34));
                var fadeOpen = Math.sin(gOpen * Math.PI);
                ctx.save();
                ctx.globalAlpha = fadeOpen;
                drawLaserStream(tailA, headA, 8, 2.2, fadeOpen);
                ctx.restore();
            }

            // Looping paired traveling contour glints along full perimeter
            if (t >= 2000) {
                var gElapsed = t - 2000;
                var period = 1950;
                var prog1 = (gElapsed % period) / period;
                var prog2 = ((gElapsed + period * 0.5) % period) / period;

                // Glint 1 sweeps inner-V + R bowl + base curve
                var spanIdx = lenToIdx(280);
                var h1 = lenToIdx((210 + totalLen * prog1) % totalLen);
                var t1 = h1 - spanIdx;
                var vis1 = Math.min(1, Math.sin(clamp01(prog1) * Math.PI) * 1.45);
                ctx.save();
                ctx.globalAlpha = vis1 * 0.96;
                drawLaserStream(t1, h1, 8.5, 2.2, vis1 * 0.9);
                ctx.restore();

                // Glint 2 runs outer R dome & lower triangle edge
                var h2 = lenToIdx((1310 + totalLen * prog2) % totalLen);
                var t2 = h2 - spanIdx * 0.85;
                var vis2 = Math.min(1, Math.sin(clamp01(prog2) * Math.PI) * 1.45);
                ctx.save();
                ctx.globalAlpha = vis2 * 0.9;
                drawLaserStream(t2, h2, 7.5, 2.0, vis2 * 0.82);
                ctx.restore();
            }
        }

        ctx.restore(); // exit logo coordinate space

        // Handle smooth page reveal exit
        if (exitStartMs && now - exitStartMs >= 260) {
            triggerHide();
            return;
        }

        rafId = requestAnimationFrame(renderFrame);
    }

    function triggerHide() {
        if (finished) return;
        finished = true;
        if (rafId) cancelAnimationFrame(rafId);
        loader.classList.add('loader--hidden');
        document.body.classList.remove('is-loading');
        loader.addEventListener('transitionend', function () {
            if (loader.parentNode) loader.parentNode.removeChild(loader);
        }, { once: true });
        setTimeout(function () {
            if (loader.parentNode) loader.parentNode.removeChild(loader);
        }, 900);
    }

    if (!pageReady) {
        window.addEventListener('load', function () {
            pageReady = true;
        }, { once: true });
    }

    // Hard safety net: never trap user beyond 10s
    setTimeout(function () {
        if (!finished) {
            pageReady = true;
            if (!exitStartMs) exitStartMs = performance.now();
            setTimeout(triggerHide, 350);
        }
    }, 10000);

    rafId = requestAnimationFrame(renderFrame);
})();
