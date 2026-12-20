import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
type Props = { index: string; kicker: string; title: string; description?: string; link?: string; linkLabel?: string }
export default function SectionHeading({index,kicker,title,description,link,linkLabel='Ver tudo'}:Props) {
  return <div className="section-heading">
    <div className="section-index">{index} <span>—</span> {kicker}</div>
    <div className="section-heading-main"><h2>{title}</h2>{description && <p>{description}</p>}{link && <Link className="text-link" to={link}>{linkLabel}<ArrowRight size={16}/></Link>}</div>
  </div>
}
