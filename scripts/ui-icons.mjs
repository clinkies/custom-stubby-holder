export const arrowIcon = '<svg class="ui-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6.5 17.5 17.5 6.5M6.5 6.5h11v11"/></svg>';
export function polishArrows(html) {
  return html.split(/(<[^>]+>)/g).map(part => part.startsWith('<') ? part : part.replaceAll('↗', arrowIcon)).join('');
}
