export const instruments = [
  { id: 'sousaphone', name: 'Souba', color: '#303e7a' },
  { id: 'trumpet', name: 'Trompette', color: '#4055a9' },
  { id: 'trombone', name: 'Trombone', color: '#9ec9e2' },
  { id: 'saxophone', name: 'Saxophone', color: '#5169cf' },
  { id: 'drums', name: 'Batterie', color: '#303e7a' },
  { id: 'tuba', name: 'Tuba', color: '#4055a9' },
];

const brass = '#f7e597';
const ink = '#202a54';
const skin = ['#e4bda7', '#edc2a6', '#dfb596', '#e5bfa3', '#e7b38b', '#dbb398'];

function person(i) {
  if (instruments[i].id === 'sousaphone') return `
    <defs>
      <radialGradient id="souba-bell" cx="34%" cy="62%" r="68%">
        <stop offset="0" stop-color="#4c3829"/>
        <stop offset=".15" stop-color="#513728"/>
        <stop offset=".42" stop-color="#b88643"/>
        <stop offset=".76" stop-color="#f4da86"/>
        <stop offset="1" stop-color="#c5944d"/>
      </radialGradient>
    </defs>
    <g class="legs">
      <path d="M79 171q30 9 59-1l5 67h-25l-10-48-5 49H79z" fill="#4055a9"/>
      <path d="m107 186 1 14m-22 0 2 29m41-30 4 29" fill="none" stroke="#303e7a" stroke-width="2"/>
      <path d="M79 230h24v10H79m38-10h25l1 10h-24" fill="#6a7ec0"/>
      <path d="M79 239h23v10H66q-3-7 13-10m42 0h21l13 8q3 4-6 4h-29z" fill="#f6f8fa" stroke="#b7bfca" stroke-width="1.2"/>
      <path d="M67 249h34m20 2h32m-69-9 8 4m36-4 8 5" stroke="#b7bfca" stroke-width="1.3"/>
    </g>
    <path d="M130 119 142 143 165 154" fill="none" stroke="#cda48f" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M98 94v20q13 16 26 0V92" fill="${skin[i]}"/>
    <path d="M90 110l8-2q12 16 25 0l9 4q-5 14-1 24l8 44q-30 12-61 0l8-44q5-13 4-26z" fill="#f6f8fa"/>
    <path d="M98 111q12 16 25 0m-31 2q1 13-4 23m42-21q-5 11-1 21" fill="none" stroke="#dce0e4" stroke-width="1.7"/>
    <path d="m87 116 7-2 5 34h24l3-35 7 4-3 33 7 34q-28 8-59-1l9-34z" fill="#303e7a"/>
    <path d="M96 151h27v19q-13 5-27-1z" fill="#4055a9" stroke="#7186bf" stroke-width="1"/>
    <path d="m91 137 7-1m27 1h7" stroke="#c5cbd2" stroke-width="3"/>
    <path d="M105 142v-21c0-16-7-27-21-27-19 0-28 17-28 37 0 26 23 44 52 44 28 0 46-17 46-40 0-17-14-27-22-42-9-17-15-35-10-64l63 20c-36 19-33 33-23 51 7 13 11 24 11 35 0 34-29 57-65 57-37 0-65-27-65-61 0-29 16-48 41-48 21 0 30 18 30 38v21z" fill="#dfb869" stroke="#9d8048" stroke-width="1.6"/>
    <path d="M50 145c6 22 29 36 57 36m9 0c28-4 44-21 44-46 0-21-19-38-22-52M49 122c3-19 15-32 32-32m21 10q8 10 8 23" fill="none" stroke="#fff0bf" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M52 161l12-7m80 11 10 12M131 90l23-10" stroke="#a8843f" stroke-width="2"/>
    <path d="M162 161q-8-2-5-6-4-4 0-6-2-4 3-5 1-4 6-1l7 4q3 6-2 12-3 5-9 2z" fill="#cda48f"/>
    <path d="m157 155 6 3m-6-9 9 5m-6-10 8 5" fill="none" stroke="#ac7964" stroke-width="1.1" stroke-linecap="round"/>
    <g transform="translate(-5 -25) scale(1.04 1.16)">
      <path d="M87 70q18-13 37-1l9 15-4 19q-8 17-23 11-20-5-21-27z" fill="${skin[i]}"/>
      <ellipse cx="86" cy="88" rx="5" ry="7" fill="${skin[i]}"/>
      <path d="M83 85q-5-12 4-19 19-12 35-1l7 12-9-5q-17-6-28 7l-2 10z" fill="#956148"/>
      <path d="m110 85 9-2" stroke="#96674d" stroke-width="2" stroke-linecap="round"/>
      <path d="m112 89 6-1" stroke="#51403b" stroke-width="1.7" stroke-linecap="round"/>
      <path d="m127 88 7 8-7 2" fill="${skin[i]}" stroke="#c79781" stroke-width="1" stroke-linejoin="round"/>
      <path d="m124 104 8-1m-27 1q5 3 9 1" fill="none" stroke="#b88372" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M80 63 86 41q14 6 27-1l16 22-1 10z" fill="#c99f59"/>
      <path d="M82 56q22 5 39-3l8 11-2 8-48-5z" fill="#4b4651"/>
      <path d="M72 72q27-15 63-9l7 6q-40-1-68 10z" fill="#d9b671" stroke="#ae8547" stroke-width="1.2"/>
      <path d="m89 46 7 3m5-2 9-2" stroke="#e9cd8e" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  if (instruments[i].id === 'trumpet') return `
    <defs><pattern id="trumpet-floral" width="17" height="18" patternUnits="userSpaceOnUse">
      <rect width="17" height="18" fill="#e5e1dd"/>
      <path d="M3 15q-2-6 4-9m0 0q-7 0-5-5 6 0 5 5m0 0q1-6 6-4 0 5-6 4m4 9q-2-5 4-5" fill="#647794" stroke="#647794" stroke-width=".8"/>
      <path d="M8 10q-5-5-5 0t5 0q5-5 5 0t-5 0" fill="#ceb7b3"/><circle cx="8" cy="10" r="1.3" fill="#b39867"/>
    </pattern></defs>
    <g class="legs">
      <path d="M87 147q-16 12-14 34l6 55h25l4-59 8 59h28l5-55q1-18-15-34z" fill="#4055a9"/>
      <path d="m108 174 1 19m-29-30 10 8m45-8-9 9M84 189l4 37m45-37-5 38" fill="none" stroke="#303e7a" stroke-width="2"/>
      <path d="m79 231 25 1-1 8H80m36-8 28-1-1 9h-26" fill="#6a7ec0"/>
      <path d="M77 238h24l2 9H62q-2-6 15-9m42 0h25l13 8q2 4-9 4h-29z" fill="#f6f8fa" stroke="#b7bfca" stroke-width="1.2"/>
      <path d="M63 248h40m17 2h35m-74-10 9 5m38-4 9 5" stroke="#b7bfca" stroke-width="1.5"/>
    </g>
    <path d="M81 51q-4-25 28-26 32 0 37 28l-2 37 8 11q-13 5-28-4H89q-17 7-17-8l4-22z" fill="#634a43"/>
    <path d="M141 110 164 119 165 87" fill="none" stroke="#d3a389" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M97 82v14l10 14h10l9-16V80" fill="${skin[i]}"/>
    <path d="M95 93q-20-1-23 24l12 5 3 31q24 9 48 0l-2-26 16-11q-1-17-21-23l-14 15z" fill="url(#trumpet-floral)"/>
    <path d="M83 96q5-3 11-2l3 27h26l6-27 12 5-8 28 1 24q-23 10-48 0l-1-28z" fill="#4055a9"/>
    <path d="m84 103 8 1m38-1 8 2" stroke="#c5cbd2" stroke-width="3"/>
    <path d="M95 121h31v19q-14 7-29 0z" fill="#354987" stroke="#7790c4" stroke-width="1"/>
    <path d="M99 136q12-8 23 0" fill="none" stroke="#d3bb80" stroke-width="1.5"/>
    <path d="M85 150q25 8 50 0l1 6q-26 8-52 0z" fill="#e1ddca"/>
    <path d="M88 152q23 7 44 0" fill="none" stroke="#a8a89e" stroke-width="3" stroke-dasharray="1 2"/>
    <rect x="107" y="152" width="9" height="6" rx="1" fill="#f6f8fa" stroke="#b4af9c"/>
    <path d="M88 50q5-16 24-13 25 1 26 25l-2 16q-5 19-23 20-20 0-28-19l-2-13z" fill="${skin[i]}"/>
    <ellipse cx="86" cy="70" rx="5" ry="8" fill="${skin[i]}"/>
    <path d="M82 61q-10-22 14-31 24-13 42 8 14 14 5 39l-8 13 2-28q-2-11-14-20-1 17-18 19l6-20q-11 2-17 18l-4 29-9-9z" fill="#74554b"/>
    <path d="M87 46q2-9 12-13m24 7q13 13 12 24M81 78l-1 15m62-15-2 14" fill="none" stroke="#967266" stroke-width="1.8" stroke-linecap="round"/>
    <g fill="none" stroke="#34303a" stroke-width="2.1">
      <rect x="94" y="61" width="18" height="16" rx="5"/><rect x="119" y="60" width="18" height="16" rx="5"/>
      <path d="M112 66q4-3 7 0m-25-1-8-1"/>
    </g>
    <path d="m101 68 5 1m20-1 4 1" stroke="#51403b" stroke-width="1.6" stroke-linecap="round"/>
    <path d="m117 69-2 9 6 1m8 5h6" fill="none" stroke="#b37b66" stroke-width="1.2" stroke-linecap="round"/>
    <ellipse cx="88" cy="85" rx="3" ry="5" fill="none" stroke="#e2cf9c" stroke-width="1.6"/>
    <path d="M116 94q6-1 9-4" fill="none" stroke="#d7a18a" stroke-width="1.2"/>`;
  if (instruments[i].id === 'trombone') return `
    <g class="legs">
      <path d="M94 153q-9 9-9 25l5 61h18l4-60 5 60h19l-1-61q0-15-7-25z" fill="#4055a9"/>
      <path d="m111 175 1 13m-18 7 3 34m30-35-1 35" fill="none" stroke="#303e7a" stroke-width="2"/>
      <path d="m89 232 19 1v8H90m27-8h19v8h-19" fill="#6a7ec0"/>
      <path d="M90 239h17v10H78q-3-6 12-10m29 0h17l11 8q3 5-7 5h-22z" fill="#292b31"/>
      <path d="M78 249h29m13 3h25" stroke="#ad9762" stroke-width="2"/>
      <path d="m92 241 9 4m23-3 9 4" stroke="#6c6b69" stroke-width="1.3"/>
    </g>
    <path d="M88 44q-20 0-18 23l-5 26q-2 15 16 18l14-29z" fill="#39302e"/>
    <path d="M98 83v13q12 15 25-1l-6-3V81M95 144h31q0 5 2 9v3q-17 6-34 0v-2q1-5 1-10z" fill="${skin[i]}"/>
    <path class="slide-arm" d="M131 114 156 121 177 99" fill="none" stroke="#c99e81" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M98 96q11 11 23-1l9 5q6 3 10 7 0 8-3 15-5 1-10-2l-1 24q-15 5-31 0l-1-23-8-2q0-16 12-23z" fill="#28272d"/>
    <path d="m96 132 2 9m25-9-1 9m-24 2q13 4 25 0" fill="none" stroke="#48444b" stroke-width="1.5"/>
    <path d="M94 154q17 6 34-1l7 12-13 19-36-13z" fill="#526bb1" stroke="#303e7a" stroke-width="1"/>
    <path d="m95 157-6 12 32 11 11-15m-42-5 2 8m32-12 4 9" fill="none" stroke="#7186bf" stroke-width="1.3"/>
    <path d="m123 176 5 2 6-9-4-2z" fill="#292b31"/>
    <path d="m96 99 13 36 19-34" fill="none" stroke="#baad89" stroke-width="1.1"/>
    <circle cx="110" cy="138" r="7" fill="#202a54" stroke="#5169cf" stroke-width="2.5"/>
    <path d="M110 134a3 3 0 1 0 3 3m-3-5v5" fill="none" stroke="#c5cbd2" stroke-width="1"/>
    <path d="M89 48q4-19 25-18 23 1 24 24l-5 26q-5 16-18 16-20-4-26-21z" fill="${skin[i]}"/>
    <ellipse cx="89" cy="67" rx="4.5" ry="7" fill="${skin[i]}"/>
    <path d="M86 62q-8-26 10-33 23-12 37 8 9 11 4 23l-6-12q-21-12-33 1l-4 15z" fill="#41332e"/>
    <path d="M93 40q14-12 28-4m-43 33-3 29" fill="none" stroke="#6c5142" stroke-width="2" stroke-linecap="round"/>
    <path d="m104 63 7-1m12 1 6 1" stroke="#654a3d" stroke-width="1.6" stroke-linecap="round"/>
    <path d="m105 67 6 1m12 0 5 1" stroke="#39302e" stroke-width="1.5" stroke-linecap="round"/>
    <path d="m119 68-2 9 5 1m6 6h5" fill="none" stroke="#b27d62" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="90" cy="79" r="2" fill="#d3bb80"/>`;
  if (instruments[i].id === 'saxophone') return `
    <g class="legs">
      <path d="M86 154q-13 18-9 39l6 45h23l5-55 8 55h23l4-53q-1-20-12-31z" fill="#4055a9"/>
      <path d="m111 177v15m-27-26 11 8m42-8-10 9m-41 20 5 35m43-36-3 36" fill="none" stroke="#303e7a" stroke-width="2"/>
      <path d="m82 231 24 1v8H84m34-8 24-1v9h-23" fill="#6a7ec0"/>
      <path d="M83 239h22v10H68q-2-6 15-10m37 0h22l12 8q3 4-7 4h-27z" fill="#f6f8fa" stroke="#b7bfca" stroke-width="1.2"/>
      <path d="M69 249h36m16 2h30m-63-9 9 4m30-4 9 4" stroke="#b7bfca" stroke-width="1.3"/>
    </g>
    <path transform="translate(10 8) scale(.91)" d="M80 48q-7-12 6-18-2-13 12-13 6-12 18-5 13-7 20 5 14 0 15 14 12 7 5 19 9 11 0 20 6 14-8 20 3 15-12 17l-44-1q-15 0-14-14-13-4-7-18-9-8-1-18z" fill="#675548"/>
    <path d="M97 83v14q12 18 25-1V84" fill="${skin[i]}"/>
    <path d="m142 120 13 29-18-15" fill="none" stroke="#cda58b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="m79 124 2 27" fill="none" stroke="${skin[i]}" stroke-width="12" stroke-linecap="round"/>
    <path d="M96 94 79 99q-14 8-15 28l20 8 3 24q24 10 49-1l-2-22 19-10q-7-24-30-32-10 15-27 0z" fill="#ffffff"/>
    <path d="M97 97q12 11 24-1m-57 31 19 8m50 1 19-10" fill="none" stroke="#dce0e4" stroke-width="1.8"/>
    <path d="m80 99 10-3 8 31h27l4-32 11 6-6 35 1 22q-23 10-48 0l-2-28z" fill="#4055a9"/>
    <path d="M95 130h29v18q-14 5-29 0z" fill="#354987" stroke="#7186bf" stroke-width="1.2"/>
    <path d="M90 155q20 8 42 0" fill="none" stroke="#303e7a" stroke-width="2"/>
    <rect x="86" y="112" width="10" height="9" rx="2" fill="#202a54"/><rect x="126" y="111" width="10" height="9" rx="2" fill="#202a54"/>
    <path d="M98 94q-3 16 16 37l16-34" fill="none" stroke="#292b31" stroke-width="6" stroke-linejoin="round"/>
    <path d="m114 131 16 10" stroke="#292b31" stroke-width="3"/><rect x="109" y="121" width="8" height="6" rx="1.5" fill="#515760"/>
    <g transform="translate(5 4) scale(.96)">
      <path d="M88 46q10-16 29-7 18 7 20 27l-4 16q-5 17-21 18-19-3-25-22l-3-15z" fill="${skin[i]}"/>
      <ellipse cx="87" cy="69" rx="4" ry="7" fill="${skin[i]}"/>
      <path d="M83 67q-9-13-2-22-1-13 12-15 5-13 18-8 11-8 20 3 17 3 14 19 9 14-2 25l-8-9q4-9-4-17-10 4-17-8-3 12-17 13 2 11-7 17l2 17-10-5z" fill="#675548"/>
      <path d="M92 40q-8-5-2-12m7 7q8-2 8-10m12 3q9-5 14 4m9 10q7 5 0 11M80 53q-7 5 1 11m-3 10q-4 10 6 11m2 3q-2 6 5 7m55-35q7 7 0 12m-1 9q7 8-3 14" fill="none" stroke="#9a7f68" stroke-width="2.2" stroke-linecap="round"/>
      <g stroke="#292b31" stroke-width="2.6">
        <rect x="93" y="58" width="19" height="17" rx="5" fill="#9ec9e2" fill-opacity=".14"/>
        <rect x="119" y="57" width="20" height="17" rx="5" fill="#9ec9e2" fill-opacity=".14"/>
        <path d="M112 63q4-3 7 0m-26-1-7-1" fill="none"/>
      </g>
      <path d="m99 66 6 1m21-2 5 1" stroke="#675548" stroke-width="1.5" stroke-linecap="round"/>
      <path d="m116 68-2 10 6 1m5 7q4 2 8-1" fill="none" stroke="#b9876d" stroke-width="1.2" stroke-linecap="round"/>
    </g>`;
  if (instruments[i].id === 'drums') return `
    <path d="M88 177h51m-26 1v53m0-4-16 17m16-17 17 17" fill="none" stroke="#595f7a" stroke-width="3"/>
    <ellipse cx="112" cy="175" rx="33" ry="7" fill="${ink}"/>
    <g class="legs">
      <path d="M79 178q-24 8-24 24l9 28 16-3-6-28 26-11M139 181l21 20-12 29 16 5 17-34q3-13-21-25" fill="${skin[i]}"/>
      <path d="M87 158q26 8 53 0l28 23-19 20-34-20-34 18-25-16z" fill="#303e7a"/>
      <path d="m111 169 4 12m-41 5 9 3m59-4 11 6" fill="none" stroke="#4055a9" stroke-width="2"/>
      <path d="m64 223 16-2 2 15-18 4m86-16 17 6-5 14-18-6" fill="#9ec9e2"/>
      <path d="m64 232 17-2 3 15q-19 7-42 3l3-8zM147 234l16 4 17 7q6 3 5 7h-43z" fill="#ffffff" stroke="#b7bfca" stroke-width="1"/>
      <path d="M42 248q22 5 42-1m59 5h42" fill="none" stroke="#dce0e4" stroke-width="3" stroke-linecap="round"/>
      <path d="m60 236 12 7m-8-10 10 7m79-1 10 9m-6-8 11 7" fill="none" stroke="#b7bfca" stroke-width="1"/>
    </g>
    <path d="M102 81v15q-18-5-22 13l12 21h42l17-19q-3-17-22-16l-3-15" fill="${skin[i]}"/>
    <path d="m88 94 12-3q0 18 16 18t15-18l12 6-5 33 9 35q-31 10-63-1l7-35z" fill="#dce0e4"/>
    <path d="M100 92q0 20 16 20t15-20M91 127l-3 27m49-27 6 31m-45 3 26 2" fill="none" stroke="#b7bfca" stroke-width="1.8"/>
    <path d="m102 94 11 31 14-31m-14 31v8" fill="none" stroke="#59504a" stroke-width=".9"/>
    <rect x="111.5" y="127" width="3" height="7" rx="1" fill="#f6f8fa" stroke="#595f7a" stroke-width=".6"/>
    <g transform="translate(-16 -12) scale(1.14) rotate(7 113 65)">
      <path d="M89 51q1-22 27-22 26 0 24 29l-5 24q-9 19-26 12-19-7-20-31z" fill="${skin[i]}"/>
      <ellipse cx="88" cy="64" rx="5" ry="8" fill="${skin[i]}"/>
      <path d="M88 60q-10-24 5-30l-2-5 12 1q15-11 24-2 18 2 17 18l-6 17-5-17q-16 9-29 3l-9 16z" fill="#352d2b"/>
      <path d="m95 34 12-4m-3 8q13-9 23-4" fill="none" stroke="#50403a" stroke-width="2" stroke-linecap="round"/>
      <path d="M92 70q7 7 13 7l8-4 10 4q8 0 14-9l-2 14q-10 17-25 10-12-4-16-14z" fill="#574039" opacity=".18"/>
      <path d="m104 77 9-3 10 4" fill="none" stroke="#574039" stroke-width="1.4" stroke-linecap="round" opacity=".3"/>
      <path d="m109 83 12 1" stroke="#966c58" stroke-width="1.3" stroke-linecap="round"/>
      <path d="m115 64 5 10-7 1" fill="none" stroke="#b77f60" stroke-width="1.6" stroke-linecap="round"/>
      <path d="m88 58 6 2m18 0h6" stroke="#211f2a" stroke-width="2.5"/>
      <path d="M94 56q9-3 17 0v8q-1 8-10 7-8-1-9-9zM119 56q10-3 18-1l-1 9q-1 7-9 7-9 0-10-8z" fill="#292432" stroke="#211f2a" stroke-width="2"/>
      <path d="m97 59 5 2m20-2 5 1" stroke="#9ec9e2" stroke-width="1.3" opacity=".7"/>
    </g>`;
  return `
    <g class="legs">
      <path d="M98 175q29 8 53-2l8 22-8 44h-24l-7-46-7 46H89l4-48z" fill="#303e7a"/>
      <path d="m119 187 1 14m-21-5-2 32m42-34 3 34" fill="none" stroke="#202a54" stroke-width="2"/>
      <path d="M90 231h23v9H89m38-9h25l-1 9h-24" fill="#4055a9"/>
      <path d="M90 239h22v10H75q-2-7 15-10m38 0h23l13 8q3 4-6 4h-30z" fill="#292b31"/>
      <path d="M76 249h36m17 2h33" stroke="#c5cbd2" stroke-width="2"/>
    </g>
    <path d="M115 84v15q13 13 25-3V82" fill="${skin[i]}"/>
    <path d="M86 125 76 141" fill="none" stroke="#bd947e" stroke-width="11" stroke-linecap="round"/>
    <path d="m157 127 5 26" fill="none" stroke="${skin[i]}" stroke-width="14" stroke-linecap="round"/>
    <path d="M109 95 92 102q-12 6-15 28l17 7 4 43q32 11 60-2l-7-41 18-9q-4-23-29-33-14 15-31 0z" fill="#ffffff"/>
    <path d="M110 98q16 16 30 0m-62 32 15 6m59 1 15-8m-15 23 3 20m-51 6q23 7 43 0" fill="none" stroke="#dce0e4" stroke-width="1.6"/>
    <path d="M94 102 104 98 112 129h28l3-30 11 6-6 30 9 43q-29 13-59 2l2-45z" fill="#303e7a"/>
    <path d="M116 136h28v25q-13 6-27 0z" fill="#4055a9" stroke="#7186bf" stroke-width="1.2"/>
    <path d="m107 119-5 1m44 0-6-1" stroke="#c5cbd2" stroke-width="3"/>
    <path d="M114 97q3 14 18 18l14-17" fill="none" stroke="#292b31" stroke-width="5"/>
    <path d="m129 110-14-5-1 18 16-4 14 6 2-19-16 5z" fill="#bfc6c7" stroke="#788390" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="m119 111 4 2m-6 5 6-1m15-5 4-2m-4 7 3 2" stroke="#f6f8fa" stroke-width="2" stroke-linecap="round"/>
    <path d="m118 114 2 1m3 5 2-2m12-4 3 1m0 6 2-1" stroke="#788390" stroke-width="1.5"/>
    <rect x="127" y="109" width="7" height="12" rx="2" fill="#68747c"/>
    <g transform="translate(7 5) scale(.94)">
      <path d="M103 43q16-20 36-8 18 10 16 32l-4 14q-8 22-28 18-20-5-23-28z" fill="${skin[i]}"/>
      <ellipse cx="152" cy="72" rx="5" ry="8" fill="${skin[i]}"/>
      <path d="M98 67q-7-19 4-30-1-12 15-14 12-8 24 1 18-1 22 17 8 14-2 28l-8 8-2-19q-8-8-7-20-15 2-29 14l-11 16z" fill="#302d2b"/>
      <path d="M105 44q13-16 29-13m-26 22q20-16 31-13m9 8q6 6 6 14" fill="none" stroke="#51463c" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M137 39q-8 13-22 17m29-12q-2 11-10 15" fill="none" stroke="#51463c" stroke-width="1.1" stroke-linecap="round"/>
      <path d="M108 59q5-2 10 0m14-1q5-1 10 2" fill="none" stroke="#675043" stroke-width="2" stroke-linecap="round"/>
      <path d="m108 65q4-3 8 0m16 0q4-3 8 0" fill="none" stroke="#40332d" stroke-width="1.7" stroke-linecap="round"/>
      <path d="m123 65-4 10 6 1m-11 8q6 4 13 0" fill="none" stroke="#ad7963" stroke-width="1.3" stroke-linecap="round"/>
    </g>`;
}

const instrumentsSvg = [
  `<g transform="rotate(14 168 25)">
     <ellipse cx="168" cy="25" rx="48" ry="55" fill="${brass}" stroke="#a8843f" stroke-width="2"/>
     <ellipse cx="168" cy="25" rx="44" ry="51" fill="url(#souba-bell)" stroke="#bd8f49" stroke-width="1.2"/>
     <path d="M134 4q13-27 37-26m31 22q15 36-12 60" fill="none" stroke="#fff0bf" stroke-width="3" stroke-linecap="round"/>
     <path d="M176 33q10-14 13-39 14 26-13 39" fill="#fae29a" opacity=".65"/>
   </g>
   <g fill="none" stroke-linecap="round">
     <defs><path id="souba-slides" d="M136 95h2q8 0 8 10v19q0 13-13 13h-22m1 8H97a7 7 0 0 0 0 14h18q6 0 6-7v-8m9 0h6q8 0 8 8v6a7 7 0 0 1-14 0v-7"/></defs>
     <use href="#souba-slides" stroke="#9d8048" stroke-width="6"/>
     <use href="#souba-slides" stroke="${brass}" stroke-width="3.5"/>
   </g>
   <path d="M130 92h3l5 2v2l-5 2h-3z" fill="#dce0e4" stroke="#788390" stroke-width=".7"/>
   <g fill="#d5b46b" stroke="#9d8048" stroke-width="1">
     <rect x="109" y="132" width="7" height="22" rx="2"/><rect x="118" y="132" width="7" height="22" rx="2"/><rect x="127" y="132" width="7" height="22" rx="2"/>
   </g>
   <path d="M111 135v16m9-16v16m9-16v16" stroke="#fff0bf" stroke-width="1.5"/>
   <path d="M112 127v5m9-5v5m9-5v5" stroke="#788390" stroke-width="2"/>
   <path d="M110 127h5m4 0h5m4 0h5" stroke="#dce0e4" stroke-width="2.7" stroke-linecap="round"/>
   <path d="M90 112q-9-1-11 9l-5 26q-1 9 8 6l25-15 4-5-2-6 5-5-5-1q-6 2-8 7l-13 9 4-15z" fill="${skin[0]}"/>
   <path d="M106 126q3-7 10-7l6-1q8 0 8 6m-18 0q0-5 6-5m3 5q0-6 4-5" fill="none" stroke="${skin[0]}" stroke-width="4.5" stroke-linecap="round"/>
   <path d="M112 119q-3 2-3 6m11-7q-2 2-2 6m-14 8 6-3" fill="none" stroke="#bb8b75" stroke-width="1.2" stroke-linecap="round"/>`,
  `<g class="horn">
   <path d="M159 89q-2-7-2-16h15l-2 16z" fill="#b98369"/>
   <path d="M152 75q0-9 8-5 3-4 6-1 7-2 6 6a2 2 0 0 1-4 0q-2-4-4 0a2 2 0 0 1-4 0q-2-4-4 0a2 2 0 0 1-4 0" fill="#d3a389"/>
   <path d="M160 70q-2 2 0 5m6-6q-1 2 1 5" fill="none" stroke="#b98369" stroke-width="1.1" stroke-linecap="round"/>
   <path d="M146 87h36q9 0 9 9t-9 9h-36q-9 0-9-9t9-9z" fill="none" stroke="#a8843f" stroke-width="5"/>
   <path d="M146 87h36q9 0 9 9t-9 9h-36q-9 0-9-9t9-9z" fill="none" stroke="${brass}" stroke-width="3"/>
   <path d="M140 84h41q7 0 9 7" fill="none" stroke="#d5b46b" stroke-width="3" stroke-linecap="round"/>
   <path d="M132 81h3q1 2 5 2h3v3h-3q-4 0-5 2h-3z" fill="#dce0e4" stroke="#788390" stroke-width=".7"/>
   <path d="M153 88h24c16 0 26-7 34-16v32c-9-8-18-12-34-12h-24z" fill="${brass}" stroke="#a8843f" stroke-width="1.3" stroke-linejoin="round"/>
   <path d="M178 89q18 0 29-13" fill="none" stroke="#fff0bf" stroke-width="1.5" stroke-linecap="round"/>
   <ellipse cx="211" cy="88" rx="6" ry="18" fill="#d5b46b" stroke="#a8843f" stroke-width="1.2"/>
   <ellipse cx="212" cy="88" rx="3.5" ry="14.5" fill="#886333"/>
   <path d="M214 78q3 10 0 19" fill="none" stroke="#fff0bf" stroke-width="1.2" stroke-linecap="round"/>
   <g fill="#d5b46b" stroke="#a8843f" stroke-width=".8">
     <rect x="151" y="83" width="6" height="20" rx="2"/><rect x="159" y="83" width="6" height="20" rx="2"/><rect x="167" y="83" width="6" height="20" rx="2"/>
   </g>
   <path d="M153 86v14m8-14v14m8-14v14" stroke="#fff0bf" stroke-width="1.2"/>
   <path d="M154 78v5m8-5v5m8-5v5" stroke="#788390" stroke-width="1.6"/>
   <path d="M152 78h4m4 0h4m4 0h4" stroke="#bdc5cd" stroke-width="2.5" stroke-linecap="round"/>
   <path d="M75 118q6-2 9-9l19 9q1 1 3 0l24-11q3-4 13-6 5-2 7 2l-1 6-9 3-33 18q-3 2-7 0-19-7-25-12z" fill="${skin[1]}"/>
   <path d="m140 105 8-1m-8 4 6-1" stroke="#c99479" stroke-width="1.1" stroke-linecap="round"/>
   </g>`,
  `<g class="horn">
   <path d="M86 119q7-1 10-7l14 5q1 .5 2-.5l21-17.5a5 5 0 0 1 6 8l-24 20q-3 2.5-7 1-14-5-22-9z" fill="${skin[2]}"/>
   <path d="M148 102h-3c-7 0-10-3-10-10V82c0-11 6-16 16-16h10c11 0 19-5 25-12v30c-9-9-16-12-25-12h-10q-12 0-12 10v10q0 6 6 6h3z" fill="${brass}" stroke="#a8843f" stroke-width="1.2" stroke-linejoin="round"/>
   <path d="M138 92V82q0-13 13-13h10q12-1 22-11" fill="none" stroke="#fff0bf" stroke-width="1.3" stroke-linecap="round"/>
   <ellipse cx="186" cy="69" rx="5.5" ry="17" fill="#d5b46b" stroke="#a8843f" stroke-width="1.2"/>
   <ellipse cx="187" cy="69" rx="3" ry="13.5" fill="#886333"/>
   <path d="M189 60q2 9 0 18" fill="none" stroke="#fff0bf" stroke-width="1.1" stroke-linecap="round"/>
   <path d="M143 85h71m-66 15h66" stroke="#9da8b5" stroke-width="3.5"/>
   <path d="M143 84.5h71m-66 15h66" stroke="#f6f8fa" stroke-width="1.5"/>
   <path d="M132 81h3q1 2 5 2h3v3h-3q-4 0-5 2h-3z" fill="#dce0e4" stroke="#788390" stroke-width=".7"/>
   <path d="M148 86v13" stroke="#a8843f" stroke-width="3"/>
   <path d="M149 86v13" stroke="${brass}" stroke-width="1.3"/>
   <path d="M132 106q-3-4 0-8l9-6q5-3 7 1l-1 8q-4 5-9 4z" fill="${skin[2]}"/>
   <path d="m141 94 5 1m-6 2 6 1m-6 2 5 1" stroke="#b98770" stroke-width="1" stroke-linecap="round"/>
   <g transform="translate(129 109) rotate(-40)">
     <path d="M0-5.5q-1 5.5 0 11" fill="none" stroke="#59504a" stroke-width="3.2" stroke-linecap="round"/>
     <circle r="3.6" fill="#f6f8fa" stroke="#d3bb80" stroke-width="1.2"/>
     <path d="M0-2v2h1.5" fill="none" stroke="#595f7a" stroke-width=".8" stroke-linecap="round"/>
   </g>
   <g class="slide">
     <path d="M174 85h57a7.5 7.5 0 0 1 0 15h-57" fill="none" stroke="#a8843f" stroke-width="4"/>
     <path d="M174 85h57a7.5 7.5 0 0 1 0 15h-57" fill="none" stroke="${brass}" stroke-width="2.2"/>
     <path d="M175 83v4m0 11v4" stroke="#c5cbd2" stroke-width="2"/>
     <path d="M181 85v15" stroke="#a8843f" stroke-width="3"/>
     <path d="M182 86v13" stroke="${brass}" stroke-width="1.2"/>
     <path d="M175 102q-4-3-2-7l5-5q4-3 7 0l1 7q-1 5-6 6z" fill="#c99e81"/>
     <path d="m180 92 5 1m-5 2 5 1m-5 2 4 1" stroke="#a97a60" stroke-width="1" stroke-linecap="round"/>
     <path d="m175 97 4-3" stroke="${skin[2]}" stroke-width="3" stroke-linecap="round"/>
   </g>
   </g>`,
  `<path d="M81 151q17 2 36-1" fill="none" stroke="${skin[3]}" stroke-width="12" stroke-linecap="round"/>
   <path d="M143 92q13 9 0 19" fill="none" stroke="#a8843f" stroke-width="7"/>
   <path d="M143 92q13 9 0 19" fill="none" stroke="${brass}" stroke-width="4"/>
   <path d="m131 84 8 1 8 7-4 4-7-6h-5z" fill="#292b31"/>
   <path d="m140 88-3 4" stroke="#d5b46b" stroke-width="2"/>
   <path d="M139 109l7 2-20 59c-5 12-7 18 2 22 8 4 17-1 20-11 4-13 6-25 2-37l32 9c-11 7-12 22-18 35-7 18-29 25-45 15-13-7-12-21-6-36z" fill="${brass}" stroke="#a8843f" stroke-width="1.5" stroke-linejoin="round"/>
   <path d="M143 113l-22 62q-8 16 8 23" fill="none" stroke="#fff0bf" stroke-width="2.5" stroke-linecap="round"/>
   <path d="M118 188q-1 11 13 14 19 4 26-19" fill="none" stroke="#d1aa59" stroke-width="3" stroke-linecap="round"/>
   <path d="M157 184c5-13 4-24 1-33" fill="none" stroke="#fff0bf" stroke-width="2" stroke-linecap="round"/>
   <path d="M142 118l-18 54m14-55-18 53" stroke="#a8843f" stroke-width="1.3"/>
   <g fill="#fff0bf" stroke="#a8843f" stroke-width="1">
     <ellipse cx="136" cy="123" rx="3.5" ry="3"/><ellipse cx="132" cy="135" rx="3.5" ry="3"/>
     <ellipse cx="128" cy="147" rx="3.5" ry="3"/><ellipse cx="124" cy="159" rx="3.5" ry="3"/>
     <ellipse cx="120" cy="171" rx="3.5" ry="3"/>
   </g>
   <path d="M125 174h27" stroke="#a8843f" stroke-width="2"/>
   <ellipse cx="166.5" cy="148" rx="17.5" ry="8" transform="rotate(18 166.5 148)" fill="#ba934e" stroke="#a8843f" stroke-width="1.3"/>
   <ellipse cx="166.5" cy="148" rx="14" ry="5.5" transform="rotate(18 166.5 148)" fill="#765a31"/>
   <ellipse cx="167.5" cy="149" rx="12" ry="4" transform="rotate(18 167.5 149)" fill="#493e2d"/>
   <ellipse cx="166.5" cy="148" rx="17.5" ry="8" transform="rotate(18 166.5 148)" fill="none" stroke="#f7e597" stroke-width="2.2"/>
   <path d="M144 132q-3-7-9-9-5 0-3 5-5 0-2 5-5 1-2 5l9 4q5 0 7-4z" fill="#cda58b"/>
   <path d="M132 128q4 0 8 4m-10 1q4 0 8 4" fill="none" stroke="#a87560" stroke-width="1.2" stroke-linecap="round"/>
   <path d="M115 145q5-3 10-1l6 2q4 2 1 5 2 4-2 5 0 5-5 4l-11-4z" fill="${skin[3]}"/>
   <path d="M132 151q-4-2-8-2m6 7q-4-2-8-2" fill="none" stroke="#b9876d" stroke-width="1.2" stroke-linecap="round"/>`,
  `<g fill="none" stroke="#788390" stroke-width="2.5" stroke-linecap="round">
     <path d="M40 140v37h34m107-40v40h-30M113 182v62m0-25-23 29m23-29 24 29m-24-16v18"/>
     <path d="M42 230 30 248m48-16 12 16"/>
   </g>
   <path d="m83 107-8 25m68-25 14 22" fill="none" stroke="${skin[4]}" stroke-width="13" stroke-linecap="round"/>
   <ellipse cx="40" cy="140" rx="29" ry="6" fill="#c9aa69" stroke="#a8843f" stroke-width="1"/>
   <path d="m34 137 6-3 6 3" fill="#dac182"/><path d="M40 135v-4" stroke="#595f7a" stroke-width="3"/>
   <ellipse cx="181" cy="137" rx="29" ry="7" fill="#c9aa69" stroke="#a8843f" stroke-width="1"/>
   <path d="m175 134 6-3 6 3" fill="#dac182"/><path d="M181 132v-4" stroke="#595f7a" stroke-width="3"/>
   <ellipse cx="62" cy="219" rx="33" ry="31" fill="#f6f8fa" stroke="#c5cbd2" stroke-width="3"/>
   <ellipse cx="53" cy="223" rx="30" ry="29" fill="#ffffff" stroke="#788390" stroke-width="2"/>
   <path d="m31 203 4-5m39 3 4 5m-54 21 1 5m47 13 5-4" stroke="#9da8b5" stroke-width="4"/>
   <path d="m37 215 16-2 14-9 3 20-16-5-16 3z" fill="#303e7a"/>
   <path d="m42 221 2 8 9-1-1-8" fill="none" stroke="#303e7a" stroke-width="2"/>
   <text x="53" y="240" text-anchor="middle" fill="${ink}" font-size="6" font-family="Georgia,serif">brass de pouet</text>
   <path d="M75 166v15c0 15 76 15 76 0v-15" fill="#d5ae68" stroke="#788390" stroke-width="2"/>
   <path d="M75 179c0 15 76 15 76 0" fill="none" stroke="#e3e7eb" stroke-width="4"/>
   <ellipse cx="113" cy="166" rx="38" ry="12" fill="#ffffff" stroke="#788390" stroke-width="2"/>
   <ellipse cx="113" cy="166" rx="34" ry="9" fill="#f6f8fa" stroke="#dce0e4"/>
   <path d="M79 172v10m17-5v11m34-11v11m17-16v10" stroke="#595f7a" stroke-width="3" stroke-linecap="round"/>
   <path d="M92 155v-9" stroke="#595f7a" stroke-width="2"/>
   <path d="m82 146 21-2 15 10-5 7-25-1-12-7z" fill="#168cce"/>
   <path d="m76 153 12 7 25 1 5-7-12 3-20-2z" fill="#0868b0"/>
   <path d="m88 147 10-1-3 6-10-1" fill="#53ade2"/>
   <g class="drum-arm left-arm">
     <path d="m75 132-17-10" fill="none" stroke="${skin[4]}" stroke-width="13" stroke-linecap="round"/>
     <g class="drum-hand left-hand">
       <path d="M26 100 65 127" stroke="#f3dfb4" stroke-width="3" stroke-linecap="round"/>
       <path d="m57 121 3 2" stroke="${skin[4]}" stroke-width="7" stroke-linecap="round"/>
     </g>
   </g>
   <g class="drum-arm right-arm">
     <path d="m157 129-18 12" fill="none" stroke="${skin[4]}" stroke-width="13" stroke-linecap="round"/>
     <g class="drum-hand right-hand">
       <path d="M146 138 108 151" stroke="#f3dfb4" stroke-width="3" stroke-linecap="round"/>
       <path d="m137 142 4-2" stroke="${skin[4]}" stroke-width="7" stroke-linecap="round"/>
     </g>
   </g>`,
  `<path d="M76 141 82 107" fill="none" stroke="#bd947e" stroke-width="11" stroke-linecap="round"/>
   <g transform="translate(28.5 21) scale(.75)">
   <path d="M91 108l30 69q17 36-16 40l-22 1q-33 0-38-36l-8-45q-5-36 27-35h8" fill="none" stroke="#797c70" stroke-width="20"/>
   <path d="M91 108l30 69q17 36-16 40l-22 1q-33 0-38-36l-8-45q-5-36 27-35h8" fill="none" stroke="#d5cfaf" stroke-width="14"/>
   <path d="M43 133q-4-25 20-25m-15 72q5 28 29 32m29-3q24-4 9-29" fill="none" stroke="#f4edda" stroke-width="3" stroke-linecap="round"/>
   <path d="M31 40q35 16 49 72l21-6Q79 55 103 20z" fill="#d5cfaf" stroke="#878469" stroke-width="2"/>
   <path d="M52 46q25 25 33 59m5-2Q77 54 86 36" fill="none" stroke="#f4edda" stroke-width="3" stroke-linecap="round"/>
   <ellipse cx="67" cy="30" rx="38" ry="13" transform="rotate(-16 67 30)" fill="#bca66d" stroke="#ece6cc" stroke-width="3"/>
   <ellipse cx="67" cy="30" rx="30" ry="8" transform="rotate(-16 67 30)" fill="#747055"/>
   <path d="M112 84h-10q-19 0-23 17l-5 20h27v29h-7" fill="none" stroke="#797c70" stroke-width="7" stroke-linejoin="round"/>
   <path d="M112 84h-10q-19 0-23 17l-5 20h27v29h-7" fill="none" stroke="#ece6cc" stroke-width="4" stroke-linejoin="round"/>
   <path d="M110 80h5v8h-5l-4-2v-4z" fill="#dce0e4" stroke="#788390" stroke-width="1"/>
   <path d="M59 151v30q0 12 10 12t10-12v-30m-6 0v41q0 11 10 11t10-11v-39m-5 0v41q0 9 9 9t9-9v-33" fill="none" stroke="#797c70" stroke-width="6"/>
   <path d="M59 151v30q0 12 10 12t10-12v-30m-6 0v41q0 11 10 11t10-11v-39m-5 0v41q0 9 9 9t9-9v-33" fill="none" stroke="#ece6cc" stroke-width="3"/>
   <g fill="#c5c5af" stroke="#797c70" stroke-width="1">
     <rect x="60" y="137" width="8" height="35" rx="2"/><rect x="73" y="137" width="8" height="35" rx="2"/><rect x="86" y="137" width="8" height="35" rx="2"/>
   </g>
   <path d="M64 138v-13m13 13v-13m13 13v-13" stroke="#788390" stroke-width="3"/>
   <path d="M59 125h10m3 0h10m3 0h10m-29 16v27m13-27v27m13-27v27" stroke="#f6f8fa" stroke-width="2.5" stroke-linecap="round"/>
   <path d="M66 117q-1-12 9-12l9-1q9 0 9 11-14-2-27 2z" fill="#bd947e"/>
   <path d="M64 123q0-10 7-13m6 13q-2-10 4-14m9 14q3-9-2-14" fill="none" stroke="#bd947e" stroke-width="5.5" stroke-linecap="round"/>
   <path d="M76 106q-4 4-4 11m13-11q-3 4-2 9" fill="none" stroke="#966a55" stroke-width="1.5" stroke-linecap="round"/>
   </g>
   <path d="M162 153q-16 2-34 7" fill="none" stroke="${skin[5]}" stroke-width="14" stroke-linecap="round"/>
   <path d="M132 154l-9-3q-4-1-5 3l-5 2q-4 2-1 6-2 4 2 5 0 4 5 4l13-5z" fill="${skin[5]}"/>
   <path d="M118 154q4-1 7 1m-13 7 9-3m-7 8 9-3" fill="none" stroke="#ae8068" stroke-width="1.2" stroke-linecap="round"/>`,
];

export function musicianSvg(i) {
  const drawing = `${person(i)}${instrumentsSvg[i]}`;
  return `<svg viewBox="0 0 230 270" aria-hidden="true" class="musician-art">
    <ellipse class="shadow" cx="113" cy="249" rx="62" ry="8" fill="#202a54" opacity=".12"/>
    <g class="performer">${instruments[i].id === 'drums' ? `<g transform="translate(17 38) scale(.85)">${drawing}</g>` : drawing}</g>
    <g class="music-notes" fill="${instruments[i].color}">
      <text class="note note-one" x="170" y="50" font-size="25">♪</text>
      <text class="note note-two" x="51" y="82" font-size="21">♫</text>
      <text class="note note-three" x="194" y="33" font-size="19">♪</text>
    </g>
  </svg>`;
}

export function icon(name, size = 20) {
  const paths = {
    play: '<path d="m9 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>',
    volume: '<path d="m11 5-6 5H2v4h3l6 5zM15 8q6 4 0 8m3-11q9 7 0 14"/>',
    muted: '<path d="m11 5-6 5H2v4h3l6 5zM16 9l6 6m0-6-6 6"/>',
    loop: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H3"/>',
    restart: '<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6"/>',
    upload: '<path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',
    music: '<path d="M9 17V5l11-2v12M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
    sticks: '<path d="M4 21 17.4 5.5M20 21 6.6 5.5"/><g fill="currentColor" stroke-width=".6"><ellipse cx="18.2" cy="4.5" rx=".9" ry="1.5" transform="rotate(41 18.2 4.5)"/><ellipse cx="5.8" cy="4.5" rx=".9" ry="1.5" transform="rotate(-41 5.8 4.5)"/></g>',
    tire: '<circle cx="12" cy="12" r="9" stroke-width="4"/><circle cx="12" cy="12" r="9" stroke="var(--tread-color, var(--sky))" stroke-width="2.8" stroke-dasharray=".65 1.7" stroke-linecap="butt" transform="rotate(-12 12 12)"/><circle cx="12" cy="12" r="6.3" stroke-width=".8"/>',
    drum: '<ellipse cx="12" cy="9" rx="9" ry="3"/><path d="M3 9v9c0 4 18 4 18 0V9M3 18l5-7 4 10 4-10 5 7M6 2l9 5m3-5-5 4"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.music}</svg>`;
}
