/**
 * ============================================================================
 * HANSAI CORP — Interactive Corporate Presence Map (Indonesia & Global Links)
 * ============================================================================
 * Renders a crisp, institutional cartographic SVG depicting:
 *   1. Jakarta — Corporate Headquarters
 *   2. Indonesia — National Business Operations
 *   3. International Markets — Business Partnerships
 * Strictly avoids fabricating branch offices or physical facility markers.
 * ============================================================================
 */

export function initPresenceMap(containerEl, onSelectTier) {
  if (!containerEl) return;

  const svgMarkup = `
    <div class="relative bg-[#041124] border border-white/15 overflow-hidden">
      <!-- Subtle coordinate header bar -->
      <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#071B35]/90 text-xs">
        <div class="flex items-center gap-2.5 text-slate-200 font-medium tracking-wider uppercase">
          <span class="inline-block w-2 h-2 bg-white"></span>
          <span>Strategic Presence &amp; Trade Corridors</span>
        </div>
        <div class="flex items-center gap-4 text-[11px] text-slate-300">
          <span class="inline-flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-white inline-block"></span>
            Jakarta HQ
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-[#6FA3D2] inline-block"></span>
            National Operations
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="w-4 h-[1.5px] border-t border-dashed border-[#93C5FD] inline-block"></span>
            Global Partnerships
          </span>
        </div>
      </div>

      <div class="relative w-full aspect-[16/9] min-h-[300px] select-none">
        <svg viewBox="0 0 1000 540" class="w-full h-full block" role="img" aria-label="Map of Jakarta Headquarters, Indonesian National Operations, and International Market Partnerships">
          <defs>
            <radialGradient id="oceanGlow" cx="46%" cy="62%" r="60%">
              <stop offset="0%" stop-color="#14365D" stop-opacity="0.72"/>
              <stop offset="65%" stop-color="#071B35" stop-opacity="0.92"/>
              <stop offset="100%" stop-color="#041124" stop-opacity="1"/>
            </radialGradient>
            <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="1"/>
            </pattern>
            <linearGradient id="arcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.9"/>
              <stop offset="100%" stop-color="#7EB3E0" stop-opacity="0.35"/>
            </linearGradient>
          </defs>

          <!-- Background & Cartographic Grid -->
          <rect width="1000" height="540" fill="url(#oceanGlow)"/>
          <rect width="1000" height="540" fill="url(#mapGrid)"/>

          <!-- Subtle Equator Line (0° Latitude) -->
          <line x1="0" y1="312" x2="1000" y2="312" stroke="rgba(255,255,255,0.10)" stroke-width="1" stroke-dasharray="3 6"/>
          <text x="18" y="305" fill="rgba(255,255,255,0.35)" font-size="10" font-family="Inter, sans-serif" letter-spacing="1.5">EQUATOR 0°</text>

          <!-- Surrounding Regional Context Silhouettes (Mainland Asia / Australia) -->
          <g fill="#0D2647" stroke="#1E436E" stroke-width="1" opacity="0.65">
            <!-- Malay Peninsula & Indochina simplified -->
            <path d="M180,105 L245,95 L285,135 L270,185 L295,235 L268,255 L238,215 L222,165 L175,145 Z"/>
            <!-- Philippines simplified -->
            <path d="M510,120 L535,115 L548,165 L528,195 L505,170 Z"/>
            <!-- Northern Australia simplified -->
            <path d="M470,540 L520,485 L615,472 L715,480 L795,540 Z"/>
          </g>

          <!-- INDONESIAN ARCHIPELAGO SILHOUETTE (Clean vector representation) -->
          <g id="indonesia-archipelago" class="cursor-pointer transition-opacity duration-300" data-map-tier="indonesia-national">
            <!-- Sumatra -->
            <path d="M148,225 L172,216 L215,260 L256,315 L284,358 L272,374 L235,342 L192,296 L154,252 Z"
                  fill="#1C426E" stroke="#5D8FBE" stroke-width="1.4"/>
            <!-- Java -->
            <path d="M286,386 L342,382 L405,392 L438,402 L432,414 L380,410 L318,404 L282,398 Z"
                  fill="#235082" stroke="#7FB1DE" stroke-width="1.5"/>
            <!-- Bali & Nusa Tenggara -->
            <path d="M446,406 L485,408 L538,412 L582,416 L576,426 L525,422 L475,418 L444,415 Z"
                  fill="#1C426E" stroke="#5D8FBE" stroke-width="1.2"/>
            <!-- Kalimantan -->
            <path d="M360,264 L418,244 L465,256 L478,302 L456,342 L405,348 L368,325 L354,292 Z"
                  fill="#1C426E" stroke="#5D8FBE" stroke-width="1.4"/>
            <!-- Sulawesi -->
            <path d="M510,275 L566,268 L576,282 L548,296 L568,326 L552,354 L530,342 L532,315 L514,344 L498,334 L508,298 Z"
                  fill="#1C426E" stroke="#5D8FBE" stroke-width="1.4"/>
            <!-- Maluku -->
            <path d="M605,286 L628,282 L636,308 L612,318 Z M602,334 L636,332 L642,346 L608,348 Z"
                  fill="#1C426E" stroke="#5D8FBE" stroke-width="1.2"/>
            <!-- Papua -->
            <path d="M668,312 L716,302 L768,326 L825,334 L828,388 L765,382 L712,358 L674,340 Z"
                  fill="#1C426E" stroke="#5D8FBE" stroke-width="1.4"/>
          </g>

          <!-- GLOBAL PARTNERSHIP CORRIDORS (From Jakarta HQ outward) -->
          <g data-map-tier="international-markets" class="cursor-pointer">
            <!-- Corridor: East Asia -->
            <path d="M306,388 Q430,220 578,86" fill="none" stroke="url(#arcGrad)" stroke-width="1.6" class="corridor-arc"/>
            <!-- Corridor: Southeast Asia / Singapore Hub -->
            <path d="M306,388 Q278,312 266,246" fill="none" stroke="url(#arcGrad)" stroke-width="1.5" class="corridor-arc"/>
            <!-- Corridor: Middle East & Europe -->
            <path d="M306,388 Q175,265 62,158" fill="none" stroke="url(#arcGrad)" stroke-width="1.6" class="corridor-arc"/>
            <!-- Corridor: Oceania / Pacific -->
            <path d="M306,388 Q540,425 765,468" fill="none" stroke="url(#arcGrad)" stroke-width="1.4" class="corridor-arc"/>

            <!-- International Market Nodes -->
            <g class="group">
              <circle cx="578" cy="86" r="4.5" fill="#93C5FD"/>
              <rect x="590" y="72" width="128" height="24" rx="1" fill="#071B35" fill-opacity="0.88" stroke="rgba(147,197,253,0.4)"/>
              <text x="599" y="88" fill="#E2E8F0" font-size="10.5" font-weight="600" font-family="Inter, sans-serif">EAST ASIA MARKETS</text>
            </g>

            <g>
              <circle cx="266" cy="246" r="4" fill="#93C5FD"/>
              <rect x="136" y="188" width="136" height="24" rx="1" fill="#071B35" fill-opacity="0.88" stroke="rgba(147,197,253,0.4)"/>
              <text x="145" y="204" fill="#E2E8F0" font-size="10.5" font-weight="600" font-family="Inter, sans-serif">ASEAN TRADE CORRIDOR</text>
            </g>

            <g>
              <circle cx="62" cy="158" r="4.5" fill="#93C5FD"/>
              <rect x="28" y="118" width="154" height="24" rx="1" fill="#071B35" fill-opacity="0.88" stroke="rgba(147,197,253,0.4)"/>
              <text x="37" y="134" fill="#E2E8F0" font-size="10.5" font-weight="600" font-family="Inter, sans-serif">MIDDLE EAST &amp; EUROPE</text>
            </g>

            <g>
              <circle cx="765" cy="468" r="4" fill="#93C5FD"/>
              <rect x="777" y="454" width="142" height="24" rx="1" fill="#071B35" fill-opacity="0.88" stroke="rgba(147,197,253,0.4)"/>
              <text x="786" y="470" fill="#E2E8F0" font-size="10.5" font-weight="600" font-family="Inter, sans-serif">ASIA-PACIFIC PARTNERS</text>
            </g>
          </g>

          <!-- NATIONAL OPERATIONS CONNECTOR LINES -->
          <g stroke="#6FA3D2" stroke-width="1" stroke-opacity="0.55" stroke-dasharray="2 3">
            <line x1="306" y1="388" x2="215" y2="288"/>
            <line x1="306" y1="388" x2="418" y2="296"/>
            <line x1="306" y1="388" x2="536" y2="310"/>
            <line x1="306" y1="388" x2="736" y2="345"/>
          </g>

          <!-- JAKARTA CORPORATE HEADQUARTERS MARKER -->
          <g data-map-tier="jakarta-hq" class="cursor-pointer">
            <circle cx="306" cy="388" r="14" fill="none" stroke="#FFFFFF" stroke-width="1.2" class="hq-pulse"/>
            <circle cx="306" cy="388" r="9" fill="#31577C" fill-opacity="0.6" stroke="#FFFFFF" stroke-width="1.5"/>
            <circle cx="306" cy="388" r="4" fill="#FFFFFF"/>

            <rect x="192" y="416" width="228" height="44" rx="1" fill="#FFFFFF" stroke="#071B35" stroke-width="1"/>
            <text x="206" y="434" fill="#071B35" font-size="11" font-weight="700" font-family="Plus Jakarta Sans, sans-serif" letter-spacing="0.06em">JAKARTA — CORPORATE HQ</text>
            <text x="206" y="449" fill="#31577C" font-size="10" font-weight="500" font-family="Inter, sans-serif">Holding Governance &amp; Group Strategy</text>
          </g>

          <!-- INDONESIA NATIONAL OPERATIONS CALLOUT -->
          <g data-map-tier="indonesia-national" class="cursor-pointer">
            <rect x="598" y="218" width="234" height="42" rx="1" fill="#071B35" fill-opacity="0.92" stroke="#5D8FBE" stroke-width="1"/>
            <text x="612" y="236" fill="#FFFFFF" font-size="10.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif" letter-spacing="0.05em">INDONESIA — NATIONAL OPERATIONS</text>
            <text x="612" y="250" fill="#93C5FD" font-size="9.5" font-family="Inter, sans-serif">Logistics, Energy, Civil &amp; Agro-Industry</text>
          </g>
        </svg>
      </div>
    </div>
  `;

  containerEl.innerHTML = svgMarkup;

  // Interactive tier highlighting on map clicks
  containerEl.querySelectorAll('[data-map-tier]').forEach((node) => {
    node.addEventListener('click', () => {
      const tierId = node.getAttribute('data-map-tier');
      if (typeof onSelectTier === 'function') {
        onSelectTier(tierId);
      }
    });
  });
}
