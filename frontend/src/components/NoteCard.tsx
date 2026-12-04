interface NoteCardProps {
  title: string
  content: string
  onEdit: () => void
  onDelete: () => void
}

function NoteCard({ title, content, onEdit, onDelete }: NoteCardProps) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{content}</p>
      <button onClick={onEdit}>Edit</button>
      <button onClick={onDelete}>Delete</button>
    </div>
  )
}

export default NoteCard
