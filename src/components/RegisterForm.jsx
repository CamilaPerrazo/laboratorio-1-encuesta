const RegisterForm = () => (
  <form>
    <div>
      <label htmlFor="register-name">Nombre</label>
      <input type="text" id="register-name" />
    </div>
    <div>
      <label htmlFor="register-email">Correo</label>
      <input
        type="email"
        id="register-email"
        aria-describedby="email-hint"
      />
      <p id="email-hint">Usa tu correo institucional.</p>
    </div>
    <div>
      <label htmlFor="register-career">Carrera</label>
      <input type="text" id="register-career" />
    </div>
    <button type="button">Comenzar encuesta</button>
  </form>
);
export default RegisterForm;