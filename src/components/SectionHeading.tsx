import { Link } from 'react-router-dom'

type Props = { title: string; description?: string; link?: string; linkLabel?: string }

export default function SectionHeading({ title, description, link, linkLabel = 'Ver tudo' }: Props) {
  return <div className="section-heading">
    <h2>{title}</h2>
    {description && <p>{description}</p>}
    {link && <Link className="text-link" to={link}>{linkLabel}</Link>}
  </div>
}
