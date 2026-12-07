// Lee una variable de entorno obligatoria; si falta, la app falla con un mensaje claro.
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Falta la variable ${name}`);
  return value;
}
