import { useState } from 'react';
import Form from './components/Form';

const App = () => {
  
  const [generalInfo, setGeneralInfo] = useState({});
  const [educationInfo, setEducationInfo] = useState({});
  const [experienceInfo, setExperienceInfo] = useState({});

  const generalFields = [
    { name: 'name', placeholder: 'Full Name' },
    { name: 'email', placeholder: 'Email' },
    { name: 'phone', placeholder: 'Phone Number' },
  ];

  const educationFields = [
    { name: 'schoolName', placeholder: 'School Name' },
    { name: 'titleOfStudy', placeholder: 'Title of Study' },
    { name: 'studyDates', placeholder: 'Study Dates' },
  ];

  const experienceFields = [
    { name: 'companyName', placeholder: 'Company Name' },
    { name: 'positionTitle', placeholder: 'Position Title' },
    { name: 'responsibilities', placeholder: 'Responsibilities' },
    { name: 'workDates', placeholder: 'Work Dates' },
  ];

  return (
    <div className="app">
      <div>
        <h1 id='logo'>CV App</h1>
      <div className='cvForm'>
        <Form
          title="General Information"
          fields={generalFields}
          initialData={generalInfo}
          onSubmit={setGeneralInfo}
        />
        <Form
          title="Education"
          fields={educationFields}
          initialData={educationInfo}
          onSubmit={setEducationInfo}
        />
        <Form
          title="Practical Experience"
          fields={experienceFields}
          initialData={experienceInfo}
          onSubmit={setExperienceInfo}
        />
      </div>

      </div>
      
      
      <div className="preview">
        <h2>Preview of Your CV</h2>
        <h3>General Information</h3>
        <p>Name: {generalInfo.name}</p>
        <p>Email: {generalInfo.email}</p>
        <p>Phone: {generalInfo.phone}</p>

        <h3>Education</h3>
        <p>School: {educationInfo.schoolName}</p>
        <p>Title of Study: {educationInfo.titleOfStudy}</p>
        <p>Study Dates: {educationInfo.studyDates}</p>

        <h3>Practical Experience</h3>
        <p>Company: {experienceInfo.companyName}</p>
        <p>Position: {experienceInfo.positionTitle}</p>
        <p>Responsibilities: {experienceInfo.responsibilities}</p>
        <p>Work Dates: {experienceInfo.workDates}</p>
      </div>
    </div>
  );
};

export default App;
