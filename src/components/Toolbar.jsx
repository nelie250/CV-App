import { useRef } from 'react';
import { createEmptyCv, parseCvFile } from '../cv/model';

const fileNameFor = ({ personal: { name }, type }) => {
  const slug = name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  return `${slug || 'my'}-${type}.json`;
};

const Toolbar = ({ cv, isEmpty, isSaved, actions, onError }) => {
  const fileInput = useRef(null);

  const saveCopy = () => {
    const blob = new Blob([JSON.stringify(cv, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileNameFor(cv);
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const openCopy = async (event) => {
    const input = event.target;
    const [file] = input.files;
    if (!file) return;
    try {
      actions.replace(parseCvFile(await file.text()), 'File opened.');
      onError(null);
    } catch (error) {
      onError(error.message);
    }
    input.value = ''; // lets the same file be chosen again
  };

  return (
    <header className="toolbar">
      <h1>CareerDoc</h1>
      <p className="tagline">Resume &amp; CV Builder</p>
      <p className="save-state" role="status">
        {isSaved
          ? 'Saved in this browser'
          : 'Not saved: browser storage is unavailable. Use “Save a copy”.'}
      </p>
      <div className="toolbar-actions">
        <button
          type="button"
          disabled={isEmpty}
          onClick={() => actions.replace(createEmptyCv(cv.type), 'Everything cleared.')}
        >
          Clear
        </button>
        <button type="button" onClick={() => fileInput.current.click()}>Open a copy</button>
        <input
          ref={fileInput}
          type="file"
          accept=".json,application/json"
          hidden
          aria-label="Saved file"
          onChange={openCopy}
        />
        <button type="button" disabled={isEmpty} onClick={saveCopy}>Save a copy</button>
        <button type="button" className="button-primary" disabled={isEmpty} onClick={() => window.print()}>
          Download PDF
        </button>
      </div>
    </header>
  );
};

export default Toolbar;
