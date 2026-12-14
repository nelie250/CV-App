import { useRef, useState } from 'react';
import DateField from './DateField';
import Field from './Field';

const SectionEditor = ({ section, entries, actions }) => {
  const { id, title, addLabel, itemLabel, titleField, fields } = section;
  const [addedId, setAddedId] = useState(null);
  const addButton = useRef(null);

  const remove = (entry, name) => {
    actions.remove(id, entry.id, `${name} removed.`);
    addButton.current.focus();
  };

  return (
    <details className="panel" open>
      <summary>
        <h2>{title}</h2>
        {entries.length > 0 && <span className="count">{entries.length}</span>}
      </summary>
      <div className="panel-body">
        {entries.map((entry, index) => {
          const name = entry[titleField].trim() || `${itemLabel} ${index + 1}`;
          return (
            <fieldset key={entry.id} className="entry">
              <legend className="visually-hidden">{name}</legend>
              <div className="entry-head">
                <span className="entry-name" aria-hidden="true">{name}</span>
                {entries.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="button-small"
                      disabled={index === 0}
                      aria-label={`Move ${name} up`}
                      onClick={() => actions.move(id, entry.id, -1)}
                    >
                      Up
                    </button>
                    <button
                      type="button"
                      className="button-small"
                      disabled={index === entries.length - 1}
                      aria-label={`Move ${name} down`}
                      onClick={() => actions.move(id, entry.id, 1)}
                    >
                      Down
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="button-small button-danger"
                  aria-label={`Remove ${name}`}
                  onClick={() => remove(entry, name)}
                >
                  Remove
                </button>
              </div>
              <div className="fields">
                {fields.map((field, fieldIndex) => {
                  const shared = {
                    field,
                    value: entry[field.name],
                    onChange: (values) => actions.update(id, entry.id, values),
                  };
                  return field.type === 'date' ? (
                    <DateField key={field.name} {...shared} startValue={entry[field.after]} />
                  ) : (
                    <Field
                      key={field.name}
                      {...shared}
                      autoFocus={fieldIndex === 0 && entry.id === addedId}
                    />
                  );
                })}
              </div>
            </fieldset>
          );
        })}
        <button
          type="button"
          ref={addButton}
          className="button-add"
          onClick={() => setAddedId(actions.add(id))}
        >
          {addLabel}
        </button>
      </div>
    </details>
  );
};

export default SectionEditor;
