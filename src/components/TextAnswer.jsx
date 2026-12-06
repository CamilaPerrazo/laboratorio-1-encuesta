const TextAnswer = ({ questionId, value, onAnswer }) => {
  const handleChange = (event) => {
    onAnswer(questionId, event.target.value);
  };

  return (
    <div>
      <label htmlFor={`question-${questionId}-answer`}>
        Respuesta
      </label>
      <textarea
        id={`question-${questionId}-answer`}
        value={value}
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;
