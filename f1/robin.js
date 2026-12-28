:root {

    --bg: #05070b;
    --panel: #0a0e15;
    --panel2: #0d121b;

    --border: rgba(255,255,255,.08);

    --text: #edf2f7;
    --muted: #7f8a9b;

    --blue: #3b82f6;
    --cyan: #22d3ee;
    --purple: #8b5cf6;
    --green: #22c55e;
    --red: #ef4444;
    --orange: #f59e0b;

    --sidebar: 252px;

}


* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}


html {
    scroll-behavior: smooth;
}


body {

    background:
        radial-gradient(
            circle at 70% 0%,
            rgba(30,64,175,.12),
            transparent 32%
        ),
        var(--bg);

    color: var(--text);

    font-family: Inter, sans-serif;

    min-height: 100vh;

}


button,
input,
select {
    font: inherit;
}


button {
    cursor: pointer;
}


.app {
    min-height: 100vh;
}


/* =====================================================
   SIDEBAR
===================================================== */


.sidebar {

    width: var(--sidebar);

    position: fixed;

    left: 0;
    top: 0;
    bottom: 0;

    padding: 24px 16px;

    background:
        linear-gradient(
            180deg,
            rgba(11,16,25,.98),
            rgba(5,8,13,.98)
        );

    border-right: 1px solid var(--border);

    z-index: 50;

    display: flex;
    flex-direction: column;

}


.brand {

    display: flex;
    align-items: center;

    gap: 12px;

    padding: 4px 10px 24px;

}


.brand h1 {

    font-size: 18px;

    letter-spacing: 3px;

    font-weight: 800;

}


.brand p {

    font-family: "JetBrains Mono";

    font-size: 7px;

    color: var(--muted);

    letter-spacing: 1.2px;

    margin-top: 3px;

}


.brand-logo {

    position: relative;

    width: 38px;
    height: 38px;

    border: 1px solid rgba(59,130,246,.45);

    border-radius: 10px;

    background: rgba(59,130,246,.08);

    display: flex;
    align-items: center;
    justify-content: center;

}


.logo-c {

    font-size: 19px;

    font-weight: 800;

    color: var(--cyan);

}


.logo-n {

    position: absolute;

    right: 3px;
    bottom: 2px;

    font-size: 8px;

    color: var(--blue);

    font-family: "JetBrains Mono";

}


.system-status {

    display: flex;

    gap: 10px;

    padding: 12px;

    border: 1px solid rgba(34,197,94,.12);

    background: rgba(34,197,94,.035);

    border-radius: 9px;

    margin: 0 2px 24px;

}


.status-dot,
.online-dot {

    width: 7px;
    height: 7px;

    border-radius: 50%;

    background: var(--green);

    box-shadow: 0 0 12px rgba(34,197,94,.8);

    margin-top: 4px;

    flex-shrink: 0;

}


.system-status strong {

    display: block;

    font-size: 8px;

    letter-spacing: .8px;

}


.system-status small {

    display: block;

    font-size: 8px;

    color: var(--muted);

    margin-top: 3px;

}


nav {
    display: flex;
    flex-direction: column;
}


.nav-section {

    font-family: "JetBrains Mono";

    font-size: 8px;

    color: #465264;

    letter-spacing: 1.5px;

    margin: 8px 11px 8px;

}


.nav-section:not(:first-child) {
    margin-top: 22px;
}


.nav-item {

    width: 100%;

    border: 0;

    background: transparent;

    color: #8d98a8;

    padding: 11px 12px;

    border-radius: 8px;

    text-align: left;

    display: flex;

    align-items: center;

    gap: 12px;

    font-size: 12px;

    transition: .2s ease;

}


.nav-item span {

    width: 18px;

    text-align: center;

    font-size: 15px;

}


.nav-item:hover {

    background: rgba(255,255,255,.035);

    color: white;

}


.nav-item.active {

    color: white;

    background:
        linear-gradient(
            90deg,
            rgba(59,130,246,.18),
            rgba(59,130,246,.04)
        );

    box-shadow:
        inset 2px 0 var(--blue);

}


.sidebar-bottom {

    margin-top: auto;

}


.operator {

    display: flex;

    align-items: center;

    gap: 9px;

    padding: 12px;

    border-top: 1px solid var(--border);

}


