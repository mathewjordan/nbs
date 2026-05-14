import PageHeader from '../components/PageHeader'
import './ComingSoon.css'

export default function ComingSoon({ title, skill }) {
  return (
    <div>
      <PageHeader skill={skill} title={title} />
      <div className="coming-soon">
        <div className="coming-soon__box">
          <p className="coming-soon__label">Skill in progress</p>
          <p>This section will be populated as <code>{skill}</code> is authored.</p>
        </div>
      </div>
    </div>
  )
}
