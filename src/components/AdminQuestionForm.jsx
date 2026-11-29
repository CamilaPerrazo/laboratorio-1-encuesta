const AdminQuestionForm = () => (
  <form>
    <div>
      <label htmlFor="admin-text">Texto de la pregunta</label>
      <input type="text" id="admin-text" />
    </div>
    <div>
      <label htmlFor="admin-type">Tipo de pregunta</label>
      <select id="admin-type">
        <option value="single">Selección única</option>
        <option value="text">Texto</option>
      </select>
    </div>
    <div>
      <label htmlFor="admin-options">
        Opciones (una por línea)
      </label>
      <textarea id="admin-options" />
    </div>
    <div>
      <input type="checkbox" id="admin-required" />
      <label htmlFor="admin-required">Obligatoria</label>
    </div>

    <button type="button">Agregar pregunta</button>
  </form>
);
export default AdminQuestionForm;