.avatar,
.top-avatar {

    width: 31px;
    height: 31px;

    border-radius: 8px;

    background:
        linear-gradient(
            135deg,
            #2563eb,
            #7c3aed
        );

    display: flex;

    align-items: center;
    justify-content: center;

    font-size: 9px;

    font-weight: 800;

}


.operator strong {

    display: block;

    font-size: 9px;

}


.operator small {

    display: block;

    color: var(--muted);

    font-size: 7px;

    font-family: "JetBrains Mono";

    margin-top: 3px;

}


.online-dot {
    margin-left: auto;
}


.secure-badge {

    border: 1px solid rgba(59,130,246,.14);

    border-radius: 7px;

    padding: 9px;

    text-align: center;

    color: #71819a;

    font-size: 7px;

    letter-spacing: 1px;

    font-family: "JetBrains Mono";

}


/* =====================================================
   MAIN
===================================================== */


.main {

    margin-left: var(--sidebar);

    min-height: 100vh;

}


.topbar {

    height: 64px;

    border-bottom: 1px solid var(--border);

    display: flex;

    align-items: center;
    justify-content: space-between;

    padding: 0 30px;

    background: rgba(5,8,13,.82);

    backdrop-filter: blur(15px);

    position: sticky;

    top: 0;

    z-index: 20;

}


.breadcrumb {

    display: flex;

    gap: 10px;

    align-items: center;

    font-family: "JetBrains Mono";

    font-size: 9px;

}


.breadcrumb span {

    color: #4f5b6d;

}


.breadcrumb b {

    color: #303a49;

}


.breadcrumb strong {

    color: #a8b3c3;

}


.topbar-right {

    display: flex;

    align-items: center;

    gap: 18px;

}


.live {

    color: #718096;

    font-size: 8px;

    font-family: "JetBrains Mono";

}


.live span,
.live-graph span {

    display: inline-block;

    width: 6px;
    height: 6px;

    border-radius: 50%;

    background: var(--green);

    box-shadow: 0 0 10px var(--green);

    margin-right: 6px;

}


.notification {

    position: relative;

    background: none;

    border: 0;

    color: #8792a2;

    font-size: 18px;

}


.notification i {

    position: absolute;

    right: 0;
    top: 0;

    width: 5px;
    height: 5px;

    background: var(--red);

    border-radius: 50%;

}


.top-avatar {

    width: 30px;
    height: 30px;

}


/* =====================================================
   PAGES
===================================================== */


.page {

    display: none;

    padding: 34px;

    animation: pageIn .3s ease;

}


.page.active-page {
    display: block;
}


@keyframes pageIn {

    from {
        opacity: 0;
        transform: translateY(5px);
    }

    to {
        opacity: 1;
        transform: none;
    }

}


.hero-heading,
.page-title-row {

    display: flex;

    justify-content: space-between;

    align-items: flex-end;

    gap: 30px;

    margin-bottom: 30px;

}


.eyebrow {

    font-family: "JetBrains Mono";

    font-size: 8px;

    letter-spacing: 1.7px;

    color: #617087;

}


h2 {

    font-size: 30px;

    letter-spacing: -1.2px;

    margin-top: 7px;

}


.hero-heading h2 span {

    color: var(--cyan);

}


.hero-heading p,
.page-title-row p {

    color: var(--muted);

    max-width: 680px;

    font-size: 12px;

    line-height: 1.7;

    margin-top: 10px;

}


.primary-button {

    border: 1px solid rgba(59,130,246,.4);

    background:
        linear-gradient(
            135deg,
            #2563eb,
            #4f46e5
        );

    color: white;

    border-radius: 7px;

    padding: 11px 17px;

    font-size: 11px;

    font-weight: 600;

    box-shadow: 0 8px 25px rgba(37,99,235,.18);

    transition: .2s;

    white-space: nowrap;

}


.primary-button:hover {

    transform: translateY(-1px);

    box-shadow: 0 10px 30px rgba(37,99,235,.3);

}


/* =====================================================
   STATS
===================================================== */


.stats-grid {

    display: grid;

    grid-template-columns:
        repeat(4, 1fr);

    gap: 14px;

    margin-bottom: 15px;

}


.stat-card {

    background: rgba(10,14,21,.85);

    border: 1px solid var(--border);

    border-radius: 9px;

    padding: 18px;

}


.stat-header {

    display: flex;

    justify-content: space-between;

    align-items: center;

}


