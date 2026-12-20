import { PRINT_FONT_FACE, PRINT_FONT_FAMILY } from '../print-font'

/**
 * The official extract's own stylesheet, carried over from
 * `src/templates/grades(4-5-6).html` almost verbatim — every rule is scoped
 * under `.extract` so the printed form keeps its paper look and never picks up
 * the app's theme. This is a government form reproduced to the millimetre, not
 * a design-system screen, which is why it does not use the semantic tokens.
 */
export const EXTRACT_CSS = `
${PRINT_FONT_FACE}

.extract-screen{ background:#e9e9e4; min-height:100vh; }
.extract{
  --ink:#1a1a1a;
  --line:#000;
  --paper:#fff;
  padding:24px;
  display:flex;
  justify-content:center;
  font-family:${PRINT_FONT_FAMILY};
  font-weight:700;
  color:var(--ink);
}
.extract *{ box-sizing:border-box; }
.extract .page{
  /* Screen preview — A4 landscape. Print fills the sheet via @media print. */
  background:#fff;
  width:297mm;
  height:210mm;
  padding:8mm 10mm;
  position:relative;
  z-index:0;
  overflow:hidden;
  display:flex;
  flex-direction:column;
  box-sizing:border-box;
}
.extract .print-watermark{
  position:absolute;
  inset:0;
  width:100%;
  height:100%;
  z-index:0;
  pointer-events:none;
  direction:ltr;
  -webkit-print-color-adjust:exact;
  print-color-adjust:exact;
}
.extract .page > :not(.print-watermark):not(.seat-watermark){ position:relative; z-index:1; }
.extract .seat-watermark{
  position:absolute;
  inset:0;
  z-index:2;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:space-evenly;
  pointer-events:none;
  font-family:${PRINT_FONT_FAMILY};
  font-size:96px;
  font-weight:800;
  line-height:1;
  color:#000;
  opacity:0.22;
  mix-blend-mode:multiply;
  -webkit-print-color-adjust:exact;
  print-color-adjust:exact;
}

/* ---------- top row: seal / date / letterhead ---------- */
.extract .top-row{
  display:flex;
  flex-direction:row;
  justify-content:space-between;
  align-items:flex-start;
  direction:ltr;
  margin-bottom:0;
}
/* The two supplied crests replace the drawn placeholders at the top.
   Their flat JPEG gray is already knocked out, so the paper shows through. */
.extract .crest{
  flex:0 0 auto;
  width:auto;
}
.extract .crest-start{ height:132px; }
.extract .crest-end{ height:148px; }
.extract .date-field{
  direction:rtl;
  font-size:19px;
  padding-top:14px;
  white-space:nowrap;
}
.extract .date-field .blank{
  display:inline-block;
  min-width:26px;
  border-bottom:1px dotted #000;
  margin:0 3px;
}
/* Year / month / day as separate flex items: year stays on the left.
   A single string of Arabic-Indic digits still flips under RTL bidi. */
.extract .date-run{
  display:inline-flex;
  flex-direction:row;
  align-items:baseline;
  direction:ltr;
  unicode-bidi:isolate;
}
.extract .date-run.date-value{
  border-bottom:1px dotted #000;
  min-width:96px;
  padding:0 6px;
  gap:0.15em;
}
.extract .date-run.date-value.filled{ font-weight:800; border-bottom:none; }
.extract .date-value-slot{ display:inline-block; min-width:72px; }
.extract .letterhead{
  direction:rtl;
  text-align:right;
  font-size:11px;
  line-height:1.6;
  color:#333;
  flex:0 0 auto;
}

/* ---------- title box ---------- */
.extract .title-wrap{
  display:flex;
  justify-content:center;
  margin:-36px 0 14px;
}
.extract .title-box{
  padding:6px 26px;
  font-weight:900;
  font-size:40px;
  display:flex;
  align-items:baseline;
  gap:8px;
}
.extract .title-box.compact{
  font-size:30px;
  padding:6px 12px;
  white-space:nowrap;
}
.extract .title-box .blank{
  display:inline-block;
  min-width:170px;
  border-bottom:1px dotted #000;
}
.extract .title-box .blank.filled{
  border-bottom:none;
  min-width:0;
  width:auto;
  padding:0 4px;
}

/* ---------- info lines ---------- */
.extract .info-lines p{
  margin:5px 0;
  font-size:18.5px;
  text-align:right;
  line-height:2.2;
}
.extract .blank{
  display:inline-block;
  border-bottom:1px dotted #000;
  margin:0 4px;
}
/* A blank the API could fill keeps the dotted rule and sets the value on it. */
.extract .blank.filled{
  padding:0 6px;
  font-weight:800;
  text-align:center;
  white-space:nowrap;
  border-bottom:none;
}
.extract .b-xl{ min-width:260px; }
.extract .student-name{ display:inline; }
.extract .blank.filled.b-fit{
  display:inline;
  white-space:normal;
  min-width:0;
  padding:0 7px;
  font-size:22px;
  text-align:start;
}
.extract .blank.filled.b-ord{ min-width:0; padding:0 2px; margin:0 3px; }
.extract .b-lg{ min-width:140px; }
.extract .b-to{ min-width:180px; }
.extract .b-ref{ min-width:220px; }
.extract .b-md{ min-width:80px; }
.extract .b-sm{ min-width:34px; }
/* Under dir=rtl, flex-start packs to the right — where Arabic lines begin. */
.extract .info-lines .row{
  display:flex;justify-content:flex-start;flex-wrap:wrap;
  row-gap:2px;
}

/* ---------- grades table ---------- */
.extract table.grades{
  width:100%;
  border-collapse:collapse;
  margin-top:14px;
  table-layout:fixed;
}
.extract table.grades th, .extract table.grades td{
  border:1px solid var(--line);
  text-align:center;
  vertical-align:middle;
  font-size:14px;
  font-weight:800;
  padding:3px 2px;
  line-height:1.3;
  overflow-wrap:break-word;
  white-space:normal;
}
.extract table.grades th{
  font-weight:800;
  height:56px;
  font-size:13.5px;
}
/* Subject names only. A stroke, because font weights above bold may not exist
   in whichever face the browser ends up using. */
.extract table.grades th:not(.label-col){
  -webkit-text-stroke:0.4px currentColor;
}
.extract table.grades td.label-col, .extract table.grades th.label-col{
  font-weight:700;
  width:8%;
}
.extract .summary-row td{
  font-weight:700;
  font-size:15px;
  height:30px;
}
.extract .summary-row td.blank-cell{
  border:none;
  border-top:1px solid var(--line);
}
.extract .vertical-text{
  font-weight:700;
  height:130px;
  position:relative;
  padding:0;
}
.extract .vertical-text span{
  position:absolute;
  top:50%;
  left:50%;
  transform:translate(-50%, -50%) rotate(-90deg);
  white-space:nowrap;
  font-size:13px;
}
.extract .num-row td{ height:26px; }
.extract .fill-row td{ height:34px; }

/* ---------- after-table text ---------- */
.extract .after-table{ margin-top:0; padding-block:0; }
.extract .after-table p{
  margin:0;
  padding-block:0;
  font-size:17.5px;
  text-align:right;
  line-height:2;
}
.extract .submit-line{ display:flex;align-items:baseline;justify-content:flex-start; }
.extract .submit-line .blank{ flex:1 1 auto;max-width:520px;margin-inline-start:6px; }
.extract .pay-line{ display:flex;justify-content:flex-start;flex-wrap:wrap;gap:4px; }

/* ---------- signatures ---------- */
.extract .signatures{
  display:flex;
  justify-content:space-between;
  margin-top:3mm;
  margin-bottom:0mm;
  padding-top:0;
  font-size:18px;
  font-weight:700;
  padding-inline:6px;
  padding-bottom:0;
  transform:translateY(-5px);
}
.extract .signatures > div{
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:24px;
}
/* The post holder's name, printed under the title of the post. */
.extract .signatures .holder-name{ font-weight:900;font-size:29px; }

@media print{
  @page{ size:A4 landscape; margin:0mm; }
  html, body, #root{
    margin:0 !important;
    padding:0 !important;
    width:100%;
    height:100%;
    background:#fff;
  }
  .extract .crest{ -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  .extract-chrome{ display:none !important; }
  .extract-screen, .extract{
    margin:0;
    padding:0;
    width:100%;
    height:100%;
    background:#fff;
  }
  .extract .page{
    box-shadow:none;
    width:100%;
    height:100%;
    margin:0;
    padding:8mm 10mm;
    overflow:hidden;
  }
}
`
