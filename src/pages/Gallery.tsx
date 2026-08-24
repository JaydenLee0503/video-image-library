import { NotebookPage } from '../components/layout/NotebookPage'

export function Gallery() {
  return (
    <NotebookPage marginNote="24 clippings">
      <h1 className="m-0 font-display text-display-md">GALLERY</h1>
      <p className="m-0 mt-line max-w-[60ch] font-mono text-body-lg">
        Everything generated so far, pinned to one page. Filter by kind, search
        the prompts, pull down whatever you need.
      </p>
      <p className="m-0 mt-line max-w-[60ch] font-mono text-body">
        The grid, filters and search land in step 3. This page is here to check
        the paper: rule pitch, margin, holes, grain, and how type sits on the
        lines.
      </p>
    </NotebookPage>
  )
}
