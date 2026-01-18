import React from 'react';
import Cover from './Cover';
import StudentDetails from './StudentDetails';
import TableOfContents from './TableOfContents';
import Introduction from './Introduction';
import LearningArtifacts from './LearningArtifacts';
import Reflections from './Reflections';
import FacultyFeedback from './FacultyFeedback';
import Certificates from './Certificates';
import SelfEvaluation from './SelfEvaluation';
import CustomCursor from './CustomCursor';
const App = () => {
  return (
    <div>
      <CustomCursor />
      <Cover />
      <StudentDetails />
      <TableOfContents />
      <Introduction />
      <LearningArtifacts />
      <Reflections />
      <FacultyFeedback />
      <Certificates />
      <SelfEvaluation />
    </div>
  );
};

export default App;
