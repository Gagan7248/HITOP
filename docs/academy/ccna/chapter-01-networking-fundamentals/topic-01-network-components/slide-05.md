
<div style="padding:12px; background:#ffffff; color:#243447; border-radius:12px; font-family:Arial,sans-serif;">

  <h1 style="font-size:32px !important; color:#173b59 !important; font-weight:800 !important; margin:0 0 12px !important; line-height:1.2;">2.4 Firewall</h1>

  <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px;">
    <span style="background:#e4f1fc; color:#205b86; padding:6px 12px; border-radius:20px; font-size:12px; font-weight:700;">NETWORK SECURITY</span>
    <span style="background:#e3f4eb; color:#226b49; padding:6px 12px; border-radius:20px; font-size:12px; font-weight:700;">SECURITY DEVICE</span>
  </div>

  <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; align-items:stretch;">

    <div style="display:flex; flex-direction:column; gap:12px;">
      <div style="background:#f0f6fb; border:1px solid #cbddeb; border-radius:10px; padding:15px;">
        <h3 style="color:#17699b !important; margin:0 0 8px !important; font-size:19px;">Definition</h3>
        <p style="color:#243447 !important; font-size:16px; line-height:1.6; margin:0;">A firewall is a network security device that monitors and controls incoming and outgoing network traffic based on security rules.</p>
      </div>

      <div style="background:#f0f6fb; border:1px solid #cbddeb; border-radius:10px; padding:15px;">
        <h3 style="color:#17699b !important; margin:0 0 8px !important; font-size:19px;">OSI Layer</h3>
        <p style="color:#243447 !important; font-size:15px; line-height:1.6; margin:0;">Depends on firewall type; traditional packet filtering can work at Layers 3 and 4, while advanced firewalls can inspect higher layers.</p>
      </div>

      <div style="background:#f0f6fb; border:1px solid #cbddeb; border-radius:10px; padding:15px;">
        <h3 style="color:#17699b !important; margin:0 0 8px !important; font-size:19px;">Real-world Example</h3>
        <p style="color:#243447 !important; font-size:15px; line-height:1.6; margin:0;">A company firewall blocks unauthorized Internet traffic from accessing its internal servers.</p>
      </div>
    </div>

    <div style="background:#f7f9fc; border:1px solid #d5e0eb; border-radius:10px; display:flex; align-items:center; justify-content:center; padding:12px; min-width:0;">
      <svg viewBox="0 0 380 300" style="width:100%; height:auto; display:block;" xmlns="http://www.w3.org/2000/svg">
        <text x="190" y="27" text-anchor="middle" font-size="16" font-weight="700" fill="#173b59">NETWORK TRAFFIC CONTROL</text>
        <path d="M105 125 H145 M235 125 H275" stroke="#3986b8" stroke-width="4" stroke-linecap="round"/>
        <path d="M135 119 L145 125 L135 131 M265 119 L275 125 L265 131" fill="none" stroke="#3986b8" stroke-width="3"/>
        <rect x="12" y="92" width="93" height="66" rx="9" fill="#e2f0fc" stroke="#3986b8" stroke-width="2"/>
        <text x="58" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#173b59">Internet</text>
        <text x="58" y="139" text-anchor="middle" font-size="12" fill="#173b59">Traffic</text>
        <rect x="145" y="65" width="90" height="120" rx="9" fill="#fff0d8" stroke="#d99532" stroke-width="2"/>
        <text x="190" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#805313">FIREWALL</text>
        <path d="M163 105 H217 M163 125 H217 M163 145 H217 M163 165 H217" stroke="#d99532" stroke-width="5" stroke-linecap="round"/>
        <rect x="275" y="92" width="93" height="66" rx="9" fill="#e0f4e9" stroke="#269879" stroke-width="2"/>
        <text x="321" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="#175d4c">Internal</text>
        <text x="321" y="139" text-anchor="middle" font-size="12" fill="#175d4c">Network</text>
        <path d="M190 185 V218" stroke="#d99532" stroke-width="2.5" stroke-dasharray="5 4"/>
        <rect x="112" y="218" width="156" height="48" rx="8" fill="#eee8fc" stroke="#9272d0" stroke-width="2"/>
        <text x="190" y="238" text-anchor="middle" font-size="13" font-weight="700" fill="#543a91">Security Rules</text>
        <text x="190" y="254" text-anchor="middle" font-size="11" fill="#543a91">Allow / Block</text>
      </svg>
    </div>

  </div>

  <div style="margin-top:17px; padding:17px 20px; border-radius:10px; background:#173b59;">
    <h3 style="color:#9ed5ff !important; font-size:17px; margin:0 0 12px !important;">MAIN FUNCTIONS</h3>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:11px; color:#ffffff; font-size:15px; font-weight:600; line-height:1.5;">
      <div>• Blocks unauthorized access</div>
      <div>• Allows permitted traffic</div>
      <div>• Filters network traffic</div>
      <div>• Protects internal networks</div>
      <div>• Applies security policies</div>
    </div>
  </div>

  <div style="margin-top:15px; padding:15px 18px; border:1px solid #cbddeb; border-radius:10px; background:#f0f6fb;">
    <h3 style="color:#17699b !important; font-size:17px; margin:0 0 12px !important;">IMPORTANT TERMS</h3>
    <div style="display:flex; flex-wrap:wrap; gap:9px;">
      <span style="background:#dcecf9; color:#173b59; padding:8px 12px; border-radius:7px; font-weight:700;">ACL</span>
      <span style="background:#dcecf9; color:#173b59; padding:8px 12px; border-radius:7px; font-weight:700;">Packet Filtering</span>
      <span style="background:#dcecf9; color:#173b59; padding:8px 12px; border-radius:7px; font-weight:700;">Stateful Inspection</span>
      <span style="background:#dcecf9; color:#173b59; padding:8px 12px; border-radius:7px; font-weight:700;">NAT</span>
      <span style="background:#dcecf9; color:#173b59; padding:8px 12px; border-radius:7px; font-weight:700;">Security Policy</span>
    </div>
  </div>

</div>
