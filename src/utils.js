// Guarda los datos esenciales del usuario tras el login exitoso
export const saveSession = (user) => {
  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );
};

// Recupera el objeto del usuario actual para validaciones de UI
export const getSession = () => {
  return JSON.parse(
    localStorage.getItem("user")
  );
};

// Limpia el almacenamiento al cerrar sesión
export const removeSession = () => {
  localStorage.removeItem("user");
};

// Verifica si existe una sesión activa (usado en el router)
export const isAuthenticated = () => {
  return !!getSession();
};

// Verifica si el usuario tiene permisos de administrador
export const isAdmin = () => {
  return getSession()?.role === "admin";
};