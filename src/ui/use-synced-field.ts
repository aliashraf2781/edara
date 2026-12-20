import { useEffect, useRef, useState, type Ref } from 'react'

type FieldElement = HTMLSelectElement | HTMLInputElement

interface UseSyncedFieldOptions<T extends FieldElement> {
  externalRef?: Ref<T>
  controlledValue: string | number | readonly string[] | undefined
  defaultValue: string | number | readonly string[] | undefined
  prototype: typeof HTMLSelectElement.prototype | typeof HTMLInputElement.prototype
}

const toText = (value: string | number | readonly string[] | undefined): string => {
  if (value === undefined || value === null) return ''
  return Array.isArray(value) ? String(value[0] ?? '') : String(value)
}

function forwardRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') {
    ref(node)
    return
  }
  if (ref) {
    Object.assign(ref, { current: node })
  }
}

export function useSyncedField<T extends FieldElement>({
  externalRef,
  controlledValue,
  defaultValue,
  prototype,
}: UseSyncedFieldOptions<T>) {
  const localRef = useRef<T | null>(null)
  const isControlled = controlledValue !== undefined
  const [uncontrolledValue, setUncontrolledValue] = useState(() => toText(defaultValue))

  const assignRef = (node: T | null) => {
    localRef.current = node
    forwardRef(externalRef, node)
  }

  useEffect(() => {
    const node = localRef.current
    if (!node || isControlled) return
    const descriptor = Object.getOwnPropertyDescriptor(prototype, 'value')
    if (!descriptor?.get || !descriptor?.set) return

    Object.defineProperty(node, 'value', {
      configurable: true,
      get() {
        return descriptor.get?.call(this) ?? ''
      },
      set(next: unknown) {
        descriptor.set?.call(this, next)
        setUncontrolledValue(String(next ?? ''))
      },
    })

    if (descriptor.get.call(node) !== '') {
      const initial = String(descriptor.get.call(node) ?? '')
      queueMicrotask(() => setUncontrolledValue(initial))
    }

    return () => {
      delete (node as { value?: unknown }).value
    }
  }, [isControlled, prototype])

  const emitChange = (nextValue: string) => {
    const node = localRef.current
    if (!node) return
    const descriptor = Object.getOwnPropertyDescriptor(prototype, 'value')
    descriptor?.set?.call(node, nextValue)
    if (!isControlled) setUncontrolledValue(nextValue)
    if (prototype === HTMLInputElement.prototype) {
      node.dispatchEvent(new Event('input', { bubbles: true }))
    }
    node.dispatchEvent(new Event('change', { bubbles: true }))
  }

  return {
    localRef,
    assignRef,
    currentValue: isControlled ? toText(controlledValue) : uncontrolledValue,
    emitChange,
  }
}
