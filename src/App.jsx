import { useEffect, useState } from 'react';
import CvSheet from './components/CvSheet';
import DesignGallery from './components/DesignGallery';
import Editor from './components/Editor';
import StylePicker from './components/StylePicker';
import Toolbar from './components/Toolbar';
import { isCvEmpty } from './cv/model';
import { createSampleCv } from './cv/sample';
import useCv from './cv/useCv';

const App = () => {
  const { cv, undo, isSaved, actions } = useCv();
  const [view, setView] = useState('edit'); // only matters on narrow screens
  const [isChoosing, setIsChoosing] = useState(false);
  const [error, setError] = useState(null);
  const isEmpty = isCvEmpty(cv);
  const name = cv.personal.name.trim();

  // Browsers suggest the page title as the PDF file name.
  useEffect(() => {
    document.title = name ? `${name} - CV` : 'CV App';
  }, [name]);

  return (
    <div className="app" data-view={view}>
      <Toolbar cv={cv} isEmpty={isEmpty} isSaved={isSaved} actions={actions} onError={setError} />

      <div className="view-switch">
        <button type="button" aria-pressed={view === 'edit'} onClick={() => setView('edit')}>
          Edit
        </button>
        <button type="button" aria-pressed={view === 'preview'} onClick={() => setView('preview')}>
          Preview
        </button>
      </div>

      <main className="workspace">
        <Editor cv={cv} actions={actions} />
        <section className="preview" aria-label="Preview">
          {isEmpty ? (
            <div className="empty">
              <h2>Your CV will appear here</h2>
              <p>Fill in the form and this page updates as you type, or start from an example and edit it.</p>
              <button type="button" onClick={() => actions.replace(createSampleCv(), 'Example loaded.')}>
                Load an example
              </button>
            </div>
          ) : (
            <>
              <StylePicker
                template={cv.template}
                accent={cv.accent}
                isChoosing={isChoosing}
                onToggle={() => setIsChoosing(!isChoosing)}
                onChange={actions.set}
              />
              {isChoosing && (
                <DesignGallery
                  cv={cv}
                  onChoose={(template) => {
                    actions.set({ template });
                    setIsChoosing(false);
                  }}
                />
              )}
              {/* Stays in the page while choosing, so printing always works. */}
              <div className={isChoosing ? 'print-only' : undefined}>
                <CvSheet cv={cv} />
              </div>
            </>
          )}
        </section>
      </main>

      <div className="notices">
        {error && (
          <div className="notice" role="alert">
            <span>{error}</span>
            <button type="button" onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}
        <div role="status">
          {undo && (
            <div className="notice">
              <span>{undo.message}</span>
              <button type="button" onClick={actions.undo}>Undo</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
