export const GET_INFO_CONFIG = async (element: string) => {
    const response = await fetch('config.json')
    const data = await response.json()
    return data[element]
}

export const GET_EMAIL = async (): Promise<string> => {
  const envEmail = import.meta.env.VITE_CANDIDATE_EMAIL
  if (envEmail) return envEmail

  try {
    const res = await fetch('/config.json')
    const data = await res.json()
    if (data.email) return data.email
    throw new Error()
  } catch {
    throw new Error(
      'No email configured. Set VITE_CANDIDATE_EMAIL in .env.local or create a config.json in the public folder.'
    )
  }
}