import type { ValidationError } from '@nestjs/common'

export const parseNestedErrors = (errors: ValidationError[]): string[] => {
  const details: string[] = []

  errors.forEach((error: ValidationError): void => {
    if (error.constraints) {
      details.push(...Object.values(error.constraints))
    }

    if (error.children?.length > 0) {
      details.push(...parseNestedErrors(error.children))
    }
  })

  return details
}