.stat-header > span {

    color: #667388;

    font-family: "JetBrains Mono";

    font-size: 8px;

    letter-spacing: .7px;

}


.stat-symbol {

    width: 27px;
    height: 27px;

    display: flex;

    align-items: center;
    justify-content: center;

    border-radius: 7px;

    font-size: 12px;

}


.stat-symbol.blue {
    color: var(--blue);
    background: rgba(59,130,246,.1);
}


.stat-symbol.purple {
    color: var(--purple);
    background: rgba(139,92,246,.1);
}


.stat-symbol.red {
    color: var(--red);
    background: rgba(239,68,68,.1);
}


.stat-symbol.green {
    color: var(--green);
    background: rgba(34,197,94,.1);
}


.stat-card > strong {

    display: block;

    font-size: 30px;

    margin: 16px 0 9px;

}


.percent {
    font-size: 16px;
}


.stat-footer {

    display: flex;

    gap: 8px;

    color: #4e5a6c;

    font-size: 8px;

}


.up {
    color: var(--green);
}


.danger {
    color: var(--red);
}


/* =====================================================
   PANELS
===================================================== */


.dashboard-grid {

    display: grid;

    grid-template-columns:
        minmax(0, 1.65fr)
        minmax(330px, .8fr);

    gap: 15px;

}


.bottom-grid {

    display: grid;

    grid-template-columns:
        1.3fr 1fr;

    gap: 15px;

    margin-top: 15px;

}


.panel {

    background:
        linear-gradient(
            145deg,
            rgba(13,18,27,.95),
            rgba(7,11,17,.95)
        );

    border: 1px solid var(--border);

    border-radius: 9px;

    overflow: hidden;

}


.panel-heading {

    padding: 17px 19px;

    display: flex;

    justify-content: space-between;

    align-items: center;

    border-bottom: 1px solid var(--border);

}


.panel-heading > div > span {

    color: #5c6879;

    font-family: "JetBrains Mono";

    font-size: 7px;

    letter-spacing: 1.4px;

}


.panel-heading h3 {

    font-size: 13px;

    margin-top: 4px;

}


.outline-button,
.text-button {

    border: 1px solid var(--border);

    background: rgba(255,255,255,.025);

    color: #9ba7b7;

    padding: 7px 10px;

    border-radius: 5px;

    font-size: 9px;

}


.outline-button:hover {

    color: white;

    border-color: rgba(59,130,246,.4);

}


/* =====================================================
   MINI GRAPH
===================================================== */


.mini-graph {

    height: 315px;

    position: relative;

    overflow: hidden;

    background:
        linear-gradient(
            rgba(255,255,255,.018) 1px,
            transparent 1px
        ),
        linear-gradient(
            90deg,
            rgba(255,255,255,.018) 1px,
            transparent 1px
        );

    background-size: 38px 38px;

}


.graph-lines {

    position: absolute;

    inset: 0;

    background:
        linear-gradient(
            28deg,
            transparent 49.7%,
            rgba(59,130,246,.12) 50%,
            transparent 50.3%
        ),
        linear-gradient(
            -30deg,
            transparent 49.7%,
            rgba(139,92,246,.12) 50%,
            transparent 50.3%
        );

    opacity: .9;

}


.mini-node {

    position: absolute;

    display: flex;

    flex-direction: column;

    align-items: center;

    gap: 5px;

    z-index: 2;

}


.mini-node div {

    width: 37px;
    height: 37px;

    border-radius: 50%;

    display: flex;

    align-items: center;
    justify-content: center;

    border: 1px solid;

    background: #101722;

    font-size: 11px;

    font-weight: 700;

}


.mini-node span {

    font-family: "JetBrains Mono";

    font-size: 7px;

    color: #677489;

}


.mini-node.central {
    left: 50%;
    top: 46%;
    transform: translate(-50%,-50%);
}


.mini-node.central div {

    width: 53px;
    height: 53px;

    color: var(--red);

    border-color: rgba(239,68,68,.55);

    box-shadow: 0 0 35px rgba(239,68,68,.12);

}


.mini-node.p1 {
    left: 25%;
    top: 20%;
}


.mini-node.p1 div,
.mini-node.p2 div {

    color: var(--blue);

    border-color: rgba(59,130,246,.45);

}


.mini-node.p2 {
    right: 22%;
    top: 20%;
}


.mini-node.crypto {
    right: 20%;
    bottom: 17%;
}


