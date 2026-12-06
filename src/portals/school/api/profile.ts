import { useMutation } from '@tanstack/react-query'
import { schoolApi } from './client'

export type SchoolPasswordChange = {
  current_password: string
  password: string
  password_confirmation: string
}

/**
 * The server keeps this device's token and revokes every other one, so success
 * must not touch the stored session. A 401 here is handled by the shared
 * client, which clears the token and lets the route guard go to sign-in.
 */
export function useChangeSchoolPassword() {
  return useMutation({
    // `postWithMessage`: the server's own success sentence is shown as-is.
    mutationFn: (input: SchoolPasswordChange) =>
      schoolApi.postWithMessage<null>('/school/me/password', input),
  })
}
