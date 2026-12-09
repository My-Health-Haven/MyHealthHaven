/*
 * Text with [TO CONFIRM: ...] markers: each marker becomes a highlighted tag,
 * so a fact the team has not confirmed can never read as settled copy.
 */
const MARKER = /(\[TO CONFIRM[^\]]*\])/;
const WHOLE_MARKER = /^\[TO CONFIRM[^\]]*\]$/;

export const hasConfirm = (text) => typeof text === 'string' && text.includes('[TO CONFIRM');

export function withConfirm(text) {
  if (typeof text !== 'string' || !hasConfirm(text)) return text;
  return text.split(MARKER).map((part, i) =>
    WHOLE_MARKER.test(part) ? (
      <mark key={i} className='hh-confirm'>
        {part}
      </mark>
    ) : (
      part
    )
  );
}
