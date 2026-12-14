import { useCallback, useState } from 'react';

// A4 with 14mm margins, as in sheet.css and print.css.
const PAGE_WIDTH = 210;
const MARGINS = 28;
const PAGE_CONTENT = 297 - MARGINS;

// Estimates how many A4 pages the sheet fills. The PDF can differ slightly,
// because the browser keeps some lines together at page breaks.
export const estimatePages = (width, height) => {
  const content = (height / width) * PAGE_WIDTH - MARGINS;
  return Math.max(1, Math.ceil(content / PAGE_CONTENT - 0.01));
};

// Returns the page count and a ref for the sheet to measure.
const usePageCount = () => {
  const [pages, setPages] = useState(1);
  const ref = useCallback((sheet) => {
    const observer = new ResizeObserver(() => {
      // The width is 0 while the preview is hidden.
      if (sheet.offsetWidth > 0) setPages(estimatePages(sheet.offsetWidth, sheet.offsetHeight));
    });
    observer.observe(sheet);
    return () => observer.disconnect();
  }, []);
  return [pages, ref];
};

export default usePageCount;
