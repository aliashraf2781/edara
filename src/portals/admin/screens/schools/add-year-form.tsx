import { useState } from 'react'
import { useDict } from '~/lib/i18n/use-dict'
import { Button } from '~/ui/button'
import { TextInput } from '~/ui/text-input'
import { useToast } from '~/ui/toast'
import { adminText } from '~/portals/admin/admin.i18n'
import { isValidYearCode, useAddYear } from '~/portals/admin/api/academic-year'
import { currentYearText } from './current-year.i18n'

export function AddYearForm() {
  const text = useDict(currentYearText)
  const shell = useDict(adminText)
  const { notify, notifyError } = useToast()
  const addYear = useAddYear()
  const [newYear, setNewYear] = useState('')
  const isValid = isValidYearCode(newYear.trim())
  const showsError = newYear !== '' && !isValid

  const add = async () => {
    const code = newYear.trim()
    try {
      await addYear.mutateAsync(code)
      notify('success', text.yearAdded(code))
      setNewYear('')
    } catch (error) {
      notifyError(error, shell.error.title)
    }
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="w-48" dir="ltr">
        <TextInput
          aria-label={text.addYear}
          placeholder="2027/2028"
          value={newYear}
          onChange={(event) => setNewYear(event.target.value)}
          disabled={addYear.isPending}
          aria-invalid={showsError}
        />
      </div>
      <Button variant="primary" disabled={!isValid || addYear.isPending} onClick={() => void add()}>
        {text.addYear}
      </Button>
      {showsError ? <p className="text-small text-attention">{text.invalidYear}</p> : null}
    </div>
  )
}
