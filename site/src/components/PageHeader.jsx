import './PageHeader.css'

export default function PageHeader({ title, description, skill }) {
  return (
    <div className="page-header">
      {skill && <span className="page-header__skill">{skill}</span>}
      <h1 className="page-header__title">{title}</h1>
      {description && <p className="page-header__description">{description}</p>}
    </div>
  )
}
