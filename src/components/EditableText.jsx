function EditableText({ tag = 'div', className = '', children }) {
  const Tag = tag

  return (
    <Tag
      className={'editable ' + className}
      contentEditable
      suppressContentEditableWarning
    >
      {children}
    </Tag>
  )
}

export default EditableText
