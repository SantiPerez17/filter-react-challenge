const BASE_URL = import.meta.env.VITE_BASE_URL //acá se lee la variable de entorno definida en .env.local se puede hacer de diferen

export const apiGet = async <T>(endpoint: string): Promise<T> => {
  if (!BASE_URL) {
    throw new Error('VITE_BASE_URL is not defined. Set it in .env.local')
  }

  let res: Response

  try {
    res = await fetch(`${BASE_URL}${endpoint}`)
  } catch {
    throw new Error(
      'Could not connect to the server. Verify VITE_BASE_URL or that the server is running.'
    )
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Unknown error' }))
    throw new Error(error.error ?? 'Request error')
  }

  return res.json()
}

export const apiPost = async <T>(endpoint: string, body: unknown): Promise<T> => {
  if (!BASE_URL) {
    throw new Error('VITE_BASE_URL is not defined. Set it in .env.local')
  }

  let res: Response

  try {
    res = await fetch(`${BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
  } catch {
    throw new Error(
      'Could not connect to the server. Verify VITE_BASE_URL or that the server is running.'
    )
  }

  if (!res.ok) {
  const body = await res.json().catch(() => ({ error: 'Unknown error' }))
  const err = new Error(body.error ?? 'Request error') as Error & { fieldErrors?: Record<string, string[]> }
  if (body.details?.fieldErrors) {
    err.fieldErrors = body.details.fieldErrors
  }
  throw err
}

  return res.json()
}