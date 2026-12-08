export default function TechList({ items = [], label = 'Built with' }) {
  if (items.length === 0) return null

  return (
    <ul className="tech-list" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
