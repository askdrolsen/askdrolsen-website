// Light inline markup for page copy: **phrase** becomes <strong>phrase</strong>. Everything else is
// escaped, so copy in the data files can never inject HTML. Use sparingly (DESIGN.md section 1).
const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const rich = (t: string) => esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
export const plain = (t: string) => t.replace(/\*\*(.+?)\*\*/g, '$1');
