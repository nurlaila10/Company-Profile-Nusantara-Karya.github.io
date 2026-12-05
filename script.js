
const CONFIG = {
    nama: "Nusantara Karya",
    whatsapp: "6285893694898",        
    email: "halo@nusantarakarya.co.id",
};

const PROJECTS = [
    {
        judul: "Kantor Pusat Bank Daerah", kategori: "Gedung", klien: "Bank Daerah", tahun: "2025", lokasi: "Surabaya",
        deskripsi: "Pembangunan gedung delapan lantai dengan area layanan nasabah, ruang rapat, dan sistem keamanan terpadu. Selesai dalam 14 bulan."
    },
    {
        judul: "Showroom Otomotif", kategori: "Interior", klien: "Auto Prima", tahun: "2024", lokasi: "Bandung",
        deskripsi: "Desain dan pengerjaan interior showroom dengan pencahayaan terarah dan area display modular."
    },
    {
        judul: "Portal Layanan Publik", kategori: "Digital", klien: "Pemerintah Kota", tahun: "2025", lokasi: "Semarang",
        deskripsi: "Portal pengajuan layanan online yang menggantikan proses kertas dan memangkas waktu antrean warga."
    },
    {
        judul: "Klinik Rawat Jalan", kategori: "Gedung", klien: "Klinik Sehat", tahun: "2023", lokasi: "Jakarta",
        deskripsi: "Renovasi total klinik dengan alur pasien baru, ruang tunggu lapang, dan sirkulasi udara yang lebih baik."
    },
    {
        judul: "Restoran Tepi Danau", kategori: "Interior", klien: "Kota Hijau", tahun: "2024", lokasi: "Bogor",
        deskripsi: "Interior restoran terbuka dengan material kayu lokal dan area makan semi outdoor."
    },
    {
        judul: "Aplikasi Logistik", kategori: "Digital", klien: "Logistik Prima", tahun: "2026", lokasi: "Jakarta",
        deskripsi: "Aplikasi pelacakan pengiriman dan dasbor operasional untuk armada lebih dari 200 kendaraan."
    },
];

const TEAM = [
    { nama: "Mochammad Prasetyo", gender: "male", portrait: "bald-beard", jabatan: "Direktur Utama", bio: "Pengalaman lebih dari 15 tahun memimpin proyek skala besar." },
    { nama: "Rizka Adelia", gender: "female", portrait: "hijab-glasses", jabatan: "Kepala Operasional", bio: "Memastikan setiap proyek berjalan sesuai jadwal dan anggaran." },
    { nama: "Nuriyandi Darmawan", gender: "male", portrait: "glasses-cut", jabatan: "Manajer Proyek", bio: "Mengoordinasikan tim lapangan dan komunikasi dengan klien." },
    { nama: "Nurlaila Ramadhani", gender: "female", portrait: "long-straight", jabatan: "Kepala Desain", bio: "Merancang solusi visual dan teknis yang siap dibangun." },
    { nama: "Karmila Rahmawati", gender: "female", portrait: "curly-woman", jabatan: "Manajer Keuangan", bio: "Mengelola anggaran, penagihan, dan laporan keuangan proyek." },
    { nama: "Miftahul Anam", gender: "male", portrait: "short-hair", jabatan: "Insinyur Lapangan", bio: "Mengawasi pekerjaan di lokasi dan menjaga standar mutu." },
    { nama: "Risti Yolanda", gender: "female", portrait: "long-wave", jabatan: "Kepala Pemasaran", bio: "Membangun hubungan klien dan menyampaikan cerita proyek kami." },
];

const TESTIMONIALS = [
    { teks: "Prosesnya rapi dan transparan. Laporan mingguan membuat kami selalu tahu progres, dan proyek selesai sebelum tenggat.", nama: "Ratna Dewi", jabatan: "Direktur, PT Maju Sentosa" },
    { teks: "Tim yang responsif. Setiap perubahan permintaan ditangani cepat tanpa mengorbankan kualitas.", nama: "Hendra Gunawan", jabatan: "Kepala Umum, Bank Daerah" },
    { teks: "Hasil akhirnya melebihi ekspektasi, dan layanan purnajualnya benar-benar berjalan.", nama: "Dr. Lina Kusuma", jabatan: "Pemilik, Klinik Sehat" },
];

