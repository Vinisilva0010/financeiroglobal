/**
 * Validadores comuns para formulários
 */

export interface ValidationResult {
  isValid: boolean
  error?: string
}

export function validateRequired(value: string, fieldName: string): ValidationResult {
  if (!value || value.trim() === '') {
    return {
      isValid: false,
      error: `${fieldName} é obrigatório`,
    }
  }
  return { isValid: true }
}

export function validateEmail(email: string): ValidationResult {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  
  if (!email) {
    return { isValid: false, error: 'Email é obrigatório' }
  }
  
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Email inválido' }
  }
  
  return { isValid: true }
}

export function validatePassword(password: string): ValidationResult {
  if (!password) {
    return { isValid: false, error: 'Senha é obrigatória' }
  }
  
  if (password.length < 8) {
    return { isValid: false, error: 'Senha deve ter no mínimo 8 caracteres' }
  }
  
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, error: 'Senha deve conter pelo menos uma letra maiúscula' }
  }
  
  if (!/[a-z]/.test(password)) {
    return { isValid: false, error: 'Senha deve conter pelo menos uma letra minúscula' }
  }
  
  if (!/[0-9]/.test(password)) {
    return { isValid: false, error: 'Senha deve conter pelo menos um número' }
  }
  
  return { isValid: true }
}



