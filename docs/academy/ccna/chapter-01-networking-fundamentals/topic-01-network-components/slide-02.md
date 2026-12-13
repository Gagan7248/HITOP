
<h1 style="font-size:30px; line-height:1.15; margin:0 0 12px; color:#17324d;">Network Components</h1>

<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; padding-bottom:10px; border-bottom:2px solid #dce8f2;">
  <span style="font-size:12px; font-weight:800; letter-spacing:1.5px; color:#3986b8;">NETWORK FUNDAMENTALS</span>
</div>

<div style="padding:14px 18px; background:#f1f7fc; border-left:5px solid #3986b8; border-radius:10px; margin-bottom:16px;">
  <p style="font-size:17px; line-height:1.5; color:#20364a; margin:0;">Network components are the hardware and software elements required to establish communication between network devices.</p>
  <p style="font-size:14px; font-weight:700; color:#2875a8; margin:7px 0 0;">Let's study them one by one.</p>
</div>

<div style="display:grid; grid-template-columns:1fr 1fr; gap:18px; align-items:stretch;">

  <div style="padding:18px; border:1px solid #dce8f2; border-radius:12px; background:#ffffff;">
    <p style="font-size:20px; font-weight:800; color:#173b59; margin:0 0 12px;">Router</p>

    <div style="display:flex; justify-content:center; align-items:center; min-height:150px; margin-bottom:12px;">
  
<svg viewBox="0 0 440 190" style="display:block; width:100%; max-width:380px; height:auto; margin:0 auto 12px;" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="routerBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#46596b"/>
      <stop offset="100%" stop-color="#172b3d"/>
    </linearGradient>
  </defs>
  <ellipse cx="220" cy="157" rx="175" ry="15" fill="#dce8f2"/>
  <path d="M72 65 L105 42 H369 L337 65 Z" fill="#60778a"/>
  <path d="M72 65 H337 V135 H72 Z" fill="url(#routerBody)" stroke="#12283a" stroke-width="2"/>
  <path d="M337 65 L369 42 V112 L337 135 Z" fill="#263e52" stroke="#12283a" stroke-width="2"/>
  <g fill="#d7e5ee">
    <rect x="94" y="82" width="100" height="7" rx="3"/>
    <rect x="94" y="96" width="100" height="7" rx="3"/>
  </g>
  <g fill="#5bd6a1">
    <circle cx="229" cy="91" r="4"/>
    <circle cx="244" cy="91" r="4"/>
    <circle cx="259" cy="91" r="4"/>
  </g>
  <g fill="#142536" stroke="#8ca3b5" stroke-width="1.5">
    <rect x="94" y="112" width="25" height="12" rx="2"/>
    <rect x="125" y="112" width="25" height="12" rx="2"/>
    <rect x="156" y="112" width="25" height="12" rx="2"/>
    <rect x="187" y="112" width="25" height="12" rx="2"/>
  </g>
  <g fill="#dce8f2" font-size="10" font-family="Arial" font-weight="bold">
    <text x="230" y="116">CISCO</text>
    <text x="230" y="128" font-size="7">NETWORK ROUTER</text>
  </g>
  <g stroke="#263e52" stroke-width="5" stroke-linecap="round">
    <path d="M105 42 L96 18"/>
    <path d="M350 47 L360 18"/>
  </g>
  <g fill="#3986b8">
    <circle cx="96" cy="17" r="4"/>
    <circle cx="360" cy="17" r="4"/>
  </g>
</svg>

</div>

    <p style="font-size:16px; line-height:1.5; color:#20364a; margin:0 0 12px;"><strong>Definition:</strong> A router is a Layer 3 networking device that connects different networks and forwards packets based on IP addresses.</p>

    <div style="padding:10px 12px; background:#eaf4fb; border-radius:8px;">
      <p style="font-size:15px; font-weight:800; color:#2875a8; margin:0 0 4px;">OSI Layer</p>
      <p style="font-size:16px; font-weight:700; color:#20364a; margin:0;">Layer 3 – Network Layer</p>
    </div>

    <div style="margin-top:14px;">
      <p style="font-size:14px; font-weight:800; letter-spacing:1px; color:#2875a8; margin:0 0 7px;">REAL-WORLD EXAMPLE</p>
      <p style="font-size:16px; line-height:1.5; color:#20364a; margin:0;">Your home Wi-Fi router connects your home network to your Internet Service Provider (ISP).</p>
    </div>
  </div>

  <div style="display:flex; flex-direction:column; gap:14px;">

    <div style="padding:16px 18px; border-radius:12px; background:#f1f7fc; border-left:5px solid #3986b8;">
      <p style="font-size:14px; font-weight:800; letter-spacing:1.2px; color:#2875a8; margin:0 0 8px;">MAIN FUNCTIONS</p>
      <ul style="font-size:16px; line-height:1.65; color:#20364a; margin:0; padding-left:22px;">
        <li>Connects different networks.</li>
        <li>Forwards packets using IP addresses.</li>
        <li>Selects the best available route.</li>
        <li>Connects a local network to the Internet.</li>
        <li>Separates broadcast domains by default.</li>
      </ul>
    </div>

    <div style="padding:15px 18px; border-radius:12px; background:#f7f4ff; border-left:5px solid #9272d0;">
      <p style="font-size:14px; font-weight:800; letter-spacing:1.2px; color:#6949a5; margin:0 0 9px;">IMPORTANT TERMS</p>
      <div style="display:flex; flex-wrap:wrap; gap:8px;">
        <span style="padding:7px 11px; border-radius:7px; background:#e9e1fa; color:#543a91; font-size:14px; font-weight:700;">Routing Table</span>
        <span style="padding:7px 11px; border-radius:7px; background:#e9e1fa; color:#543a91; font-size:14px; font-weight:700;">Default Gateway</span>
        <span style="padding:7px 11px; border-radius:7px; background:#e9e1fa; color:#543a91; font-size:14px; font-weight:700;">IP Address</span>
        <span style="padding:7px 11px; border-radius:7px; background:#e9e1fa; color:#543a91; font-size:14px; font-weight:700;">Static Routing</span>
        <span style="padding:7px 11px; border-radius:7px; background:#e9e1fa; color:#543a91; font-size:14px; font-weight:700;">Dynamic Routing</span>
      </div>
    </div>

  </div>
</div>

<div style="margin-top:16px; padding:16px 18px; border-radius:10px; background:#101820; color:#d5e7e0; border:1px solid #344b52;">
  <div style="display:flex; align-items:center; gap:8px; padding-bottom:10px; border-bottom:1px solid #344b52; margin-bottom:12px;">
    <span style="width:10px; height:10px; border-radius:50%; background:#ef4444;"></span>
    <span style="width:10px; height:10px; border-radius:50%; background:#eab308;"></span>
    <span style="width:10px; height:10px; border-radius:50%; background:#22c55e;"></span>
    <span style="font-size:12px; color:#9ca3af; margin-left:6px;">Cisco IOS CLI</span>
  </div>
  <div style="font-family:Consolas, monospace; font-size:15px; line-height:1.9;">
    <div><span style="color:#55d98b;">Router#</span> show ip route</div>
    <div><span style="color:#55d98b;">Router#</span> show ip interface brief</div>
    <div><span style="color:#55d98b;">Router#</span> show running-config</div>
    <div><span style="color:#55d98b;">Router#</span> show interfaces</div>
  </div>
</div>



