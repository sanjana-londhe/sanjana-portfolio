import { cloneElement, isValidElement } from 'react'

export default function Mark({ children }: { children: React.ReactNode; color?: string; rotate?: number }) {
  let content = children
  if (isValidElement(content)) {
    const props = content.props as { style?: React.CSSProperties }
    if (props.style?.color) {
      content = cloneElement(content, { style: { ...props.style, color: undefined } } as object)
    }
  }
  return <>{content}</>
}
