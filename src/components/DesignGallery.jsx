import { TEMPLATES } from '../cv/schema';
import CvSheet from './CvSheet';

const DesignGallery = ({ cv, onChoose }) => (
  <ul className="gallery" aria-label="Designs">
    {TEMPLATES.map(({ id, label, note }) => (
      <li key={id}>
        <div className="thumbnail" aria-hidden="true" inert>
          <CvSheet cv={cv} template={id} />
        </div>
        <button type="button" aria-pressed={cv.template === id} onClick={() => onChoose(id)}>
          {label} <small>{note}</small>
        </button>
      </li>
    ))}
  </ul>
);

export default DesignGallery;
