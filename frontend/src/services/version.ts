import { CurrentVersion } from '@bindings/wailsapp/versionservice'

export const fetchCurrentVersion = async (): Promise<string> => {
  const version = await CurrentVersion()
  return version ?? ''
}
