/** Prefijo de la URL para vistas previas en una subruta. Producción usa la raíz del dominio. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const withBase = (path: string) => `${basePath}${path}`;
