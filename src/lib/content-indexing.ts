/**
 * Editorial gate for public content pages.
 *
 * Content remains publicly accessible while it is being reviewed. A route is
 * eligible for indexing only after an editor has reviewed the complete page
 * and added its exact path to this allowlist. Keep this explicit: changing or
 * removing a repeated phrase must never make a page indexable by accident.
 *
 * To approve a recovered page, add its canonical path (without the domain),
 * for example `/estudos/oracao/estudo-slug`.
 */
const EDITORIALLY_APPROVED_PATHS = new Set<string>([
  '/conteudos/a-grande-comissao-hoje',
  '/conteudos/o-poder-do-testemunho',
  '/conteudos/compaixao-pelas-almas',
  '/conteudos/deixando-um-legado-espiritual',
]);

export function isEditoriallyApproved(path: string): boolean {
  return EDITORIALLY_APPROVED_PATHS.has(path);
}

export function editorialRobots(path: string) {
  return isEditoriallyApproved(path)
    ? { index: true, follow: true }
    : { index: false, follow: true };
}
