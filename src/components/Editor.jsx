import { isShownOn, PERSONAL_FIELDS, SECTIONS } from '../cv/schema';
import Field from './Field';
import SectionEditor from './SectionEditor';
import TypePicker from './TypePicker';

const Editor = ({ cv, actions }) => (
  <form className="editor" aria-label="Your details" onSubmit={(event) => event.preventDefault()}>
    <TypePicker cv={cv} onChange={actions.set} />
    <details className="panel" open>
      <summary>
        <h2>Personal details</h2>
      </summary>
      <div className="panel-body fields">
        {PERSONAL_FIELDS.map((field) => (
          <Field
            key={field.name}
            field={field}
            value={cv.personal[field.name]}
            onChange={actions.setPersonal}
          />
        ))}
      </div>
    </details>
    {SECTIONS.filter((section) => isShownOn(cv.type, section)).map((section) => (
      <SectionEditor key={section.id} section={section} entries={cv[section.id]} actions={actions} />
    ))}
  </form>
);

export default Editor;
