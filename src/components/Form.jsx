import { useState } from 'react';

const Form = ({ title, fields, initialData, onSubmit }) => {
  const [formData, setFormData] = useState(initialData || {});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    onSubmit(formData); 
  };

  return (
    <div className="form-section">
        <fieldset> 
          <legend>{title}</legend>
          {fields.map((field,index) => (
            
            <input
              key={field.name}
              type= {index>2?'date':'text'}
              name={field.name}
              value={formData[field.name] || ''}
              onChange={handleChange}
              placeholder={field.placeholder}
            />
          ))}
          <button onClick={handleSubmit}>Submit</button>
        </fieldset>
    </div>
  );
};

export default Form;
