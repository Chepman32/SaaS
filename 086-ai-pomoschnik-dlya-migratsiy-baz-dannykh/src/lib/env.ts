export function getEnvVar(name: string, fallback = ''): string {
  const value = import.meta.env[name as keyof ImportMetaEnv] as unknown as string | undefined
  return value ?? fallback
}

export const APP_NAME = getEnvVar('VITE_APP_NAME', 'APP_NAME')
export const APP_DESCRIPTION = getEnvVar('VITE_APP_DESCRIPTION', 'APP_DESCRIPTION')


