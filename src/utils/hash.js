import bcrypt from 'bcryptjs';

/**
 * Genera un hash seguro para la contraseña del usuario.
 * @param {string} password - Contraseña en texto plano.
 * @returns {string} Hash generado.
 */
export const createHash = (password) => {
  return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};

/**
 * Compara la contraseña en texto plano con el hash guardado del usuario.
 * @param {Object} user - Objeto de usuario obtenido de la BD (debe contener propiedad password).
 * @param {string} password - Contraseña ingresada en el login.
 * @returns {boolean} True si coinciden, false en caso contrario.
 */
export const isValidPassword = (user, password) => {
  if (!user || !user.password) return false;
  return bcrypt.compareSync(password, user.password);
};
