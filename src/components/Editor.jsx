import { PERSONAL_FIELDS, SECTIONS } from '../cv/schema';
import Field from './Field';
import SectionEditor from './SectionEditor';

const Editor = ({ cv, actions }) => (
  <form className="editor" aria-label="CV details" onSubmit={(event) => event.preventDefault()}>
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
    {SECTIONS.map((section) => (
      <SectionEditor key={section.id} section={section} entries={cv[section.id]} actions={actions} />
    ))}
  </form>
);

export default Editor;