const JOBS = [
    { posisi: "Manajer Proyek", tag: ["Penuh waktu", "Operasional"], lokasi: "Jakarta" },
    { posisi: "Desainer UI/UX", tag: ["Penuh waktu", "Digital"], lokasi: "Remote" },
    { posisi: "Insinyur Sipil", tag: ["Kontrak", "Teknik"], lokasi: "Surabaya" },
    { posisi: "Staf Administrasi", tag: ["Penuh waktu", "Umum"], lokasi: "Jakarta" },
];

/* =========================================================
   UTILITAS
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function svgImage(svg) {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function projectImage(project, index = 0) {
    const themes = {
        Gedung: { sky: "#dceef2", accent: "#147d83", detail: "#b7d9d9" },
        Interior: { sky: "#f3e8d8", accent: "#c27a42", detail: "#e6c6a5" },
        Digital: { sky: "#e4e9fa", accent: "#5668bb", detail: "#c5cef0" },
    };
    const theme = themes[project.kategori] || themes.Gedung;
    const scene = project.kategori === "Digital"
        ? `<rect x="203" y="106" width="394" height="250" rx="22" fill="#243752"/>
           <rect x="220" y="123" width="360" height="215" rx="12" fill="#fff"/>
           <rect x="242" y="146" width="112" height="13" rx="6" fill="${theme.accent}"/>
           <rect x="242" y="174" width="204" height="10" rx="5" fill="#d9e1eb"/>
           <rect x="242" y="197" width="150" height="10" rx="5" fill="#d9e1eb"/>
           <rect x="242" y="230" width="95" height="78" rx="10" fill="${theme.detail}"/>
           <rect x="350" y="230" width="95" height="78" rx="10" fill="#edf1f7"/>
           <rect x="458" y="230" width="96" height="78" rx="10" fill="#edf1f7"/>
           <path d="M170 378h460l-38 30H208z" fill="#243752"/>
           <circle cx="296" cy="268" r="18" fill="${theme.accent}"/>
           <path d="m282 275 14-22 16 22z" fill="#fff"/>`
        : project.kategori === "Interior"
            ? `<path d="M130 350V160l270-86 270 86v190z" fill="#fff"/>
               <path d="M130 350h540v66H130z" fill="${theme.detail}"/>
               <path d="M183 170h190v154H183z" fill="#dbeaf0"/>
               <path d="M200 188h76v118h-76zm92 0h63v118h-63z" fill="#fff"/>
               <path d="M412 180h205v17H412z" fill="${theme.accent}"/>
               <path d="M430 197h168v10H430z" fill="${theme.detail}"/>
               <path d="M438 275h145v70H438z" fill="${theme.accent}"/>
               <path d="M456 248h110v32H456z" fill="#e9b77d"/>
               <path d="M458 345v44m106-44v44" stroke="#714b35" stroke-width="12"/>
               <circle cx="626" cy="132" r="30" fill="#f3c779"/>
               <path d="M130 350h540" stroke="#b48b69" stroke-width="5"/>`
            : `<path d="M170 400V150a22 22 0 0 1 22-22h416a22 22 0 0 1 22 22v250z" fill="#fff"/>
               <path d="M193 152h414v222H193z" fill="#edf4f5"/>
               <path d="M193 152h414v38H193z" fill="${theme.accent}"/>
               <circle cx="216" cy="171" r="6" fill="#fff"/><circle cx="238" cy="171" r="6" fill="#fff"/>
               <rect x="228" y="216" width="127" height="137" rx="4" fill="${theme.detail}"/>
               <rect x="377" y="216" width="195" height="18" rx="8" fill="${theme.accent}"/>
               <rect x="377" y="250" width="170" height="12" rx="6" fill="#d4dfe2"/>
               <rect x="377" y="276" width="145" height="12" rx="6" fill="#d4dfe2"/>
               <rect x="377" y="316" width="91" height="37" rx="8" fill="${theme.accent}"/>
               <path d="M136 400h528l-34 34H170z" fill="#344b64"/>
               <path d="M290 434h220" stroke="#d3dae0" stroke-width="9" stroke-linecap="round"/>`;
    return svgImage(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520">
        <rect width="800" height="520" fill="${theme.sky}"/>
        <circle cx="665" cy="92" r="42" fill="#fff" opacity=".66"/>
        <path d="M0 390c130-46 241-10 358-35 152-33 292-13 442-64v229H0z" fill="#fff" opacity=".48"/>
        ${scene}
        <path d="M80 420h640" stroke="${theme.accent}" stroke-width="5" stroke-linecap="round" opacity=".28"/>
        <circle cx="${115 + (index * 71) % 540}" cy="110" r="7" fill="${theme.accent}" opacity=".7"/>
    </svg>`);
}

function teamImage(person, index) {
    const portraits = {
        "hijab-glasses": { background: "#f1e4ed", shirt: "#814b6c", skin: "#d69a77", hair: "#30252c", face: "oval", hairStyle: "hijab", glasses: true, hijab: "#874f72" },
        "long-wave": { background: "#e4edf5", shirt: "#ba664c", skin: "#c98563", hair: "#422b1f", face: "round", hairStyle: "long-wave" },
        "curly-woman": { background: "#f5ecd9", shirt: "#354052", skin: "#a96548", hair: "#241a17", face: "square", hairStyle: "curly-woman" },
        "long-straight": { background: "#f2e6d9", shirt: "#7d405f", skin: "#d59b79", hair: "#38242a", face: "heart", hairStyle: "long-straight" },
        "glasses-cut": { background: "#e7e4f5", shirt: "#142f55", skin: "#b87855", hair: "#302721", face: "square", hairStyle: "short-cut", glasses: true },
        "bald-beard": { background: "#f1e8d8", shirt: "#18385d", skin: "#d39a70", hair: "#32241e", face: "round", hairStyle: "bald", facialHair: "full-beard" },
        "short-hair": { background: "#e2eff0", shirt: "#267984", skin: "#c58260", hair: "#2d2825", face: "oval", hairStyle: "short-cut", facialHair: "light-stubble" },
    };
    const portrait = portraits[person.portrait] || portraits["short-hair"];
    const { background, shirt, skin, hair, face, hairStyle, hijab } = portrait;
    const isMale = person.gender === "male";
    const faceShapes = {
        round: "M108 153c0-69 36-111 92-111s92 42 92 111v56c0 69-37 111-92 111s-92-42-92-111z",
        oval: "M119 151c0-69 31-105 81-105s81 36 81 105v53c0 74-33 116-81 116s-81-42-81-116z",
        square: "M105 145q0-99 95-99t95 99v64q0 70-27 94-22 20-68 20t-68-20q-27-24-27-94z",
        heart: "M109 146q0-97 91-97t91 97v57q0 73-37 108-23 21-54 21t-54-21q-37-35-37-108z",
    };
    const hairStyles = {
        "side-part": {
            back: "",
            front: `<path d="M105 154q-5-116 92-124 97-7 101 106-30-13-48-51-48 54-145 56z" fill="url(#hair)"/><path d="M106 145q-9 52 4 91l22-21-5-62z" fill="url(#hair)"/>`,
        },
        textured: {
            back: "",
            front: `<path d="M105 145q-2-111 94-117 98-5 99 108-20-19-26-49-14 15-26 20-4-25-18-39-33 48-123 77z" fill="url(#hair)"/><path d="M107 137q-8 55 5 90l20-20-5-57z" fill="url(#hair)"/>`,
        },
        curly: {
            back: "",
            front: `<path d="M105 145q-6-112 90-119 96-7 104 103l-12 18-12-30-15 17-15-29-20 18-18-30-17 20-20-21-18 32-17-13-13 34z" fill="url(#hair)"/><path d="M108 139q-8 55 5 89l20-20-5-58z" fill="url(#hair)"/>`,
        },
        "curly-woman": {
            back: `<path d="M95 210q-27-32-3-58-20-34 7-56-2-42 38-47 21-45 63-24 41-27 68 8 41-3 49 37 40 22 17 61 24 31-4 58 8 48-23 74l-18-65-5-59q-4-67-82-67t-82 67l-5 59z" fill="url(#hair)"/>`,
            front: `<g fill="url(#hair)"><circle cx="117" cy="117" r="30"/><circle cx="145" cy="87" r="31"/><circle cx="183" cy="74" r="30"/><circle cx="220" cy="73" r="31"/><circle cx="255" cy="91" r="31"/><circle cx="282" cy="122" r="28"/></g>`,
        },
        "long-straight": {
            back: `<path d="M105 156q-8-109 94-122 102 11 96 122l-9 147-34-4-1-159H148l-2 159-32 4z" fill="url(#hair)"/>`,
            front: `<path d="M106 145q-4-102 93-112 97 10 95 114-32-8-53-53-42 49-135 51z" fill="url(#hair)"/>`,
        },
        "short-cut": {
            back: "",
            front: `<path d="M108 151q-4-104 91-116 91-9 99 97-26-12-39-45-8 23-25 34-3-28-19-40-33 42-107 70z" fill="url(#hair)"/>`,
        },
        bald: {
            back: "",
            front: `<path d="M126 148q4-29 28-43l-8 31-16 17zm96-43q24 14 28 43l-4 5-16-17z" fill="url(#hair)"/>`,
        },
        hijab: {
            back: `<path d="M94 180q-9-112 106-128 113 11 106 128l-1 178q-31 34-105 34T95 358z" fill="url(#hijab)"/><path d="M105 260q24 75 95 88 71-13 95-88l-14 123H119z" fill="#fff" opacity=".18"/>`,
            front: `<path d="M120 159q0-94 80-103 80 9 80 103-24-36-54-43-13 21-26 22-13-1-26-22-30 7-54 43z" fill="url(#hijab)"/><path d="M127 269q73 76 146 0" fill="none" stroke="#fff" stroke-width="5" opacity=".38"/>`,
        },
        "long-wave": {
            back: `<path d="M107 147q-5-109 91-118 99-8 101 111l-7 139q-2 34-27 48l-8-39 8-83H134l10 80-18 40q-25-18-26-49z" fill="url(#hair)"/>`,
            front: `<path d="M107 147q-5-109 91-118 99-8 101 111-27-7-47-48-45 54-144 55z" fill="url(#hair)"/>`,
        },
        bob: {
            back: `<path d="M106 148q-5-108 92-117 99-8 102 111l-8 105q-3 32-33 49l-12-53 8-82H136l5 82-20 52q-27-17-28-50z" fill="url(#hair)"/>`,
            front: `<path d="M106 148q-5-108 92-117 99-8 102 111-26-10-45-49-42 51-148 55z" fill="url(#hair)"/>`,
        },
        bun: {
            back: `<circle cx="282" cy="72" r="43" fill="url(#hair)"/><path d="M106 149q-4-108 92-118 98-8 101 111l-8 137-26-14 9-92H136l8 95-25 11z" fill="url(#hair)"/>`,
            front: `<path d="M107 148q-5-108 91-117 99-8 101 111-28-10-46-50-47 51-145 56z" fill="url(#hair)"/>`,
        },
        "side-wave": {
            back: `<path d="M107 148q-5-108 92-117 99-8 101 111l-10 130q-4 35-31 50l-9-46 9-82H136l7 82-22 45q-27-20-28-52z" fill="url(#hair)"/>`,
            front: `<path d="M107 148q-5-108 92-117 99-8 101 111-29 4-57-37-39 55-136 43z" fill="url(#hair)"/><path d="M110 132q28 4 55-5-13 20-48 28z" fill="#51404a" opacity=".75"/>`,
        },
    };
    const hairstyle = hairStyles[hairStyle] || hairStyles["short-cut"];
    const eyeY = face === "square" ? 188 : 185;
    const eyeGap = face === "oval" ? 34 : face === "heart" ? 31 : 37;
    const eyeSize = hairStyle === "bun" ? 6 : 7;
    const glasses = portrait.glasses
        ? `<g fill="none" stroke="#303b4e" stroke-width="5"><rect x="${200 - eyeGap - 14}" y="${eyeY - 13}" width="40" height="32" rx="11"/><rect x="${200 + eyeGap - 26}" y="${eyeY - 13}" width="40" height="32" rx="11"/><path d="M190 ${eyeY}h20"/></g>`
        : "";
    const facialHair = portrait.facialHair === "full-beard"
        ? `<path d="M119 213q11 91 81 110 70-19 81-110-4 69-36 106-20 20-45 20t-45-20q-32-37-36-106z" fill="url(#hair)"/><path d="M171 279q29 18 58 0" fill="none" stroke="#704632" stroke-width="5" stroke-linecap="round"/>`
        : portrait.facialHair === "light-stubble"
            ? `<path d="M126 231q15 67 74 80 59-13 74-80-9 73-74 87-65-14-74-87z" fill="url(#hair)" opacity=".34"/>`
            : portrait.facialHair === "stubble"
        ? `<path d="M129 220q15 75 71 87 56-12 71-87-7 76-71 84-64-8-71-84z" fill="url(#hair)" opacity=".34"/>`
        : portrait.facialHair === "goatee"
            ? `<path d="M172 256q28 26 56 0l-7 28-21 14-21-14z" fill="url(#hair)" opacity=".82"/>`
            : "";
    const earrings = isMale || hairStyle === "hijab" ? "" :
        `<circle cx="111" cy="215" r="6" fill="#edc879"/><circle cx="289" cy="215" r="6" fill="#edc879"/>`;
    const mouth = index === 1 || index === 5
        ? `<path d="M181 250q19 15 38 0-19 4-38 0z" fill="#9e4f54"/><path d="M188 251h24" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`
        : `<path d="M183 251q17 ${index % 2 ? 10 : 14} 34 0" fill="none" stroke="#984f47" stroke-width="4" stroke-linecap="round"/>`;
    return svgImage(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <defs>
            <linearGradient id="background" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${background}"/><stop offset="1" stop-color="#fff" stop-opacity=".48"/></linearGradient>
            <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${shirt}"/><stop offset="1" stop-color="#173a52"/></linearGradient>
            <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${hair}"/><stop offset="1" stop-color="#17191e"/></linearGradient>
            <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f1c7a6"/><stop offset="1" stop-color="${skin}"/></linearGradient>
            <linearGradient id="hijab" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${hijab || shirt}"/><stop offset="1" stop-color="${shirt}"/></linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#background)"/>
        <circle cx="200" cy="185" r="169" fill="#fff" opacity=".19"/>
        <circle cx="200" cy="185" r="150" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>
        <path d="M35 405q8-110 165-134 157 24 165 134z" fill="#152a3a" opacity=".2"/>
        <path d="M43 405q12-105 157-134 145 29 157 134z" fill="url(#shirt)"/>
        <path d="M168 267h64v62h-64z" fill="url(#skin)"/>
        ${hairstyle.back}
        <path d="${faceShapes[face]}" fill="url(#skin)"/>
        <ellipse cx="108" cy="216" rx="10" ry="17" fill="${skin}"/>
        <ellipse cx="292" cy="216" rx="10" ry="17" fill="${skin}"/>
        <path d="M${200 - eyeGap - 13} ${eyeY - 17}q13-9 27-2m${eyeGap * 2 - 1} 0q14-7 27 2" fill="none" stroke="${hair}" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="${200 - eyeGap}" cy="${eyeY}" rx="${eyeSize + 3}" ry="${eyeSize + 5}" fill="#fff"/>
        <ellipse cx="${200 + eyeGap}" cy="${eyeY}" rx="${eyeSize + 3}" ry="${eyeSize + 5}" fill="#fff"/>
        <ellipse cx="${200 - eyeGap}" cy="${eyeY + 1}" rx="${eyeSize}" ry="${eyeSize + 1}" fill="#30282a"/>
        <ellipse cx="${200 + eyeGap}" cy="${eyeY + 1}" rx="${eyeSize}" ry="${eyeSize + 1}" fill="#30282a"/>
        <circle cx="${201 - eyeGap}" cy="${eyeY - 1}" r="2" fill="#fff"/>
        <circle cx="${201 + eyeGap}" cy="${eyeY - 1}" r="2" fill="#fff"/>
        ${glasses}
        <path d="M200 200q-3 22-12 37 9 7 21 0" fill="none" stroke="#a56d54" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="${200 - eyeGap}" cy="222" rx="13" ry="6" fill="#d97872" opacity=".18"/>
        <ellipse cx="${200 + eyeGap}" cy="222" rx="13" ry="6" fill="#d97872" opacity=".18"/>
        ${mouth}${facialHair}${hairstyle.front}${earrings}
        <path d="M161 319l39 39 39-39 35 15 23 71H103l23-71z" fill="#fff" opacity=".97"/>
        <path d="m161 319 39 39 39-39 26 12-65 74-65-74z" fill="url(#shirt)"/>
        <path d="m185 358 15 15 15-15-15-7z" fill="#e7c77f"/>
        <circle cx="89" cy="93" r="3" fill="#fff" opacity=".75"/>
        <circle cx="313" cy="112" r="5" fill="#fff" opacity=".55"/>
    </svg>`);
}

function renderProjects(filter = "Semua") {
    $("#projects").innerHTML = PROJECTS.map((p, i) => `
    <button class="project reveal in" data-i="${i}" data-cat="${esc(p.kategori)}" ${filter !== "Semua" && p.kategori !== filter ? "hidden" : ""}>
      <div class="ph ph-sm has-img"><img src="${projectImage(p, i)}" alt="Ilustrasi proyek ${esc(p.judul)}" width="800" height="520" loading="lazy"></div>
      <div class="project-copy"><h3>${esc(p.judul)}</h3>
      <small>${esc(p.kategori)} <span aria-hidden="true">·</span> ${esc(p.tahun)}</small></div>
    </button>`).join("");
    fallbackImages("#projects");
}

function fallbackImages(scope) {
    $$(scope + " .ph img").forEach((img) => img.addEventListener("error", () => {
        if (img.dataset.fallback) return;
        img.dataset.fallback = "true";
        img.src = projectImage(PROJECTS[0]);
    }));
}

function renderFilters() {
    const cats = ["Semua", ...new Set(PROJECTS.map((p) => p.kategori))];
    $("#filters").innerHTML = cats.map((c, i) => `<button class="chip ${i === 0 ? "on" : ""}" data-cat="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
    $("#filters").addEventListener("click", (e) => {
        const b = e.target.closest(".chip"); if (!b) return;
        $$("#filters .chip").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
        renderProjects(b.dataset.cat);
    });
}

function renderTeam() {
    $("#team").innerHTML = TEAM.map((m, i) => `
    <article class="card member reveal">
      <div class="avatar has-photo">
        <img src="${teamImage(m, i)}" alt="Ilustrasi ${esc(m.nama)}" width="110" height="110" loading="lazy">
      </div>
      <h3>${esc(m.nama)}</h3>
      <div class="role">${esc(m.jabatan)}</div>
      <p>${esc(m.bio)}</p>
      <div class="social"><a href="#" aria-label="LinkedIn ${esc(m.nama)}">in</a><a href="#" aria-label="Instagram ${esc(m.nama)}">ig</a><a href="#" aria-label="Email ${esc(m.nama)}">@</a></div>
    </article>`).join("");
    $$("#team .avatar img").forEach((img) => img.addEventListener("error", () => {
        if (img.dataset.fallback) return;
        img.dataset.fallback = "true";
        img.src = teamImage(TEAM[0], 0);
    }));
}

function renderJobs() {
    $("#jobs").innerHTML = JOBS.map((j) => `
    <div class="card job reveal">
      <div class="grow"><h3>${esc(j.posisi)}</h3>${j.tag.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      <span class="where">${esc(j.lokasi)}</span>
      <a class="btn btn-primary" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Halo, saya ingin melamar posisi " + j.posisi)}" target="_blank" rel="noopener">Lamar</a>
    </div>`).join("");
}

let lastFocus = null;
function openModal(i) {
    const p = PROJECTS[i]; lastFocus = document.activeElement;
    $("#mTitle").textContent = p.judul; $("#mCat").textContent = p.kategori;
    $("#mClient").textContent = p.klien; $("#mYear").textContent = p.tahun;
    $("#mLoc").textContent = p.lokasi; $("#mDesc").textContent = p.deskripsi;
    const art = $("#mArt");
    art.classList.add("has-img");
    art.innerHTML = `<img src="${projectImage(p, i)}" alt="Ilustrasi proyek ${esc(p.judul)}" width="800" height="520">`;
    fallbackImages("#modal");
    $("#modal").hidden = false; document.body.style.overflow = "hidden"; $("#mClose").focus();
}
function closeModal() { $("#modal").hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
function initModal() {
    $("#projects").addEventListener("click", (e) => { const b = e.target.closest(".project"); if (b) openModal(+b.dataset.i); });
    $("#mClose").addEventListener("click", closeModal);
    $("#mClose2").addEventListener("click", closeModal);
    $("#mCta").addEventListener("click", closeModal);
    $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#modal").hidden) closeModal(); });
}

function initCarousel() {
    let cur = 0, timer;
    const box = $("#quote"), nav = $("#dotsNav");
    nav.innerHTML = TESTIMONIALS.map((_, i) => `<button aria-label="Testimoni ${i + 1}" data-i="${i}"></button>`).join("");
    function show(i) {
        cur = (i + TESTIMONIALS.length) % TESTIMONIALS.length;
        const t = TESTIMONIALS[cur];
        box.innerHTML = `<p>“${esc(t.teks)}”</p><cite><span class="avatar"></span><span><b>${esc(t.nama)}</b><small>${esc(t.jabatan)}</small></span></cite>`;
        box.classList.remove("fade"); void box.offsetWidth; box.classList.add("fade");
        $$("button", nav).forEach((b, k) => b.classList.toggle("on", k === cur));
    }
    const auto = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => show(cur + 1), 6000); };
    $("#prev").addEventListener("click", () => { show(cur - 1); auto(); });
    $("#next").addEventListener("click", () => { show(cur + 1); auto(); });
    nav.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { show(+b.dataset.i); auto(); } });
    $("#carousel").addEventListener("mouseenter", () => clearInterval(timer));
    $("#carousel").addEventListener("mouseleave", auto);
    show(0); auto();
}

function initNav() {
    const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

    const setMenu = (open) => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; };
    burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    window.addEventListener("resize", () => { if (window.innerWidth > 860) setMenu(false); });

    const links = $$("a", menu);
    const secs = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
            if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach((s) => spy.observe(s));
}

function initTheme() {
    const root = document.documentElement;
    let saved = null;
    try { saved = localStorage.getItem("tema"); } catch (e) { }
    if (saved) root.dataset.theme = saved;
    $("#themeToggle").addEventListener("click", () => {
        const dark = root.dataset.theme ? root.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
        root.dataset.theme = dark ? "light" : "dark";
        try { localStorage.setItem("tema", root.dataset.theme); } catch (e) { }
    });
}

function initReveal() {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $$(".reveal:not(.in)").forEach((el) => io.observe(el));
}

function initCounters() {
    const run = (el) => {
        const target = +el.dataset.count, suffix = el.dataset.suffix || "";
        if (reduceMotion) { el.textContent = target + suffix; return; }
        const t0 = performance.now(), dur = 1400;
        (function tick(now) {
            const p = Math.min((now - t0) / dur, 1), eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + (p === 1 ? suffix : "");
            if (p < 1) requestAnimationFrame(tick);
        })(t0);
    };
    const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach((el) => io.observe(el));
}

function initForm() {
    const form = $("#contactForm");
    const rules = {
        nama: (v) => (v.trim().length < 3 ? "Nama minimal 3 karakter." : ""),
        email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Masukkan alamat email yang valid."),
        pesan: (v) => (v.trim().length < 10 ? "Pesan minimal 10 karakter." : ""),
    };
    function validate() {
        let ok = true;
        for (const [name, rule] of Object.entries(rules)) {
            const field = form.elements[name], msg = rule(field.value);
            field.classList.toggle("invalid", !!msg);
            field.setAttribute("aria-invalid", !!msg);
            field.parentElement.querySelector(".err").textContent = msg;
            if (msg) ok = false;
        }
        return ok;
    }
    const text = () => `Halo ${CONFIG.nama},\n\nNama: ${form.nama.value.trim()}\nEmail: ${form.email.value.trim()}\n\n${form.pesan.value.trim()}`;
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (validate()) window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text())}`, "_blank", "noopener");
    });
    $("#sendMail").addEventListener("click", () => {
        if (validate()) window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Pesan dari website")}&body=${encodeURIComponent(text())}`;
    });
    form.addEventListener("input", (e) => { if (e.target.classList.contains("invalid")) validate(); });
}

document.addEventListener("DOMContentLoaded", () => {
    $("#heroImage").src = projectImage({ kategori: "Gedung" }, 0);
    $("#aboutImage").src = projectImage({ kategori: "Interior" }, 1);
    $("#year").textContent = new Date().getFullYear();
    renderFilters(); renderProjects(); renderTeam(); renderJobs();
    initTheme(); initNav(); initModal(); initCarousel(); initForm();
    initReveal(); initCounters();
});