.mini-node.crypto div {

    color: var(--orange);

    border-color: rgba(245,158,11,.45);

}


.mini-node.finance {
    left: 22%;
    bottom: 17%;
}


.mini-node.finance div {

    color: var(--green);

    border-color: rgba(34,197,94,.45);

}


.mini-node.comm {
    left: 8%;
    top: 49%;
}


.mini-node.comm div {

    color: var(--purple);

    border-color: rgba(139,92,246,.45);

}


.graph-legend {

    display: flex;

    gap: 18px;

    padding: 12px 18px;

    border-top: 1px solid var(--border);

}


.graph-legend span {

    color: #697588;

    font-size: 8px;

}


.graph-legend i {

    display: inline-block;

    width: 6px;
    height: 6px;

    border-radius: 50%;

    margin-right: 5px;

}


.person {
    background: var(--blue);
}


.financial {
    background: var(--green);
}


.crypto {
    background: var(--orange);
}


.communication {
    background: var(--purple);
}


/* =====================================================
   AI PANEL
===================================================== */


.ai-badge {

    color: var(--green);

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.ai-badge.large {

    padding: 10px 13px;

    border: 1px solid rgba(34,197,94,.18);

    border-radius: 6px;

    background: rgba(34,197,94,.04);

}


.risk-display {

    display: flex;

    align-items: center;

    gap: 17px;

    padding: 20px;

}


.risk-ring {

    width: 105px;
    height: 105px;

    position: relative;

}


.risk-ring svg {

    width: 100%;
    height: 100%;

    transform: rotate(-90deg);

}


.ring-bg {

    fill: none;

    stroke: #17202c;

    stroke-width: 7;

}


.ring-progress {

    fill: none;

    stroke: var(--red);

    stroke-width: 7;

    stroke-linecap: round;

    stroke-dasharray: 314;

    stroke-dashoffset: 41;

}


.risk-ring strong {

    position: absolute;

    inset: 0;

    display: flex;

    align-items: center;
    justify-content: center;

    font-size: 22px;

}


.risk-ring small {

    font-size: 9px;

    color: #758196;

}


.risk-display > div:last-child > span {

    font-family: "JetBrains Mono";

    font-size: 7px;

    color: #647187;

}


.risk-display h4 {

    color: var(--red);

    font-size: 16px;

    margin: 5px 0;

}


.risk-display p {

    color: #657184;

    font-size: 8px;

}


.risk-display p b {
    color: #a5b0bf;
}


.ai-findings {

    border-top: 1px solid var(--border);

}


.ai-findings > div {

    display: flex;

    gap: 10px;

    padding: 12px 18px;

    border-bottom: 1px solid rgba(255,255,255,.04);

}


.ai-findings b {

    color: var(--cyan);

    font-size: 12px;

}


.ai-findings strong {

    font-size: 9px;

}


.ai-findings p {

    color: #667386;

    font-size: 8px;

    line-height: 1.5;

    margin-top: 3px;

}


.full-button {

    width: calc(100% - 36px);

    margin: 18px;

    padding: 10px;

    background: rgba(59,130,246,.07);

    border: 1px solid rgba(59,130,246,.2);

    border-radius: 6px;

    color: #9db8e8;

    display: flex;

    justify-content: space-between;

    font-size: 9px;

}


/* =====================================================
   DATA
===================================================== */


.data-grid {

    display: grid;

    grid-template-columns:
        repeat(4,1fr);

    padding: 18px;

    gap: 9px;

}


.data-source {

    border: 1px solid var(--border);

    border-radius: 7px;

    padding: 10px;

    display: flex;

    align-items: center;

    gap: 9px;

}


.data-source > b {

    color: var(--cyan);

    font-size: 13px;

}


.data-source strong {

    display: block;

    font-size: 12px;

}


.data-source small {

    color: #5e6979;

    font-size: 6px;

    font-family: "JetBrains Mono";

}


.processing {

    color: var(--orange);

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.pipeline {

    padding: 12px 18px;

    border-top: 1px solid var(--border);

    display: flex;

    align-items: center;

    justify-content: center;

    gap: 10px;

    color: #667488;

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.pipeline i {

    color: #2b3646;

}


/* =====================================================
   ACTIVITY
===================================================== */


.activity {

    padding: 8px 18px;

}


.activity-item {

    display: flex;

    gap: 10px;

    padding: 10px 0;

    border-bottom: 1px solid rgba(255,255,255,.04);

}


.activity-item > i {

    width: 6px;
    height: 6px;

    border-radius: 50%;

    margin-top: 4px;

}


.green-dot {
    background: var(--green);
}


.blue-dot {
    background: var(--blue);
}


.purple-dot {
    background: var(--purple);
}


.activity-item strong {

    font-size: 9px;

}


.activity-item p {

    color: #657184;

    font-size: 8px;

    margin: 3px 0;

}


.activity-item small {

    color: #3f4b5d;

    font-size: 7px;

}


/* =====================================================
   BLOCKCHAIN
===================================================== */


.blockchain-banner {

    margin-top: 15px;

    padding: 14px 17px;

    border: 1px solid rgba(34,197,94,.12);

    background: rgba(34,197,94,.025);

    border-radius: 8px;

    display: flex;

    align-items: center;

    gap: 14px;

}


.block-icon {

    color: var(--green);

    font-size: 21px;

}


.blockchain-banner strong {

    display: block;

    font-family: "JetBrains Mono";

    font-size: 8px;

    letter-spacing: .7px;

}


.blockchain-banner p {

    color: #536073;

    font-size: 8px;

    margin-top: 3px;

}


.verified {

    margin-left: auto;

    color: var(--green);

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.verified span {

    display: inline-block;

    width: 5px;
    height: 5px;

    background: var(--green);

    border-radius: 50%;

    margin-right: 5px;

}


.blockchain-banner button {

    background: none;

    border: 0;

    color: #5d6c80;

    font-size: 15px;

}


/* =====================================================
   NETWORK PAGE
===================================================== */


.network-toolbar {

    display: flex;

    gap: 9px;

    margin-bottom: 15px;

}


.search {

    flex: 1;

    max-width: 450px;

    display: flex;

    align-items: center;

    gap: 9px;

    border: 1px solid var(--border);

    background: #090e15;

    border-radius: 7px;

    padding: 0 12px;

}


.search span {

    color: #667386;

}


.search input {

    width: 100%;

    background: transparent;

    border: 0;

    outline: none;

    color: white;

    padding: 10px 0;

    font-size: 10px;

}


.network-toolbar select,
.network-toolbar > button {

    background: #090e15;

    border: 1px solid var(--border);

    color: #8d99aa;

    border-radius: 7px;

    padding: 0 12px;

    font-size: 9px;

}


.network-layout {

    display: grid;

    grid-template-columns: minmax(0, 1fr) 315px;

    height: 650px;

    gap: 15px;

}


.cytoscape-panel {

    position: relative;

    background:
        radial-gradient(
            circle at center,
            rgba(37,99,235,.05),
            transparent 40%
        ),
        #070b11;

    border: 1px solid var(--border);

    border-radius: 9px;

    overflow: hidden;

}


.graph-topbar {

    height: 57px;

    position: absolute;

    top: 0;
    left: 0;
    right: 0;

    z-index: 5;

    background: rgba(7,11,17,.82);

    backdrop-filter: blur(10px);

    border-bottom: 1px solid var(--border);

    display: flex;

    align-items: center;

    gap: 28px;

    padding: 0 17px;

}


.graph-topbar span,
.graph-stat {

    color: #596678;

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.graph-topbar strong {

    display: block;

    color: #aab5c5;

    font-size: 9px;

    margin-top: 3px;

}


.graph-stat {

    margin-left: auto;

}


.graph-stat + .graph-stat {

    margin-left: 0;

}


.graph-stat b {

    color: white;

    font-size: 12px;

    margin-right: 3px;

}


#cy {

    position: absolute;

    left: 0;
    right: 0;
    bottom: 0;
    top: 57px;

}


.graph-controls {

    position: absolute;

    right: 14px;

    top: 75px;

    z-index: 5;

    display: flex;

    flex-direction: column;

    gap: 5px;

}


.graph-controls button {

    width: 30px;
    height: 30px;

    background: rgba(10,15,23,.9);

    border: 1px solid var(--border);

    border-radius: 6px;

    color: #8591a3;

}


.graph-note {

    position: absolute;

    left: 14px;
    bottom: 12px;

    color: #465365;

    font-size: 7px;

    font-family: "JetBrains Mono";

}


/* =====================================================
   ENTITY PANEL
===================================================== */


.entity-panel {

    background: #090e15;

    border: 1px solid var(--border);

    border-radius: 9px;

    overflow-y: auto;

}


.entity-empty {

    height: 100%;

    display: flex;

    align-items: center;

    justify-content: center;

    flex-direction: column;

    text-align: center;

    padding: 30px;

}


.empty-icon {

    width: 50px;
    height: 50px;

    border-radius: 50%;

    border: 1px dashed #334052;

    color: #59687b;

    display: flex;

    align-items: center;
    justify-content: center;

    font-size: 22px;

    margin-bottom: 16px;

}


.entity-empty h3 {

    font-size: 13px;

}


.entity-empty p {

    color: #596678;

    font-size: 9px;

    line-height: 1.6;

    margin-top: 7px;

}


.entity-content {

    padding: 18px;

}


.entity-head {

    display: flex;

    gap: 11px;

    align-items: center;

}


.entity-avatar {

    width: 43px;
    height: 43px;

    border-radius: 9px;

    background: rgba(59,130,246,.1);

    border: 1px solid rgba(59,130,246,.25);

    display: flex;

    align-items: center;
    justify-content: center;

    color: var(--blue);

    font-size: 11px;

    font-weight: 700;

}


.entity-head span {

    color: #657286;

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.entity-head h3 {

    font-size: 14px;

    margin: 3px 0;

}


.entity-head small {

    color: #455163;

    font-size: 7px;

    font-family: "JetBrains Mono";

}


.risk-card {

    display: flex;

    justify-content: space-between;

    align-items: center;

    padding: 13px;

    margin: 18px 0;

    border: 1px solid rgba(239,68,68,.12);

    background: rgba(239,68,68,.035);

    border-radius: 7px;

}


.risk-card span {

    display: block;

    color: #657185;

    font-size: 7px;

    font-family: "JetBrains Mono";

}


.risk-card strong {

    display: block;

    color: #f2f5f8;

    font-size: 23px;

    margin-top: 3px;

}


.risk-level {

    font-size: 7px;

    font-family: "JetBrains Mono";

    padding: 5px 7px;

    border-radius: 4px;

}


.risk-level.high {

    color: #f87171;

    background: rgba(239,68,68,.1);

}


.risk-level.medium {

    color: var(--orange);

    background: rgba(245,158,11,.1);

}


.risk-level.low {

    color: var(--green);

    background: rgba(34,197,94,.1);

}


.entity-details {

    display: grid;

    grid-template-columns: 1fr 1fr;

    gap: 1px;

    background: var(--border);

    border: 1px solid var(--border);

    margin-bottom: 15px;

}


.entity-details > div {

    background: #090e15;

    padding: 10px;

}


.entity-details span {

    display: block;

    color: #536073;

    font-size: 6px;

    font-family: "JetBrains Mono";

}


.entity-details strong {

    display: block;

    font-size: 9px;

    margin-top: 4px;

}


.intel-box {

    border: 1px solid rgba(34,211,238,.12);

    background: rgba(34,211,238,.025);

    border-radius: 7px;

    padding: 12px;

    margin-bottom: 18px;

}


.intel-title {

    color: var(--cyan);

    font-family: "JetBrains Mono";

    font-size: 7px;

    margin-bottom: 8px;

}


.intel-box p {

    color: #778496;

    font-size: 8px;

    line-height: 1.65;

}


.section-label {

    color: #536073;

    font-size: 7px;

    font-family: "JetBrains Mono";

    margin-bottom: 8px;

}


.connection {

    display: flex;

    justify-content: space-between;

    align-items: center;

    padding: 8px 0;

    border-bottom: 1px solid rgba(255,255,255,.04);

}


.connection strong {

    font-size: 8px;

}


.connection span {

    color: #566376;

    font-size: 7px;

}


.investigate-button {

    width: 100%;

    margin-top: 15px;

    padding: 11px;

    border-radius: 6px;

    background: linear-gradient(
        135deg,
        #2563eb,
        #4f46e5
    );

    color: white;

    border: 0;

    font-size: 9px;

    display: flex;

    justify-content: space-between;

}


/* =====================================================
   CASES
===================================================== */


.case-grid {

    display: grid;

    grid-template-columns:
        repeat(3, 1fr);

    gap: 15px;

}


.case-card {

    padding: 20px;

    background: #090e15;

    border: 1px solid var(--border);

    border-radius: 9px;

}


.case-card.priority {

    border-color: rgba(239,68,68,.22);

}


.case-top {

    display: flex;

    justify-content: space-between;

    align-items: center;

    color: #536073;

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.case-status {

    padding: 4px 6px;

    border-radius: 4px;

}


.red-status {

    color: #f87171;

    background: rgba(239,68,68,.08);

}


.blue-status {

    color: #60a5fa;

    background: rgba(59,130,246,.08);

}


.green-status {

    color: #4ade80;

    background: rgba(34,197,94,.08);

}


.case-card h3 {

    margin: 25px 0 7px;

    font-size: 16px;

}


.case-card > p {

    color: #667386;

    font-size: 9px;

    line-height: 1.6;

    min-height: 45px;

}


.case-meta {

    display: flex;

    gap: 10px;

    margin: 18px 0;

    color: #677487;

    font-size: 7px;

}


.case-button {

    width: 100%;

    border: 1px solid var(--border);

    background: rgba(255,255,255,.025);

    color: #a4afbd;

    padding: 9px;

    border-radius: 5px;

    font-size: 8px;

}


/* =====================================================
   EVIDENCE TABLE
===================================================== */


.evidence-table {

    border: 1px solid var(--border);

    border-radius: 9px;

    overflow: hidden;

    background: #090e15;

}


.table-head,
.table-row {

    display: grid;

    grid-template-columns:
        1.2fr 1fr 1.2fr 1.4fr 1fr;

    padding: 15px 18px;

    align-items: center;

    gap: 15px;

}


.table-head {

    background: rgba(255,255,255,.025);

    color: #536073;

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.table-row {

    border-top: 1px solid rgba(255,255,255,.05);

    color: #9ba7b6;

    font-size: 8px;

}


.table-row code {

    color: #617087;

}


.verified-text {

    color: var(--green);

    font-family: "JetBrains Mono";

    font-size: 7px;

}


/* =====================================================
   AI PAGE
===================================================== */


.ai-dashboard {

    display: grid;

    grid-template-columns: 1fr 1.4fr;

    gap: 15px;

}


.ai-main-card {

    padding: 24px;

    background: #090e15;

    border: 1px solid var(--border);

    border-radius: 9px;

}


.ai-main-card h3 {

    margin-top: 9px;

    font-size: 18px;

}


.big-risk {

    font-size: 62px;

    font-weight: 800;

    color: var(--red);

    margin: 25px 0 10px;

}


.big-risk span {

    font-size: 20px;

    color: #667386;

}


.risk-meter {

    height: 5px;

    background: #17202c;

    border-radius: 10px;

    overflow: hidden;

}


.risk-meter span {

    display: block;

    height: 100%;

    width: 87%;

    background: linear-gradient(
        90deg,
        var(--orange),
        var(--red)
    );

}


.risk-labels {

    display: flex;

    justify-content: space-between;

    color: #4e5c70;

    font-family: "JetBrains Mono";

    font-size: 6px;

    margin-top: 7px;

}


.ai-main-card > p {

    color: #677386;

    font-size: 9px;

    line-height: 1.7;

    margin-top: 25px;

}


.finding {

    display: flex;

    gap: 15px;

    padding: 17px 0;

    border-bottom: 1px solid var(--border);

}


.finding > b {

    color: var(--blue);

    font-family: "JetBrains Mono";

    font-size: 8px;

}


.finding strong {

    font-size: 10px;

}


.finding p {

    color: #667386;

    font-size: 8px;

    line-height: 1.6;

    margin-top: 5px;

}


/* =====================================================
   ANALYTICS
===================================================== */


.analytics-grid {

    display: grid;

    grid-template-columns:
        repeat(4,1fr);

    gap: 15px;

}


.analytics-card {

    background: #090e15;

    border: 1px solid var(--border);

    padding: 20px;

    border-radius: 9px;

}


.analytics-card span {

    display: block;

    color: #5d697b;

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.analytics-card strong {

    display: block;

    font-size: 31px;

    margin: 16px 0 6px;

}


.analytics-card small {

    color: #596678;

    font-size: 7px;

}


/* =====================================================
   AUDIT
===================================================== */


.verified-large {

    color: var(--green);

    border: 1px solid rgba(34,197,94,.15);

    padding: 9px 12px;

    border-radius: 6px;

    font-family: "JetBrains Mono";

    font-size: 7px;

}


.audit-list {

    background: #090e15;

    border: 1px solid var(--border);

    border-radius: 9px;

}


.audit-row {

    display: grid;

    grid-template-columns: 40px 1fr 130px 100px;

    gap: 15px;

    align-items: center;

    padding: 18px;

    border-bottom: 1px solid rgba(255,255,255,.05);

}


.audit-row:last-child {
    border-bottom: 0;
}


.audit-icon {

    width: 30px;
    height: 30px;

    display: flex;

    align-items: center;
    justify-content: center;

    border-radius: 50%;

    color: var(--green);

    background: rgba(34,197,94,.08);

}


.audit-row strong {

    font-size: 9px;

}


.audit-row p {

    color: #5e6b7e;

    font-size: 8px;

    margin-top: 4px;

}


.audit-row code {

    color: #566477;

    font-size: 7px;

}


.audit-row small {

    color: #465264;

    font-size: 7px;

}


/* =====================================================
   SYSTEM
===================================================== */


.system-grid {

    display: grid;

    gap: 10px;

}


.service {

    display: grid;

    grid-template-columns: 10px 1fr 80px;

    align-items: center;

    gap: 12px;

    background: #090e15;

    border: 1px solid var(--border);

    border-radius: 8px;

    padding: 15px;

}


.service-dot {

    width: 7px;
    height: 7px;

    border-radius: 50%;

    background: var(--green);

    box-shadow: 0 0 10px rgba(34,197,94,.7);

}


.service strong {

    display: block;

    font-size: 9px;

}


.service small {

    display: block;

    color: #566477;

    font-size: 7px;

    margin-top: 3px;

}


.service > b {

    color: var(--green);

    font-family: "JetBrains Mono";

    font-size: 7px;

}


/* =====================================================
   TOAST
===================================================== */


.toast {

    position: fixed;

    right: 25px;

    bottom: 25px;

    z-index: 100;

    display: flex;

    gap: 11px;

    align-items: center;

    background: #101720;

    border: 1px solid rgba(59,130,246,.25);

    padding: 12px 15px;

    border-radius: 8px;

    box-shadow: 0 15px 40px rgba(0,0,0,.45);

    transform: translateY(120px);

    opacity: 0;

    transition: .3s;

}


.toast.show {

    transform: none;

    opacity: 1;

}


.toast > span {

    color: var(--green);

}


.toast strong {

    display: block;

    font-size: 8px;

}


.toast p {

    color: #6d7b8e;

    font-size: 8px;

    margin-top: 2px;

}


/* =====================================================
   RESPONSIVE
===================================================== */


@media(max-width:1100px) {

    .stats-grid {
        grid-template-columns: repeat(2,1fr);
    }

    .dashboard-grid,
    .bottom-grid {
        grid-template-columns: 1fr;
    }

    .network-layout {
        grid-template-columns: 1fr;
        height: auto;
    }

    .cytoscape-panel {
        height: 600px;
    }

    .entity-panel {
        min-height: 450px;
    }

    .case-grid {
        grid-template-columns: 1fr;
    }

    .analytics-grid {
        grid-template-columns: repeat(2,1fr);
    }

}


@media(max-width:760px) {

    :root {
        --sidebar: 0px;
    }

    .sidebar {

        width: 100%;

        height: auto;

        position: relative;

        border-right: 0;

        border-bottom: 1px solid var(--border);

    }

    .sidebar nav {
        display: none;
    }

    .sidebar-bottom {
        display: none;
    }

    .main {
        margin-left: 0;
    }

    .page {
        padding: 20px;
    }

    .hero-heading,
    .page-title-row {
        flex-direction: column;
        align-items: flex-start;
    }

    .stats-grid,
    .analytics-grid {
        grid-template-columns: 1fr;
    }

    .data-grid {
        grid-template-columns: 1fr 1fr;
    }

    .network-toolbar {
        flex-wrap: wrap;
    }

    .search {
        max-width: none;
        width: 100%;
        flex-basis: 100%;
    }

    .table-head {
        display: none;
    }

    .table-row {
        grid-template-columns: 1fr 1fr;
    }

    .ai-dashboard {
        grid-template-columns: 1fr;
    }

    .audit-row {
        grid-template-columns: 35px 1fr;
    }

    .audit-row code,
    .audit-row small {
        display: none;
    }

}