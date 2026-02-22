export const validateRepoUrl = (url: string): string | null => {
  const trimmedUrl = url.trim()
  
  if (!trimmedUrl) {
    return 'Repository URL is required.'
  }
  
  try {
    const urlObj = new URL(trimmedUrl)
    
    if (urlObj.hostname !== 'github.com') {
      return 'The URL must be on github.com'
    }
    
    const parts = urlObj.pathname.split('/').filter(Boolean)
    if (parts.length < 2) {
      return 'Repository URL must have format: https://github.com/tu-usuario/tu-repo'
    }
    
    if (!/^[a-zA-Z0-9._-]+$/.test(parts[0]) || !/^[a-zA-Z0-9._-]+$/.test(parts[1])) {
      return 'Username or repository contains invalid characters.'
    }
    
    return null
  } catch {
    return 'Please enter a valid URL.'
  }
}