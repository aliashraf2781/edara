/**
 * The one typeface every printed sheet uses (result extract, enrollment
 * statement, watermarks), self-hosted from `public/Sultan-Medium.ttf`.
 * The file has a single weight; declaring the full 100–900 range makes every
 * bold rule render that face as drawn instead of a synthesised faux-bold.
 */
export const PRINT_FONT_FAMILY = "'Sultan', serif"

const PRINT_FONT_URL = `${import.meta.env.BASE_URL}alfont_com_sultan-medium_gha.ttf`

export const PRINT_FONT_FACE = `
@font-face{
  font-family:'Sultan';
  src:url('${PRINT_FONT_URL}') format('truetype');
  font-weight:100 900;
  font-style:normal;
  font-display:block;
}
`
