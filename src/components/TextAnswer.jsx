const TextAnswer = ({ questionId }) => (
  <div>
    <label htmlFor={`question-${questionId}-answer`}>
      Respuesta
    </label>
    <textarea id={`question-${questionId}-answer`} />
  </div>
);
export default TextAnswer;