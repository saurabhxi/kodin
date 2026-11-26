 /*

    ==========================================================
       1. CUSTOM GRAPHIC THUMBNAIL BUILDER (Clean SVG/HTML Art)
    ========================================================== */

    const SEM_THEMES = {
  'Sem 1': { from: '#0284C7', to: '#2563EB', accent: '#38BDF8' },
  'Sem 2': { from: '#0D9488', to: '#059669', accent: '#34D399' },
  'Sem 3': { from: '#4F46E5', to: '#7C3AED', accent: '#A78BFA' },
  'Sem 4': { from: '#2E1065', to: '#9333EA', accent: '#C084FC' },
  'Sem 5': { from: '#E11D48', to: '#F97316', accent: '#FB7185' },
  'Sem 6': { from: '#B45309', to: '#F59E0B', accent: '#FBBF24' },
  'Sem 7': { from: '#0F172A', to: '#0891B2', accent: '#22D3EE' },
  'Sem 8': { from: '#064E3B', to: '#10B981', accent: '#34D399' }
};

function buildSmartThumbnail(item) {
  // Keep original graphics for Tools (Attendance, SGPA, etc.)
  if (!item || item.isTool) {
    return buildThumbnail(item ? item.thumb : 'general');
  }

  // Use the active Sem pill if clicked, otherwise use the card's own semester
  const activeSem = (typeof state !== 'undefined')
    ? (state.semester || state.sem || (state.filters && (state.filters.semester || state.filters.sem)) || 'All')
    : 'All';
  const semKey = (activeSem && activeSem !== 'All') ? activeSem : (item.semester || 'Sem 3');
  const theme = SEM_THEMES[semKey] || SEM_THEMES['Sem 3'];
  const grad = `linear-gradient(135deg, ${theme.from}, ${theme.to})`;

  const branch = item.branch || 'ALL';
  const code = item.code || '';
  const type = item.type || 'Notes';

  // 1. PYQs — Dark card with semester color bar on top
  if (type === 'PYQs') {
    return `
      <div class="w-full h-full bg-[#0F172A] p-4 flex flex-col justify-between text-white relative overflow-hidden">
        <div class="absolute top-0 left-0 right-0 h-1.5" style="background:${grad};"></div>
        <div class="flex justify-between items-center pt-0.5">
          <span class="font-mono text-[10px] px-2 py-0.5 rounded font-semibold"
                style="background:${theme.accent}25; color:${theme.accent};">
            ${semKey} · PYQ
          </span>
          <span class="font-mono text-[10px] text-slate-300">${branch}</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-base leading-tight line-clamp-1">${item.title}</div>
          <div class="flex gap-1.5 mt-2">
            <span class="text-[10px] font-mono bg-white/10 px-2 py-0.5 rounded">2025</span>
            <span class="text-[10px] font-mono bg-white/10 px-2 py-0.5 rounded">2024</span>
            <span class="text-[10px] font-mono bg-white/10 px-2 py-0.5 rounded">2023</span>
          </div>
        </div>
        <div class="text-[10px] font-mono text-slate-400">${code || 'MID-TERM + END-SEM'}</div>
      </div>`;
  }

  // 2. Lab Manuals — Terminal dots + semester gradient
  if (type === 'Lab Manuals') {
    return `
      <div class="w-full h-full p-4 flex flex-col justify-between text-white relative overflow-hidden" style="background:${grad};">
        <div class="flex justify-between items-center">
          <div class="flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-rose-300"></span>
            <span class="w-2 h-2 rounded-full bg-amber-300"></span>
            <span class="w-2 h-2 rounded-full bg-emerald-300"></span>
          </div>
          <span class="font-mono text-[10px] bg-black/25 px-2 py-0.5 rounded">${semKey} · ${branch}</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-base leading-tight line-clamp-2">${item.title}</div>
          <div class="text-[11px] text-white/80 font-mono mt-1">&gt;_ ${code || 'PRACTICAL FILE'}</div>
        </div>
        <div class="text-[10px] font-mono text-white/80">LAB MANUAL &amp; VIVA</div>
      </div>`;
  }

  // 3. Notes — Dark card with semester color bar on the left
  if (type === 'Notes') {
    return `
      <div class="w-full h-full bg-[#111827] p-4 pl-5 flex flex-col justify-between text-white relative overflow-hidden">
        <div class="absolute top-0 bottom-0 left-0 w-1.5" style="background:${grad};"></div>
        <div class="flex justify-between items-center">
          <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/90">${semKey} · NOTES</span>
          <span class="font-mono text-[10px] font-semibold" style="color:${theme.accent};">${branch}</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-base leading-tight line-clamp-2">${item.title}</div>
          <div class="text-[11px] text-slate-300 mt-1 line-clamp-1">${code || 'Unit-wise Study Material'}</div>
        </div>
        <div class="text-[10px] font-mono text-slate-400">VERIFIED TOPPER NOTES</div>
      </div>`;
  }

  // 4. Syllabus — Full semester gradient
  return `
    <div class="w-full h-full p-4 flex flex-col justify-between text-white relative overflow-hidden" style="background:${grad};">
      <div class="flex justify-between items-center">
        <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">${semKey} · SYLLABUS</span>
        <span class="font-mono text-[10px] text-white/90 font-semibold">${branch}</span>
      </div>
      <div class="my-auto">
        <div class="font-display font-extrabold text-lg leading-tight line-clamp-1">${item.title}</div>
        <div class="text-[11px] text-white/85 mt-0.5 line-clamp-1">${code || 'Credits & Unit Split'}</div>
      </div>
      <div class="text-[10px] font-mono text-white/80">CLEAN MOBILE PDF</div>
    </div>`;
}



    function buildThumbnail(variant) {
      const templates = {

                // General / Default KODIN Card
        general: `
          <div class="w-full h-full bg-[#0F172A] p-4 flex flex-col justify-between text-white relative overflow-hidden">
            <div class="absolute top-0 left-0 right-0 h-1.5" style="background: linear-gradient(135deg, #3B82F6, #8B5CF6);"></div>
            <div class="flex justify-between items-center pt-0.5">
              <span class="font-mono text-[10px] px-2 py-0.5 rounded font-semibold bg-white/10 text-blue-300">
                KODIN • RESOURCE
              </span>
              <span class="font-mono text-[10px] text-slate-400">B.TECH</span>
            </div>
            <div class="my-auto">
              <div class="font-display font-extrabold text-base leading-tight">Study Material</div>
              <div class="text-xs text-slate-400 mt-1">Notes, PYQs & Guides</div>
            </div>
          </div>
        `,

        pyqPaperStyle3: `
      <div class="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#334155] p-4 flex flex-col justify-between text-white relative overflow-hidden">
        <div class="flex justify-between items-center">
          <span class="font-mono text-[10px] bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-full">PYQ ARCHIVE</span>
          <span class="font-mono text-[10px] text-slate-300">NCS-302</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-lg leading-tight">3rd Semester PYQS</div>
          <div class="flex gap-1.5 mt-2">
            <span class="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded">2025</span>
            <span class="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded">2024</span>
            <span class="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded">2023</span>
          </div>
        </div>
        <div class="text-[10px] font-mono text-emerald-300">MID-TERM + END-SEM</div>
      </div>`,
      
        attendance: `
          <div class="w-full h-full bg-gradient-to-br from-[#0F2942] via-[#15436B] to-[#1A73E8] p-4 flex flex-col justify-between text-white relative overflow-hidden">
            <div class="flex items-center justify-between z-10">
              <span class="px-2 py-0.5 rounded-md bg-white/15 text-[10px] font-mono font-semibold tracking-wide">75% RULE</span>
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            </div>
            <div class="flex items-center gap-3 z-10 my-auto">
              <div class="w-14 h-14 rounded-full border-4 border-emerald-400/90 flex items-center justify-center bg-black/20 shrink-0">
                <span class="font-mono font-bold text-sm">82%</span>
              </div>
              <div>
                <div class="font-display font-bold text-sm leading-tight">Safe to Bunk</div>
                <div class="text-[11px] text-sky-200 mt-0.5">3 lectures buffer</div>
              </div>
            </div>
            <div class="h-1.5 rounded-full bg-white/20 overflow-hidden z-10"><div class="h-full w-4/5 bg-emerald-400 rounded-full"></div></div>
          </div>`,

          cseSyllabus: `
      <div class="w-full h-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] p-4 flex flex-col justify-between text-white relative overflow-hidden">
        <div class="flex justify-between items-center">
          <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">2026 SYLLABUS</span>
          <span class="font-mono text-[10px] text-cyan-100">CSE</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-lg leading-tight">Computer Science</div>
          <div class="text-[11px] text-blue-100 mt-0.5">DSA · OS · DBMS · Core Credits</div>
        </div>
        <div class="text-[10px] font-mono text-cyan-100">CLEAN MOBILE PDF</div>
      </div>`,

    cseAiSyllabus: `
      <div class="w-full h-full bg-gradient-to-br from-[#6D28D9] to-[#EC4899] p-4 flex flex-col justify-between text-white relative overflow-hidden">
        <div class="flex justify-between items-center">
          <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">2026 SYLLABUS</span>
          <span class="font-mono text-[10px] text-pink-100">CSE-AI</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-lg leading-tight">AI & Machine Learning</div>
          <div class="text-[11px] text-purple-100 mt-0.5">Python · Neural Nets · AI Labs</div>
        </div>
        <div class="text-[10px] font-mono text-pink-100">CLEAN MOBILE PDF</div>
      </div>`,

    eceSyllabus: `
      <div class="w-full h-full bg-gradient-to-br from-[#047857] to-[#14B8A6] p-4 flex flex-col justify-between text-white relative overflow-hidden">
        <div class="flex justify-between items-center">
          <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">2026 SYLLABUS</span>
          <span class="font-mono text-[10px] text-teal-100">ECE</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-lg leading-tight">Electronics Engg.</div>
          <div class="text-[11px] text-emerald-100 mt-0.5">Signals · VLSI · Embedded</div>
        </div>
        <div class="text-[10px] font-mono text-teal-100">CLEAN MOBILE PDF</div>
      </div>`,

    eeSyllabus: `
      <div class="w-full h-full bg-gradient-to-br from-[#C2410C] to-[#F59E0B] p-4 flex flex-col justify-between text-white relative overflow-hidden">
        <div class="flex justify-between items-center">
          <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">2026 SYLLABUS</span>
          <span class="font-mono text-[10px] text-amber-100">EE</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-lg leading-tight">Electrical Engg.</div>
          <div class="text-[11px] text-orange-100 mt-0.5">Circuits · Machines · Power</div>
        </div>
        <div class="text-[10px] font-mono text-amber-100">CLEAN MOBILE PDF</div>
      </div>`,

    meSyllabus: `
      <div class="w-full h-full bg-gradient-to-br from-[#BE123C] to-[#FB7185] p-4 flex flex-col justify-between text-white relative overflow-hidden">
        <div class="flex justify-between items-center">
          <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">2026 SYLLABUS</span>
          <span class="font-mono text-[10px] text-rose-100">ME</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-lg leading-tight">Mechanical Engg.</div>
          <div class="text-[11px] text-rose-100 mt-0.5">Thermo · CAD · Manufacturing</div>
        </div>
        <div class="text-[10px] font-mono text-rose-100">CLEAN MOBILE PDF</div>
      </div>`,

      ceSyllabus: `
      <div class="w-full h-full bg-gradient-to-br from-[#0F766E] to-[#38BDF8] p-4 flex flex-col justify-between text-white relative overflow-hidden">
        <div class="flex justify-between items-center">
          <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">2026 SYLLABUS</span>
          <span class="font-mono text-[10px] text-sky-100">CE</span>
        </div>
        <div class="my-auto">
          <div class="font-display font-extrabold text-lg leading-tight">Civil Engg.</div>
          <div class="text-[11px] text-teal-100 mt-0.5">Structures · Surveying · Geotech</div>
        </div>
        <div class="text-[10px] font-mono text-sky-100">CLEAN MOBILE PDF</div>
      </div>`,

        dsaPyq: `
          <div class="w-full h-full bg-gradient-to-br from-[#1A73E8] to-[#0D47A1] p-4 flex flex-col justify-between text-white relative overflow-hidden">
            <div class="flex justify-between items-center">
              <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">CS-301 · PYQ</span>
              <span class="font-mono text-[10px] text-blue-200">2021–25</span>
            </div>
            <div class="my-auto flex items-center justify-between gap-2">
              <div>
                <div class="font-display font-extrabold text-lg leading-tight">DSA Vault</div>
                <div class="text-[11px] text-blue-100 mt-0.5">Trees · Graphs · DP</div>
              </div>
              <svg class="w-12 h-12 text-white/90 shrink-0" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="14" r="6" fill="currentColor"/>
                <circle cx="16" cy="42" r="6" fill="#93C5FD"/>
                <circle cx="48" cy="42" r="6" fill="#93C5FD"/>
                <path d="M29 19L19 37M35 19L45 37" stroke="currentColor" stroke-width="2.5"/>
              </svg>
            </div>
            <div class="text-[10px] font-mono text-blue-200">SOLVED + COMPLEXITY</div>
          </div>`,
        javaOop: `
          <div class="w-full h-full bg-gradient-to-br from-[#1E1E2E] to-[#312E81] p-4 flex flex-col justify-between text-white relative overflow-hidden">
            <div class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-rose-400"></span>
              <span class="w-2 h-2 rounded-full bg-amber-400"></span>
              <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span class="ml-auto font-mono text-[10px] text-indigo-300">Main.java</span>
            </div>
            <div class="font-mono text-[10px] leading-relaxed bg-black/30 rounded-lg p-2 my-1">
              <div><span class="text-pink-400">class</span> <span class="text-sky-300">Child</span> <span class="text-pink-400">extends</span> Base {</div>
              <div class="pl-2 text-emerald-300">super.init();</div>
              <div>}</div>
            </div>
            <div class="font-display font-bold text-xs text-indigo-100">Java OOP Blueprints</div>
          </div>`,
        cPointers: `
          <div class="w-full h-full bg-gradient-to-br from-[#0F766E] to-[#115E59] p-4 flex flex-col justify-between text-white">
            <div class="flex justify-between">
              <span class="font-mono text-[10px] bg-white/15 px-2 py-0.5 rounded">CS-204</span>
              <span class="font-mono text-[10px] text-teal-200">*ptr -> next</span>
            </div>
            <div class="flex items-center justify-center gap-1.5 my-auto">
              <div class="px-2 py-1.5 rounded bg-white/20 font-mono text-[11px] font-bold">12 | •</div>
              <span class="text-teal-200 font-bold">→</span>
              <div class="px-2 py-1.5 rounded bg-white/20 font-mono text-[11px] font-bold">45 | •</div>
              <span class="text-teal-200 font-bold">→</span>
              <div class="px-1.5 py-1.5 rounded bg-black/30 font-mono text-[10px]">NULL</div>
            </div>
            <div class="font-display font-bold text-xs">Linked Lists &amp; Pointers</div>
          </div>`,
        sgpaCalc: `
          <div class="w-full h-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] p-4 flex flex-col justify-between text-white">
            <div class="flex justify-between items-center">
              <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded">GPA ENGINE</span>
              <span class="text-xs font-bold text-amber-300">A+ / O</span>
            </div>
            <div class="my-auto">
              <div class="font-display font-extrabold text-3xl leading-none">9.14</div>
              <div class="text-[11px] text-indigo-100 mt-1">Projected Semester SGPA</div>
            </div>
            <div class="flex gap-1">
              <div class="h-1.5 flex-1 rounded bg-white/90"></div>
              <div class="h-1.5 flex-1 rounded bg-white/90"></div>
              <div class="h-1.5 flex-1 rounded bg-white/90"></div>
              <div class="h-1.5 flex-1 rounded bg-white/30"></div>
            </div>
          </div>`,
        osNotes: `
          <div class="w-full h-full bg-gradient-to-br from-[#065F46] to-[#059669] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-white/15 px-2 py-0.5 rounded w-fit">CS-401 · OS</span>
            <div class="my-auto">
              <div class="font-display font-bold text-base leading-tight">CPU Scheduling</div>
              <div class="flex gap-1 mt-2">
                <span class="px-1.5 py-0.5 rounded bg-white/25 font-mono text-[9px]">P1</span>
                <span class="px-2 py-0.5 rounded bg-amber-300 text-gray-900 font-mono text-[9px] font-bold">P2</span>
                <span class="px-1.5 py-0.5 rounded bg-white/25 font-mono text-[9px]">P3</span>
              </div>
            </div>
            <div class="text-[10px] text-emerald-100">Banker's Algo &amp; Paging</div>
          </div>`,
        dbmsSql: `
          <div class="w-full h-full bg-gradient-to-br from-[#B45309] to-[#EA580C] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded w-fit">CS-402 · DBMS</span>
            <div class="my-auto font-mono text-[10px] bg-black/25 p-2 rounded-lg">
              SELECT * FROM topper<br/>WHERE bcnf = TRUE;
            </div>
            <div class="font-display font-bold text-xs">SQL &amp; Normalization</div>
          </div>`,
        countdown: `
          <div class="w-full h-full bg-gradient-to-br from-[#BE123C] to-[#E11D48] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded w-fit">LIVE TIMER</span>
            <div class="flex items-center justify-center gap-2 my-auto font-mono">
              <div class="bg-black/25 px-2 py-1.5 rounded-lg text-center"><div class="text-sm font-bold">12</div><div class="text-[8px]">DAYS</div></div>
              <div class="bg-black/25 px-2 py-1.5 rounded-lg text-center"><div class="text-sm font-bold">08</div><div class="text-[8px]">HRS</div></div>
              <div class="bg-black/25 px-2 py-1.5 rounded-lg text-center"><div class="text-sm font-bold">45</div><div class="text-[8px]">MIN</div></div>
            </div>
            <div class="font-display font-bold text-xs">Midterm Countdown</div>
          </div>`,
        digitalLab: `
          <div class="w-full h-full bg-gradient-to-br from-[#334155] to-[#0F172A] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-sky-500/30 text-sky-200 px-2 py-0.5 rounded w-fit">EC-302 · LAB</span>
            <div class="my-auto flex items-center justify-between">
              <div>
                <div class="font-display font-bold text-sm">Logic Gates</div>
                <div class="text-[10px] text-slate-300">K-Maps &amp; Flip-Flops</div>
              </div>
              <div class="font-mono text-xs bg-emerald-400/20 text-emerald-300 px-2 py-1 rounded">0101</div>
            </div>
            <div class="text-[10px] text-slate-400">25 Viva Questions</div>
          </div>`,
        discreteMath: `
          <div class="w-full h-full bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-white/15 px-2 py-0.5 rounded w-fit">MA-301</span>
            <div class="my-auto font-mono text-base font-bold text-center tracking-wide text-purple-100">
              ∀x (P(x) → Q(x))
            </div>
            <div class="font-display font-bold text-xs">Discrete Math Formulas</div>
          </div>`,
        cnNotes: `
          <div class="w-full h-full bg-gradient-to-br from-[#0284C7] to-[#0369A1] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded w-fit">CS-501 · CN</span>
            <div class="my-auto">
              <div class="font-display font-bold text-base">TCP/IP &amp; OSI</div>
              <div class="text-[10px] text-sky-100 mt-0.5">Subnetting Cheatsheet</div>
            </div>
            <div class="font-mono text-[10px] text-sky-200">192.168.1.0/24</div>
          </div>`,
        thermo: `
          <div class="w-full h-full bg-gradient-to-br from-[#C2410C] to-[#9A3412] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded w-fit">ME-301</span>
            <div class="my-auto">
              <div class="font-display font-bold text-base">Thermodynamics</div>
              <div class="font-mono text-xs text-orange-200 mt-1">ΔU = Q − W</div>
            </div>
            <div class="text-[10px] text-orange-100">Rankine &amp; Carnot PYQs</div>
          </div>`,
        syllabus: `
          <div class="w-full h-full bg-gradient-to-br from-[#374151] to-[#1F2937] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-blue-500/30 text-blue-200 px-2 py-0.5 rounded w-fit">2026 SYLLABUS</span>
            <div class="my-auto">
              <div class="font-display font-bold text-base">B.Tech Curriculum</div>
              <div class="text-[10px] text-gray-300 mt-0.5">All Credits &amp; Unit Split</div>
            </div>
            <div class="text-[10px] font-mono text-gray-400">CLEAN MOBILE PDF</div>
          </div>`,
        webDev: `
          <div class="w-full h-full bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded w-fit">IT-404 · LAB</span>
            <div class="my-auto font-mono text-sm font-bold">&lt;HTML / CSS / JS&gt;</div>
            <div class="font-display font-bold text-xs">Web Tech Lab Manual</div>
          </div>`,
        mlNotes: `
          <div class="w-full h-full bg-gradient-to-br from-[#7E22CE] to-[#BE185D] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded w-fit">CS-602 · AI/ML</span>
            <div class="my-auto">
              <div class="font-display font-bold text-base">Machine Learning</div>
              <div class="text-[10px] text-pink-100 mt-0.5">Regression, SVM &amp; Neural Nets</div>
            </div>
            <div class="text-[10px] font-mono text-pink-200">TOPPER NOTES</div>
          </div>`,
        engMath: `
          <div class="w-full h-full bg-gradient-to-br from-[#0D9488] to-[#047857] p-4 flex flex-col justify-between text-white">
            <span class="font-mono text-[10px] bg-white/20 px-2 py-0.5 rounded w-fit">MA-101 · SEM 1</span>
            <div class="my-auto font-mono text-lg font-bold text-center">∫ eˣ dx = eˣ + C</div>
            <div class="font-display font-bold text-xs">Engg. Maths I PYQs</div>
          </div>`
      };
      return templates[variant] || templates.dsaPyq;
  }

    /* ==========================================================
       2. PORTAL DATASET (Resources, Hero Slides, Charts, Campus)
    ========================================================== */


    const HERO_SLIDES = [
      {
        id: 'tool-attendance-card',
        badge: 'Most Used Utility',
        title: '75% Attendance Tracker',
        subtitle: 'Check your exact attendance buffer and find out how many lectures you can safely bunk.',
        rating: '4.9',
        users: '1.4K',
        cta: 'Open tool',
        bgLight: '#D3EEFA',
        bgDark: '#172A3A',
        thumb: 'attendance',
        action: () => openToolSection('attendance')
      },
      {
        id: 'dsa-midterm-pyq',
        badge: 'Exam Week Essential',
        title: 'DSA Midterm PYQ Vault',
        subtitle: 'Solved 2021–2025 papers with dry-run diagrams and Big-O complexity breakdowns.',
        rating: '4.9',
        users: '2.1K',
        cta: 'See details',
        bgLight: '#D2F4DD',
        bgDark: '#162F22',
        thumb: 'dsaPyq',
        action: () => openDetailModal('dsa-pyq')
      },
      {
        id: 'tool-sgpa-card',
        badge: 'Semester Planner',
        title: 'SGPA & CGPA Predictor',
        subtitle: 'Add your semester subjects and credits to simulate expected grades in real time.',
        rating: '4.9',
        users: '1.8K',
        cta: 'Open tool',
        bgLight: '#DCE5FA',
        bgDark: '#1C253D',
        thumb: 'sgpaCalc',
        action: () => openToolSection('sgpa')
      },
      {
        id: 'java-oop-notes',
        badge: 'Topper Verified',
        title: 'Java OOP & C Complete Notes',
        subtitle: 'Clean, exam-ready blueprints for Inheritance, Polymorphism, Pointers & Linked Lists.',
        rating: '4.8',
        users: '1.6K',
        cta: 'See details',
        bgLight: '#FCE8D5',
        bgDark: '#332319',
        thumb: 'javaOop',
        action: () => openDetailModal('java-oop-notes')
      }
    ];

    const TOP_CHARTS = [
      {
        heading: 'Trending',
        items: ['dsa-midterm-pyq', 'tool-attendance-card', 'eng-math-1-pyq']
      },
      {
        heading: 'Popular',
        items: ['btech-cse-syllabus-2026', 'tool-sgpa-card', 'java-oop-notes']
      },
      {
        heading: 'New and notable',
        items: ['dbms-sql-pyq', 'os-deadlocks-notes', 'ml-notes-sem6']
      }
    ];

    const RECOMMENDED_IDS = [
      'dsa-midterm-pyq',
      'tool-attendance-card',
      'java-oop-notes',
      'c-pointers-notes',
      'tool-sgpa-card'
    ];

    const MIDTERM_IDS = [
      'os-deadlocks-notes',
      'dbms-sql-pyq',
      'tool-countdown-card',
      'digital-logic-lab',
      'discrete-math-notes'
    ];

    const MESS_MENU = {
      Mon: {
        Breakfast: { time: '7:30 – 9:30 AM', items: 'Aloo Paratha, Curd, Pickle, Ginger Tea / Milk' },
        Lunch: { time: '12:30 – 2:30 PM', items: 'Rajma Masala, Jeera Rice, Roti, Boondi Raita, Salad' },
        Snacks: { time: '5:00 – 6:15 PM', items: 'Samosa with Tamarind Chutney, Masala Chai' },
        Dinner: { time: '8:00 – 9:45 PM', items: 'Mix Veg, Dal Tadka, Chapati, Rice, Gulab Jamun' }
      },
      Tue: {
        Breakfast: { time: '7:30 – 9:30 AM', items: 'Poha with Sev & Peanuts, Boiled Eggs / Banana, Coffee' },
        Lunch: { time: '12:30 – 2:30 PM', items: 'Kadhi Pakora, Aloo Jeera, Steamed Rice, Roti' },
        Snacks: { time: '5:00 – 6:15 PM', items: 'Veg Chowmein, Tomato Ketchup, Tea' },
        Dinner: { time: '8:00 – 9:45 PM', items: 'Shahi Paneer, Dal Makhani, Tandoori Roti, Kheer' }
      },
      Wed: {
        Breakfast: { time: '7:30 – 9:30 AM', items: 'Idli Sambhar, Coconut Chutney, Bread Butter, Tea' },
        Lunch: { time: '12:30 – 2:30 PM', items: 'Chole Bhature, Jeera Rice, Onion Salad, Chaas' },
        Snacks: { time: '5:00 – 6:15 PM', items: 'Bread Pakora, Mint Chutney, Coffee' },
        Dinner: { time: '8:00 – 9:45 PM', items: 'Egg Curry / Matar Paneer, Dal Fry, Roti, Rice' }
      },
      Thu: {
        Breakfast: { time: '7:30 – 9:30 AM', items: 'Masala Dosa, Sambhar, Chutney, Tea / Milk' },
        Lunch: { time: '12:30 – 2:30 PM', items: 'Dal Palak, Aloo Gobhi, Chapati, Rice, Papad' },
        Snacks: { time: '5:00 – 6:15 PM', items: 'Pav Bhaji, Masala Chai' },
        Dinner: { time: '8:00 – 9:45 PM', items: 'Kadhai Paneer, Yellow Dal, Butter Roti, Ice Cream' }
      },
      Fri: {
        Breakfast: { time: '7:30 – 9:30 AM', items: 'Veg Sandwich, Sprouts Salad, Banana, Tea / Coffee' },
        Lunch: { time: '12:30 – 2:30 PM', items: 'Soya Chaap Curry, Dal Arhar, Rice, Roti, Curd' },
        Snacks: { time: '5:00 – 6:15 PM', items: 'Macaroni Pasta, Ginger Tea' },
        Dinner: { time: '8:00 – 9:45 PM', items: 'Veg Biryani / Pulao, Mirchi Salan, Raita, Sewaiyan' }
      },
      Sat: {
        Breakfast: { time: '8:00 – 10:00 AM', items: 'Puri Sabzi, Sooji Halwa, Pickle, Tea' },
        Lunch: { time: '12:30 – 2:30 PM', items: 'Khichdi, Aloo Chokha, Papad, Curd, Roti' },
        Snacks: { time: '5:00 – 6:15 PM', items: 'Aloo Tikki Chaat, Masala Chai' },
        Dinner: { time: '8:00 – 9:45 PM', items: 'Chana Masala, Bhindi Fry, Chapati, Rice, Custard' }
      },
      Sun: {
        Breakfast: { time: '8:00 – 10:00 AM', items: 'Chole Kulche, Fresh Fruit Bowl, Cold Coffee / Tea' },
        Lunch: { time: '12:30 – 2:30 PM', items: 'Special Thali: Paneer Butter Masala, Pulao, Naan, Raita' },
        Snacks: { time: '5:00 – 6:15 PM', items: 'Veg Cutlet & Biscuits, Tea' },
        Dinner: { time: '8:00 – 9:45 PM', items: 'Malai Kofta, Dal Tadka, Roti, Rice, Rasgulla' }
      }
    };

    const BUS_SCHEDULE = [
      { route: 'Route 01 · Gomti Nagar Express', busNo: 'UP32-KN-104', stops: 'Patrakarpuram → Polytechnic → Munshi Pulia → Campus', morning: '7:35 AM', evening: '4:45 PM' },
      { route: 'Route 02 · Hazratganj Central', busNo: 'UP32-KN-208', stops: 'Charbagh → Hazratganj → IT Chauraha → Campus', morning: '7:20 AM', evening: '4:45 PM' },
      { route: 'Route 03 · Aliganj & Jankipuram', busNo: 'UP32-KN-312', stops: 'Kapoorthala → Tedhi Pulia → Engineering Chauraha → Campus', morning: '7:45 AM', evening: '4:50 PM' },
      { route: 'Route 04 · Alambagh Direct', busNo: 'UP32-KN-415', stops: 'Phoenix Mall → Alambagh Bus Stand → Awadh → Campus', morning: '7:15 AM', evening: '4:45 PM' }
    ];

    const CAMPUS_NOTICES = [
      { tag: 'Exam Cell', color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300', date: 'Nov 20', title: 'Mid-Semester Exam Seating Plan Released', body: 'Check room allocations for Sem 1, 3, 5 & 7 on the Academic Block notice board. Carry your physical ID card.' },
      { tag: 'Academic', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300', date: 'Nov 18', title: '75% Attendance Cutoff Verification', body: 'Students with attendance between 65%–74% due to medical leave must submit verified slips to HOD office by Friday.' },
      { tag: 'Lab Update', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300', date: 'Nov 16', title: 'DSA & Java OOP Internal Practical Dates', body: 'CSE & IT internal lab viva and practical file submission scheduled for next Monday–Wednesday in Lab 302.' },
      { tag: 'Club Event', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300', date: 'Nov 14', title: 'KODIN Winter Hackathon Registrations Open', body: '24-hour campus coding sprint! Teams of 2–4 across all branches welcome. Exciting swags & certificates.' }
    ];

    /* ==========================================================
       3. APPLICATION STATE & PERSISTENCE
    ========================================================== */
    const state = {
      activeTab: 'discover',
      searchQuery: '',
      heroIndex: 0,
      heroPlaying: true,
      heroTimer: null,
      modalItemId: null,
      filters: {
        branch: 'All',
        semester: 'All',
        type: 'All',
        bookmarkedOnly: false
      },
      bookmarks: new Set(JSON.parse(localStorage.getItem('kodin_bookmarks') || '["dsa-midterm-pyq","java-oop-notes"]')),
      completedUnits: JSON.parse(localStorage.getItem('kodin_units') || '{}'),
      selectedMessDay: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()] || 'Mon',
      sgpaRows: [
        { name: 'Data Structures & Algo', credits: 4, grade: 9 },
        { name: 'Java OOP Programming', credits: 4, grade: 10 },
        { name: 'Discrete Mathematics', credits: 3, grade: 8 },
        { name: 'Digital Logic Design', credits: 3, grade: 9 },
        { name: 'DSA & Java Lab', credits: 2, grade: 10 }
      ]
    };

    /* ==========================================================
       4. THEME (LIGHT / DARK MODE)
    ========================================================== */
    function initTheme() {
      const saved = localStorage.getItem('kodin_theme');
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
      }
      updateThemeUI();
    }

    function toggleDarkMode() {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('kodin_theme', isDark ? 'dark' : 'light');
      updateThemeUI();
      renderHero(); // Update hero slide dark/light pastel surface
      showToast(isDark ? 'Dark mode enabled for late-night study' : 'Switched back to crisp Light mode');
    }

    function updateThemeUI() {
      const isDark = document.documentElement.classList.contains('dark');
      const label = document.getElementById('popover-theme-label');
      if (label) label.textContent = isDark ? 'Dark' : 'Light';
      const promoBtn = document.getElementById('promo-dark-btn');
      if (promoBtn) {
        promoBtn.innerHTML = isDark
          ? '<span>Switch to Light Mode</span>'
          : '<span>Toggle Dark Mode</span>';
      }
    }

    /* ==========================================================
       5. TAB NAVIGATION & POPOVERS
    ========================================================== */
function switchTab(tabName, fromBack = false) {
  const prevTab = state.activeTab;
  state.activeTab = tabName;
  closeAllPopovers();

  // Discover se kisi bhi aur tab par jaane par history add karo
  if (!fromBack && tabName !== 'discover' && prevTab === 'discover') {
    history.pushState({ tab: tabName }, '');
  }

      // Show/Hide tab containers
      ['discover', 'notes', 'tools', 'campus'].forEach(t => {
        const el = document.getElementById(`tab-${t}`);
        if (el) el.classList.toggle('hidden', t !== tabName);
      });

      // Update sub-nav active underline & text color
      document.querySelectorAll('.nav-tab').forEach(btn => {
        const isActive = btn.dataset.tab === tabName;
        const indicator = btn.querySelector('.tab-indicator');
        if (isActive) {
          btn.classList.add('text-m3-blue', 'dark:text-blue-400');
          btn.classList.remove('text-m3-muted', 'dark:text-m3-darkMuted', 'hover:text-m3-ink', 'dark:hover:text-white');
          indicator.classList.remove('opacity-0');
        } else {
          btn.classList.remove('text-m3-blue', 'dark:text-blue-400');
          btn.classList.add('text-m3-muted', 'dark:text-m3-darkMuted', 'hover:text-m3-ink', 'dark:hover:text-white');
          indicator.classList.add('opacity-0');
        }
      });

      // Re-evaluate search visibility
      updateSearchDisplay();
      if (tabName === 'notes') renderNotesTab();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function openToolSection(sectionId) {
      switchTab('tools');
      setTimeout(() => scrollToEl(`tool-${sectionId}`), 60);
    }

    function scrollToEl(id) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function openFilteredNotes(overrides) {
      state.filters = {
        branch: overrides.branch || 'All',
        semester: overrides.semester || 'All',
        type: overrides.type || 'All',
        bookmarkedOnly: Boolean(overrides.bookmarkedOnly)
      };
      switchTab('notes');
      renderNotesFilters();
      renderNotesTab();
    }

    function kodinTogglePopover(id) {
      const target = document.getElementById(id);
      const wasHidden = target.classList.contains('hidden');
      closeAllPopovers();
      if (wasHidden) target.classList.remove('hidden');
    }
    window.kodinTogglePopover = kodinTogglePopover;

    function closeAllPopovers() {
      ['quick-apps-popover', 'profile-popover'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#quick-apps-btn') && !e.target.closest('#quick-apps-popover') &&
          !e.target.closest('#profile-btn') && !e.target.closest('#profile-popover')) {
        closeAllPopovers();
      }
    });

    /* ==========================================================
       6. HERO CAROUSEL
    ========================================================== */
    function renderHero() {
      const slide = HERO_SLIDES[state.heroIndex];
      const isDark = document.documentElement.classList.contains('dark');
      const banner = document.getElementById('hero-banner');

      banner.style.backgroundColor = isDark ? slide.bgDark : slide.bgLight;
      document.getElementById('hero-visual').innerHTML = buildSmartThumbnail(slide);
      document.getElementById('hero-badge').textContent = slide.badge;
      document.getElementById('hero-title').textContent = slide.title;
      document.getElementById('hero-subtitle').textContent = slide.subtitle;
      document.getElementById('hero-rating').textContent = slide.rating;
      document.getElementById('hero-users').textContent = slide.users;
      document.getElementById('hero-counter').textContent = `${state.heroIndex + 1} / ${HERO_SLIDES.length}`;

      const ctaBtn = document.getElementById('hero-cta');
      ctaBtn.textContent = slide.cta;
      ctaBtn.onclick = slide.action;
    }

    function nextHeroSlide() {
      state.heroIndex = (state.heroIndex + 1) % HERO_SLIDES.length;
      renderHero();
      if (state.heroPlaying) restartHeroTimer();
    }

    function prevHeroSlide() {
      state.heroIndex = (state.heroIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
      renderHero();
      if (state.heroPlaying) restartHeroTimer();
    }

    function toggleHeroAutoplay() {
      state.heroPlaying = !state.heroPlaying;
      document.getElementById('hero-pause-icon').classList.toggle('hidden', !state.heroPlaying);
      document.getElementById('hero-play-icon').classList.toggle('hidden', state.heroPlaying);
      if (state.heroPlaying) {
        restartHeroTimer();
      } else {
        clearInterval(state.heroTimer);
      }
    }

    function restartHeroTimer() {
      clearInterval(state.heroTimer);
      state.heroTimer = setInterval(() => {
        state.heroIndex = (state.heroIndex + 1) % HERO_SLIDES.length;
        renderHero();
      }, 5500);
    }

    /* ==========================================================
       7. CARD RENDERERS (Chrome Web Store Style)
    ========================================================== */
    function renderStoreCard(item) {
      const isBookmarked = state.bookmarks.has(item.id);
      return `
        <article
          onclick="handleResourceClick('${item.id}')"
          class="group rounded-[16px] bg-m3-surface dark:bg-m3-darkSurface hover:bg-[#E8ECEF] dark:hover:bg-m3-darkSurfaceHover p-3 flex flex-col cursor-pointer transition-all duration-200 hover:shadow-card-hover relative"
        >
          <!-- Top Graphic Thumbnail (16:10) -->
          <div class="w-full aspect-[16/10] rounded-[12px] overflow-hidden mb-3 shadow-xs transition-transform duration-200 group-hover:scale-[1.01]">
            ${buildSmartThumbnail(item)}
          </div>

          <!-- Title -->
          <div class="flex items-start justify-between gap-2">
            <h3 class="font-display font-semibold text-[15px] leading-snug text-m3-ink dark:text-white truncate">${item.title}</h3>
            ${isBookmarked && !item.isTool ? `<span class="text-m3-blue dark:text-blue-400 shrink-0" title="Saved"><svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/></svg></span>` : ''}
          </div>

          <!-- Rating + Verified Checkmark -->
          <div class="flex items-center gap-1.5 mt-1 text-[12.5px] text-m3-muted dark:text-m3-darkMuted">
            <span class="font-medium text-m3-ink dark:text-gray-200">${item.rating}</span>
            <svg class="w-3.5 h-3.5 text-m3-ink dark:text-amber-300 fill-current -mt-0.5" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            <svg class="w-3.5 h-3.5 text-m3-muted dark:text-m3-darkMuted" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" title="Verified by KODIN">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span class="ml-auto font-mono text-[11px] opacity-80">${item.code}</span>
          </div>

          <!-- 2-Line Description -->
          <p class="mt-2 text-[12.5px] leading-[1.45] text-m3-muted dark:text-m3-darkMuted line-clamp-2">${item.shortDesc}</p>
        </article>
      `;
    }

    function renderDiscoverGrids() {
      const recItems = RECOMMENDED_IDS.map(id => RESOURCES.find(r => r.id === id)).filter(Boolean);
      document.getElementById('recommended-grid').innerHTML = recItems.map(renderStoreCard).join('');

      const midItems = MIDTERM_IDS.map(id => RESOURCES.find(r => r.id === id)).filter(Boolean);
      document.getElementById('midterm-grid').innerHTML = midItems.map(renderStoreCard).join('');

      // Render 3-Column Top Charts Panels
      document.getElementById('top-charts-grid').innerHTML = TOP_CHARTS.map(col => {
        const rowsHtml = col.items.map(id => {
          const item = RESOURCES.find(r => r.id === id);
          if (!item) return '';
          return `
            <button onclick="handleResourceClick('${item.id}')" class="w-full flex items-center gap-3.5 p-2.5 -mx-2.5 rounded-2xl hover:bg-white/80 dark:hover:bg-m3-darkSurfaceHover transition-colors text-left group">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-xs font-display font-bold text-sm transition-transform group-hover:scale-105" style="background-color: ${item.iconBg}; color: ${item.iconColor}">
                ${getChartGlyph(item.type)}
              </div>
              <div class="min-w-0 flex-1">
                <div class="font-medium text-[14.5px] text-m3-ink dark:text-white truncate">${item.title}</div>
                <div class="text-[12.5px] text-m3-muted dark:text-m3-darkMuted truncate">${item.type} · ${item.branch === 'All' ? 'All Branches' : item.branch}</div>
                <div class="flex items-center gap-1 mt-0.5 text-[12px] text-m3-muted dark:text-m3-darkMuted">
                  <span class="font-medium text-m3-ink dark:text-gray-200">${item.rating}</span>
                  <svg class="w-3 h-3 text-m3-ink dark:text-amber-300 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  <span class="ml-1 text-[11px]">· ${item.students}</span>
                </div>
              </div>
            </button>
          `;
        }).join('');

        return `
          <div class="rounded-[20px] bg-m3-surface dark:bg-m3-darkSurface p-5">
            <h3 class="font-display font-semibold text-[18px] mb-3 text-m3-ink dark:text-white">${col.heading}</h3>
            <div class="space-y-1.5">${rowsHtml}</div>
          </div>
        `;
      }).join('');
    }

    function getChartGlyph(type) {
      const icons = {
        PYQs: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`,
        Notes: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
        Tools: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>`,
        Syllabus: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>`,
        'Lab Manuals': `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>`
      };
      return icons[type] || icons.Notes;
    }

    function handleResourceClick(id) {
      const item = RESOURCES.find(r => r.id === id);
      if (!item) return;
      if (item.isTool) {
        openToolSection(item.toolTarget);
      } else {
        openDetailModal(id);
      }
    }

    /* ==========================================================
       8. REAL-TIME GLOBAL SEARCH
    ========================================================== */
    const searchInput = document.getElementById('global-search');
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.trim();
      document.getElementById('clear-search-btn').classList.toggle('hidden', !state.searchQuery);
      updateSearchDisplay();
    });

    function clearSearch() {
      searchInput.value = '';
      state.searchQuery = '';
      document.getElementById('clear-search-btn').classList.add('hidden');
      updateSearchDisplay();
    }

    function updateSearchDisplay() {
      const q = state.searchQuery.toLowerCase();
      const globalPanel = document.getElementById('global-search-results');

      if (state.activeTab === 'notes') {
        globalPanel.classList.add('hidden');
        renderNotesTab();
        return;
      }

      if (!q) {
        globalPanel.classList.add('hidden');
        return;
      }

      const matches = RESOURCES.filter(item =>
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.branch.toLowerCase().includes(q) ||
        item.semester.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q)
      );

      globalPanel.classList.remove('hidden');
      document.getElementById('search-query-label').textContent = state.searchQuery;
      document.getElementById('search-count-label').textContent = `${matches.length} matching resource${matches.length === 1 ? '' : 's'} across KODIN`;

      const grid = document.getElementById('global-search-grid');
      if (matches.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full rounded-2xl bg-m3-surface dark:bg-m3-darkSurface p-8 text-center text-sm text-m3-muted dark:text-m3-darkMuted">
            No notes, PYQs, or tools matched "<strong>${escapeHtml(state.searchQuery)}</strong>". Try searching "DSA", "Java", "Attendance", or "Sem 3".
          </div>`;
      } else {
        grid.innerHTML = matches.map(renderStoreCard).join('');
      }
    }

    function escapeHtml(str) {
      return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    /* ==========================================================
       9. NOTES & PYQs TAB + FILTERS
    ========================================================== */
    const BRANCHES = ['All', 'CSE', 'CSE-AI', 'ECE', 'EE', 'ME', 'CE'];
    const SEMESTERS = ['All', 'Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'];
    const TYPES = ['All', 'PYQs', 'Notes', 'Lab Manuals', 'Syllabus'];

    function renderNotesFilters() {
      const renderPills = (containerId, options, key) => {
        const activeVal = state.filters[key];
        document.getElementById(containerId).innerHTML = options.map(opt => {
          const isSelected = activeVal === opt;
          return `
            <button
              onclick="setFilter('${key}', '${opt}')"
              class="px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                isSelected
                  ? 'bg-m3-blue text-white shadow-xs'
                  : 'bg-white dark:bg-m3-darkBg text-m3-ink dark:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-800 border border-gray-200/80 dark:border-gray-700'
              }"
            >${opt}</button>
          `;
        }).join('');
      };

      renderPills('filter-branch', BRANCHES, 'branch');
      renderPills('filter-semester', SEMESTERS, 'semester');
      renderPills('filter-type', TYPES, 'type');

      const bmBtn = document.getElementById('btn-bookmarked-filter');
      if (state.filters.bookmarkedOnly) {
        bmBtn.classList.add('bg-blue-50', 'dark:bg-blue-900/40', 'border-m3-blue', 'text-m3-blue', 'dark:text-blue-300');
      } else {
        bmBtn.classList.remove('bg-blue-50', 'dark:bg-blue-900/40', 'border-m3-blue', 'text-m3-blue', 'dark:text-blue-300');
      }
    }

    function setFilter(key, value) {
      state.filters[key] = value;
      renderNotesFilters();
      renderNotesTab();
    }

    function toggleBookmarkedFilter() {
      state.filters.bookmarkedOnly = !state.filters.bookmarkedOnly;
      renderNotesFilters();
      renderNotesTab();
    }

    function resetNotesFilters() {
      state.filters = { branch: 'All', semester: 'All', type: 'All', bookmarkedOnly: false };
      clearSearch();
      renderNotesFilters();
      renderNotesTab();
    }

    function renderNotesTab() {
      const q = state.searchQuery.toLowerCase();
      const filtered = RESOURCES.filter(item => {
        if (item.isTool) return false;
        if (state.filters.branch !== 'All' && item.branch !== 'All' && item.branch !== state.filters.branch) return false;
        if (state.filters.semester !== 'All' && item.semester !== state.filters.semester) return false;
        if (state.filters.type !== 'All' && item.type !== state.filters.type) return false;
        if (state.filters.bookmarkedOnly && !state.bookmarks.has(item.id)) return false;
        if (q) {
          const hay = `${item.title} ${item.code} ${item.branch} ${item.semester} ${item.type} ${item.shortDesc}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      document.getElementById('notes-results-count').textContent =
        `Showing ${filtered.length} study resource${filtered.length === 1 ? '' : 's'}`;

      const grid = document.getElementById('notes-grid');
      const empty = document.getElementById('notes-empty-state');

      if (filtered.length === 0) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
      } else {
        empty.classList.add('hidden');
        grid.innerHTML = filtered.map(renderStoreCard).join('');
      }
    }

    /* ==========================================================
       10. DETAIL MODAL, BOOKMARKS & REVISION CHECKLIST
    ========================================================== */
    function openDetailModal(id) {
      const item = RESOURCES.find(r => r.id === id);
      if (!item || item.isTool) return;
      state.modalItemId = id;

      document.getElementById('modal-thumb').innerHTML = buildSmartThumbnail(item);
      document.getElementById('modal-code').textContent = item.code;
      document.getElementById('modal-branch-sem').textContent = `${item.branch} · ${item.semester}`;
      document.getElementById('modal-type').textContent = item.type;
      document.getElementById('modal-title').textContent = item.title;
      document.getElementById('modal-rating').innerHTML = `${item.rating} <svg class="w-4 h-4 text-amber-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>`;
      document.getElementById('modal-students').textContent = `${item.students} students`;
      document.getElementById('modal-desc').textContent = item.fullDesc || item.shortDesc;

      updateModalBookmarkBtn();
      renderModalUnits(item);

      document.getElementById('detail-modal').classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      history.pushState({ modalOpen: true }, '');
    }

    function renderModalUnits(item) {
  const doneSet = new Set(state.completedUnits[item.id] || []);
  const units = item.units || [];
  document.getElementById('modal-progress-pill').textContent = `${doneSet.size} / ${units.length} revised`;

  document.getElementById('modal-units-list').innerHTML = units.map((u, idx) => {

    const checked = doneSet.has(idx);
    const title = typeof u === 'string' ? u : (u.name || 'Untitled Unit');
    const url = (typeof u === 'object' && u.url && u.url.startsWith('http')) ? u.url : '';

    return `
      <div class="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white dark:bg-m3-darkSurface hover:bg-m3-surfaceHover dark:hover:bg-m3-darkSurfaceHover transition-colors">
        <div class="flex items-center gap-3 min-w-0 flex-1">
          <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleUnitDone('${item.id}', ${idx})" class="w-4 h-4 rounded accent-[#1A73E8] cursor-pointer shrink-0" />
          ${url
            ? `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-sm truncate hover:underline ${checked ? 'line-through text-m3-muted dark:text-m3-darkMuted' : 'text-m3-ink dark:text-m3-darkInk font-medium'}">${title}</a>`
            : `<span onclick="toggleUnitDone('${item.id}', ${idx})" class="text-sm truncate cursor-pointer ${checked ? 'line-through text-m3-muted dark:text-m3-darkMuted' : 'text-m3-ink dark:text-m3-darkInk'}">${title}</span>`
          }
        </div>
        ${url
          ? `<a href="${url}" target="_blank" rel="noopener noreferrer" class="shrink-0 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/50 text-m3-blue dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition-colors">Open PDF ↗</a>`
          : (item.type && item.type.toLowerCase().includes('syllabus') ? '' : `<span class="shrink-0 text-xs text-m3-muted dark:text-m3-darkMuted px-2">Soon</span>`)
        }
      </div>
    `;
  }).join('');
}

    function toggleUnitDone(itemId, idx) {
      const set = new Set(state.completedUnits[itemId] || []);
      if (set.has(idx)) set.delete(idx); else set.add(idx);
      state.completedUnits[itemId] = Array.from(set);
      localStorage.setItem('kodin_units', JSON.stringify(state.completedUnits));
      const item = RESOURCES.find(r => r.id === itemId);
      if (item) renderModalUnits(item);
    }

let ignoreNextPopstate = false;
let lastBackPress = 0;

function closeDetailModal(fromBack = false) {
  const modal = document.getElementById('detail-modal');
  if (modal.classList.contains('hidden')) return;

  modal.classList.add('hidden');
  document.body.style.overflow = '';

  if (!fromBack && history.state && history.state.modalOpen) {
    ignoreNextPopstate = true; // popstate ko bata do ki ye manual close hai
    history.back();
  }
}

window.addEventListener('popstate', () => {
  // Agar closeDetailModal ki wajah se trigger hua hai, toh kuch mat karo
  if (ignoreNextPopstate) {
    ignoreNextPopstate = false;
    return;
  }

  // 1. Agar modal khula hai -> sirf modal band karo
  const modal = document.getElementById('detail-modal');
  if (modal && !modal.classList.contains('hidden')) {
    closeDetailModal(true);
    return;
  }

  // 2. Agar Notes / Tools / Campus par ho -> seedha Discover (Home) par aao
  if (state.activeTab && state.activeTab !== 'discover') {
    switchTab('discover', true);
    return;
  }

  // 3. Discover par ho aur neeche scroll hai -> upar (top) scroll karo
  if (window.scrollY > 150) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.pushState({ homeGuard: true }, '');
    return;
  }

  // 4. Discover par top mein ho -> "Press back again to exit"
  const now = Date.now();
  if (now - lastBackPress < 2000) {
    history.back();
  } else {
    lastBackPress = now;
    history.pushState({ homeGuard: true }, '');
    if (typeof showToast === 'function') {
      showToast('Press back again to exit');
    }
  }
});

// Page load hote hi home guard set kar do
window.addEventListener('load', () => {
  history.pushState({ homeGuard: true }, '');
});

    // Dismiss modal on backdrop click or Escape key
    document.getElementById('detail-modal').addEventListener('click', (e) => {
      if (e.target.id === 'detail-modal') closeDetailModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDetailModal();
        closeAllPopovers();
      }
    });

    function toggleCurrentBookmark() {
      if (!state.modalItemId) return;
      if (state.bookmarks.has(state.modalItemId)) {
        state.bookmarks.delete(state.modalItemId);
        showToast('Removed from Saved Resources');
      } else {
        state.bookmarks.add(state.modalItemId);
        showToast('Bookmarked! Find it anytime in your profile');
      }
      localStorage.setItem('kodin_bookmarks', JSON.stringify(Array.from(state.bookmarks)));
      updateModalBookmarkBtn();
      updateBookmarkBadges();
      renderDiscoverGrids();
      if (state.activeTab === 'notes') renderNotesTab();
    }

    function updateModalBookmarkBtn() {
      const isSaved = state.bookmarks.has(state.modalItemId);
      const btn = document.getElementById('modal-bookmark-btn');
      document.getElementById('modal-bookmark-text').textContent = isSaved ? 'Bookmarked' : 'Bookmark';
      if (isSaved) {
        btn.classList.add('bg-blue-50', 'dark:bg-blue-900/40', 'border-m3-blue', 'text-m3-blue', 'dark:text-blue-300');
      } else {
        btn.classList.remove('bg-blue-50', 'dark:bg-blue-900/40', 'border-m3-blue', 'text-m3-blue', 'dark:text-blue-300');
      }
    }

    function updateBookmarkBadges() {
      const count = state.bookmarks.size;
      const dot = document.getElementById('bookmark-dot');
      const popCount = document.getElementById('popover-bookmark-count');
      if (popCount) popCount.textContent = count;
      if (dot) {
        dot.textContent = count;
        dot.classList.toggle('hidden', count === 0);
      }
    }

function triggerDemoDownload() {
  const item = RESOURCES.find(r => r.id === state.modalItemId);
  if (!item) return;

  if (item.pdfUrl && item.pdfUrl.startsWith('http')) {
    showToast(`Opening ${item.title}...`);
    window.open(item.pdfUrl, '_blank', 'noopener,noreferrer');
  } else {
    showToast('YouTube Video Coming Soon!');
  }
}
    function copyShareLink() {
      const item = RESOURCES.find(r => r.id === state.modalItemId);
      const shareText = `Check out "${item ? item.title : 'KODIN'}" on KODIN Campus Hub!`;
      try {
        const temp = document.createElement('textarea');
        temp.value = shareText;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast('Share text copied to clipboard!');
      } catch (e) {
        showToast('Ready to share with your classmates!');
      }
    }

    /* ==========================================================
       11. TOOLS: 75% ATTENDANCE CALCULATOR
    ========================================================== */
    function initAttendanceCalculator() {
      ['att-attended', 'att-total', 'att-target'].forEach(id => {
        document.getElementById(id).addEventListener('input', calculateAttendance);
      });
      calculateAttendance();
    }

    function setAttTarget(val) {
      document.getElementById('att-target').value = val;
      calculateAttendance();
    }

    function simulateLecture(attendedIt) {
      const attEl = document.getElementById('att-attended');
      const totEl = document.getElementById('att-total');
      let att = Math.max(0, parseInt(attEl.value, 10) || 0);
      let tot = Math.max(0, parseInt(totEl.value, 10) || 0);
      tot += 1;
      if (attendedIt) att += 1;
      attEl.value = att;
      totEl.value = tot;
      calculateAttendance();
    }

    function calculateAttendance() {
      const att = Math.max(0, parseInt(document.getElementById('att-attended').value, 10) || 0);
      const tot = Math.max(0, parseInt(document.getElementById('att-total').value, 10) || 0);
      const target = Math.min(100, Math.max(1, parseFloat(document.getElementById('att-target').value) || 75));

      const pctDisplay = document.getElementById('att-percent-display');
      const ratioDisplay = document.getElementById('att-ratio-display');
      const targetLabel = document.getElementById('att-target-label');
      const bar = document.getElementById('att-progress-bar');
      const marker = document.getElementById('att-target-marker');
      const markerText = document.getElementById('att-marker-text');
      const badge = document.getElementById('att-status-badge');
      const verdict = document.getElementById('att-verdict-box');

      targetLabel.textContent = `Target: ${target}%`;
      marker.style.left = `${Math.min(100, target)}%`;
      markerText.textContent = `Target ${target}%`;

      if (tot === 0) {
        pctDisplay.textContent = '0.00%';
        ratioDisplay.textContent = '0 / 0 classes';
        bar.style.width = '0%';
        badge.className = 'self-start md:self-auto px-4 py-1.5 rounded-full text-sm font-semibold bg-gray-200 dark:bg-gray-700 text-m3-ink dark:text-gray-200';
        badge.textContent = 'Enter Classes';
        verdict.className = 'mt-5 p-4 rounded-2xl text-[14px] bg-m3-surface dark:bg-m3-darkSurface text-m3-muted';
        verdict.textContent = 'Enter your attended and total classes held to see your attendance standing.';
        return;
      }

      if (att > tot) {
        pctDisplay.textContent = 'Invalid';
        ratioDisplay.textContent = `${att} / ${tot} classes`;
        bar.style.width = '0%';
        badge.className = 'self-start md:self-auto px-4 py-1.5 rounded-full text-sm font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200';
        badge.textContent = 'Check Numbers';
        verdict.className = 'mt-5 p-4 rounded-2xl text-[14px] bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200';
        verdict.textContent = 'Classes attended cannot be greater than total classes held.';
        return;
      }

      const pct = (att / tot) * 100;
      pctDisplay.textContent = `${pct.toFixed(2)}%`;
      ratioDisplay.textContent = `${att} / ${tot} classes`;
      bar.style.width = `${Math.min(100, pct)}%`;

      if (pct >= target) {
        const safeBunks = Math.floor((att * 100) / target - tot);
        bar.className = 'h-full rounded-full transition-all duration-300 bg-emerald-500';
        badge.className = 'self-start md:self-auto px-4 py-1.5 rounded-full text-sm font-semibold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200';
        badge.textContent = safeBunks > 0 ? 'Safe Zone' : 'On Target';
        verdict.className = 'mt-5 p-4 rounded-2xl text-[14px] bg-emerald-50 dark:bg-emerald-900/25 text-emerald-900 dark:text-emerald-100';
        verdict.innerHTML = safeBunks > 0
          ? `You are above ${target}%! You can safely skip the next <strong>${safeBunks} lecture${safeBunks === 1 ? '' : 's'}</strong> and still stay at or above ${target}%.`
          : `You are right on track at ${pct.toFixed(1)}%, with <strong>0 bunks</strong> to spare. Attend the next class to build a buffer.`;
      } else {
        bar.className = 'h-full rounded-full transition-all duration-300 bg-rose-500';
        badge.className = 'self-start md:self-auto px-4 py-1.5 rounded-full text-sm font-semibold bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200';
        badge.textContent = 'Shortage Warning';
        verdict.className = 'mt-5 p-4 rounded-2xl text-[14px] bg-rose-50 dark:bg-rose-900/25 text-rose-900 dark:text-rose-100';
        if (target >= 100) {
          verdict.innerHTML = `Since you have already missed a class, reaching 100% is mathematically impossible. Lower your target to 75% or 80%.`;
        } else {
          const needed = Math.ceil((target * tot - 100 * att) / (100 - target));
          verdict.innerHTML = `You are below ${target}%. Attend the next <strong>${needed} class${needed === 1 ? '' : 'es'} continuously</strong> without missing any to recover to ${target}%.`;
        }
      }
    }

    /* ==========================================================
       12. TOOLS: SGPA / CGPA PREDICTOR
    ========================================================== */
    const GRADE_POINTS = [
      { label: 'O (10)', val: 10 },
      { label: 'A+ (9)', val: 9 },
      { label: 'A (8)', val: 8 },
      { label: 'B+ (7)', val: 7 },
      { label: 'B (6)', val: 6 },
      { label: 'C (5)', val: 5 },
      { label: 'P (4)', val: 4 },
      { label: 'F (0)', val: 0 }
    ];

    function renderSgpaRows() {
      const container = document.getElementById('sgpa-rows');
      container.innerHTML = state.sgpaRows.map((row, idx) => `
        <div class="grid grid-cols-12 gap-2.5 items-center">
          <input
            type="text"
            value="${escapeHtml(row.name)}"
            placeholder="Subject Name"
            oninput="updateSgpaRow(${idx}, 'name', this.value)"
            class="col-span-12 sm:col-span-6 px-3.5 py-2.5 rounded-xl bg-m3-surface dark:bg-m3-darkSurface text-sm focus:outline-none focus:ring-2 focus:ring-m3-blue"
          />
          <input
            type="number"
            min="1"
            max="10"
            value="${row.credits}"
            oninput="updateSgpaRow(${idx}, 'credits', this.value)"
            class="col-span-4 sm:col-span-2 px-3 py-2.5 rounded-xl bg-m3-surface dark:bg-m3-darkSurface font-mono text-sm focus:outline-none focus:ring-2 focus:ring-m3-blue"
            aria-label="Credits"
          />
          <select
            onchange="updateSgpaRow(${idx}, 'grade', this.value)"
            class="col-span-6 sm:col-span-3 px-3 py-2.5 rounded-xl bg-m3-surface dark:bg-m3-darkSurface text-sm font-medium focus:outline-none focus:ring-2 focus:ring-m3-blue"
            aria-label="Grade"
          >
            ${GRADE_POINTS.map(g => `<option value="${g.val}" ${Number(row.grade) === g.val ? 'selected' : ''}>${g.label}</option>`).join('')}
          </select>
          <button
            onclick="removeSgpaRow(${idx})"
            class="col-span-2 sm:col-span-1 p-2 rounded-xl text-m3-muted hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/30 flex items-center justify-center transition-colors"
            title="Remove row"
            aria-label="Remove subject"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      `).join('');
      calculateSgpa();
    }

    function addSgpaRow() {
      state.sgpaRows.push({ name: `Subject ${state.sgpaRows.length + 1}`, credits: 3, grade: 8 });
      renderSgpaRows();
    }

    function removeSgpaRow(idx) {
      if (state.sgpaRows.length <= 1) {
        showToast('Keep at least one subject row');
        return;
      }
      state.sgpaRows.splice(idx, 1);
      renderSgpaRows();
    }

    function updateSgpaRow(idx, field, value) {
      if (field === 'name') state.sgpaRows[idx].name = value;
      else state.sgpaRows[idx][field] = parseFloat(value) || 0;
      calculateSgpa();
    }

    function calculateSgpa() {
      let totalCredits = 0;
      let weightedSum = 0;
      state.sgpaRows.forEach(r => {
        const cr = Math.max(0, Number(r.credits) || 0);
        const gp = Math.max(0, Number(r.grade) || 0);
        totalCredits += cr;
        weightedSum += cr * gp;
      });

      const sgpa = totalCredits > 0 ? weightedSum / totalCredits : 0;
      document.getElementById('sgpa-output').textContent = sgpa.toFixed(2);
      document.getElementById('sgpa-credits-summary').textContent = `Total Semester Credits: ${totalCredits} · Points: ${weightedSum}`;

      const tier = document.getElementById('sgpa-tier-badge');
      if (sgpa >= 8.5) {
        tier.textContent = 'First Class with Distinction';
        tier.className = 'inline-block mt-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200';
      } else if (sgpa >= 7.0) {
        tier.textContent = 'First Class Standing';
        tier.className = 'inline-block mt-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200';
      } else if (sgpa >= 5.5) {
        tier.textContent = 'Good Standing';
        tier.className = 'inline-block mt-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200';
      } else {
        tier.textContent = 'Needs Improvement';
        tier.className = 'inline-block mt-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200';
      }

      // Optional Cumulative CGPA
      const prevCgpa = parseFloat(document.getElementById('prev-cgpa').value);
      const prevCredits = parseFloat(document.getElementById('prev-credits').value);
      const cgpaEl = document.getElementById('cgpa-output');
      if (!isNaN(prevCgpa) && !isNaN(prevCredits) && prevCredits > 0 && totalCredits > 0) {
        const cgpa = ((prevCgpa * prevCredits) + weightedSum) / (prevCredits + totalCredits);
        cgpaEl.textContent = Math.min(10, cgpa).toFixed(2);
      } else {
        cgpaEl.textContent = '—';
      }
    }

    document.getElementById('prev-cgpa').addEventListener('input', calculateSgpa);
    document.getElementById('prev-credits').addEventListener('input', calculateSgpa);

    /* ==========================================================
       13. TOOLS: LIVE EXAM COUNTDOWN
    ========================================================== */
    let examTargetTime = null;

    function initExamCountdown() {
      const savedName = localStorage.getItem('kodin_exam_name') || 'Mid-Semester Examinations';
      const savedIso = localStorage.getItem('kodin_exam_date');
      let targetDate;

      if (savedIso && new Date(savedIso).getTime() > Date.now()) {
        targetDate = new Date(savedIso);
      } else {
        // Default: 12 days from now at 09:30 AM
        targetDate = new Date(Date.now() + 12 * 24 * 60 * 60 * 1000);
        targetDate.setHours(9, 30, 0, 0);
      }

      examTargetTime = targetDate.getTime();
      document.getElementById('countdown-active-name').textContent = savedName;
      document.getElementById('custom-exam-name').value = savedName;

      // Format for datetime-local input
      const localIso = new Date(targetDate.getTime() - targetDate.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      document.getElementById('custom-exam-date').value = localIso;

      tickCountdown();
      setInterval(tickCountdown, 1000);
    }

    function saveCustomExam() {
      const name = document.getElementById('custom-exam-name').value.trim() || 'Upcoming Exam';
      const dateStr = document.getElementById('custom-exam-date').value;
      if (!dateStr) {
        showToast('Please select an exam date and time');
        return;
      }
      const parsed = new Date(dateStr);
      if (isNaN(parsed.getTime())) {
        showToast('Invalid date selected');
        return;
      }
      examTargetTime = parsed.getTime();
      localStorage.setItem('kodin_exam_name', name);
      localStorage.setItem('kodin_exam_date', parsed.toISOString());
      document.getElementById('countdown-active-name').textContent = name;
      tickCountdown();
      showToast(`Countdown updated for "${name}"`);
    }

    function tickCountdown() {
      if (!examTargetTime) return;
      const diff = Math.max(0, examTargetTime - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
      document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
      document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
      document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
    }

    /* ==========================================================
       14. CAMPUS TAB RENDERERS
    ========================================================== */
    function renderCampusTab() {
      renderMessMenu();

      // Render Bus Schedule
      document.getElementById('bus-schedule-list').innerHTML = BUS_SCHEDULE.map(b => `
        <div class="rounded-2xl bg-white dark:bg-m3-darkBg p-4 border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-display font-semibold text-[15px]">${b.route}</span>
              <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-m3-surface dark:bg-m3-darkSurface text-m3-muted dark:text-m3-darkMuted">${b.busNo}</span>
            </div>
            <p class="text-xs text-m3-muted dark:text-m3-darkMuted mt-1">${b.stops}</p>
          </div>
          <div class="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1 shrink-0 font-mono text-xs">
            <span class="text-emerald-700 dark:text-emerald-400 font-semibold">AM: ${b.morning}</span>
            <span class="text-m3-muted dark:text-m3-darkMuted">PM: ${b.evening}</span>
          </div>
        </div>
      `).join('');

      // Render Notices
      document.getElementById('campus-notices-list').innerHTML = CAMPUS_NOTICES.map(n => `
        <div class="rounded-2xl bg-white dark:bg-m3-darkBg p-4 border border-gray-100 dark:border-gray-800">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${n.color}">${n.tag}</span>
            <span class="font-mono text-[11px] text-m3-muted dark:text-m3-darkMuted">${n.date}</span>
          </div>
          <h3 class="font-display font-semibold text-[14.5px]">${n.title}</h3>
          <p class="text-xs text-m3-muted dark:text-m3-darkMuted mt-1 leading-relaxed">${n.body}</p>
        </div>
      `).join('');
    }

    function renderMessMenu() {
      const days = Object.keys(MESS_MENU);
      document.getElementById('mess-day-pills').innerHTML = days.map(d => {
        const active = d === state.selectedMessDay;
        return `
          <button
            onclick="selectMessDay('${d}')"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              active
                ? 'bg-m3-blue text-white shadow-xs'
                : 'bg-white dark:bg-m3-darkBg text-m3-ink dark:text-gray-200 hover:bg-gray-200/70 dark:hover:bg-gray-800'
            }"
          >${d}</button>
        `;
      }).join('');

      const meals = MESS_MENU[state.selectedMessDay];
      const mealStyles = {
        Breakfast: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
        Lunch: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
        Snacks: 'bg-sky-50 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300',
        Dinner: 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
      };

      document.getElementById('mess-meals-grid').innerHTML = Object.entries(meals).map(([mealName, info]) => `
        <div class="rounded-[18px] bg-white dark:bg-m3-darkBg p-4 border border-gray-100 dark:border-gray-800 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-2.5">
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${mealStyles[mealName]}">${mealName}</span>
              <span class="font-mono text-[11px] text-m3-muted dark:text-m3-darkMuted">${info.time}</span>
            </div>
            <p class="text-[14px] leading-relaxed text-m3-ink dark:text-gray-200">${info.items}</p>
          </div>
        </div>
      `).join('');
    }

    function selectMessDay(day) {
      state.selectedMessDay = day;
      renderMessMenu();
    }

    /* ==========================================================
       15. MATERIAL 3 TOAST NOTIFICATION
    ========================================================== */
    let toastTimeout = null;
    function showToast(message) {
      const container = document.getElementById('toast-container');
      container.innerHTML = `
        <div class="toast-enter pointer-events-auto px-5 py-3 rounded-full bg-[#202124] dark:bg-white text-white dark:text-[#202124] text-sm font-medium shadow-xl flex items-center gap-2.5 whitespace-nowrap max-w-[92vw] truncate">
          <span class="w-2 h-2 rounded-full bg-[#34A853] shrink-0"></span>
          <span class="truncate">${escapeHtml(message)}</span>
        </div>
      `;
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        container.innerHTML = '';
      }, 2800);
    }

    /* ==========================================================
       16. INITIALIZE APPLICATION
    ========================================================== */
    window.addEventListener('DOMContentLoaded', () => {
      initTheme();
      renderHero();
      restartHeroTimer();
      renderDiscoverGrids();
      renderNotesFilters();
      renderNotesTab();
      initAttendanceCalculator();
      renderSgpaRows();
      initExamCountdown();
      renderCampusTab();
      updateBookmarkBadges();
      switchTab('discover');
    });

    function kodinOpenMySem() {
  if (typeof openFilteredNotes === 'function') {
    openFilteredNotes({ branch: 'CSE', semester: '3', type: 'All' });
  }
}

function kodinResetFilters() {
  if (typeof openFilteredNotes === 'function') {
    openFilteredNotes({ branch: 'All', semester: 'All', type: 'All', bookmarkedOnly: false });
  }
}

function kodinUpdateSavedBadge() {
  const badge = document.getElementById('kodin-saved-count');
  if (!badge) return;
  try {
    const raw = localStorage.getItem('kodin_bookmarks') || localStorage.getItem('bookmarks');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        badge.textContent = String(parsed.length);
        return;
      }
    }
  } catch (_) {}
  const bookmarkedCards = document.querySelectorAll('[data-bookmarked="true"], .is-bookmarked').length;
  badge.textContent = String(bookmarkedCards);
}

document.addEventListener('DOMContentLoaded', kodinUpdateSavedBadge);

window.addEventListener('popstate', () => {
  const modal = document.getElementById('detail-modal'); // apna exact modal id check kar lena
  if (modal && !modal.classList.contains('hidden')) {
    closeModal(true); // true matlab back button se band ho raha hai
  }
});