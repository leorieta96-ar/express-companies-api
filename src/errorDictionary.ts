const errorDictionary: {
  [key: string]: { status: number; message: string };
} = {
  UserNotFoundError: { status: 404, message: "Usuario no encontrado" },
  UserRepositoryError: {
    status: 500,
    message: "Error en el repositorio de usuario",
  },
  UserValidationError: { status: 400, message: "Datos de usuario inválidos" },
  BusinessNotFoundError: { status: 404, message: "Negocio no encontrado" },
  BusinessRepositoryError: {
    status: 500,
    message: "Error en el repositorio de negocio",
  },
  BusinessValidationError: {
    status: 400,
    message: "Datos de negocio inválidos",
  },
  ProductNotFoundError: { status: 404, message: "Producto no encontrado" },
  ProductRepositoryError: {
    status: 500,
    message: "Error en el repositorio de producto",
  },
  ProductValidationError: {
    status: 400,
    message: "Datos de producto inválidos",
  },
  // ... más mapeos ...
};

export default errorDictionary;
