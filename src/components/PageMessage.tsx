import { Link } from 'react-router-dom'

type Props = { heading: string; description: string; to: string; action: string }

export function PageMessage({ heading, description, to, action }: Props) {
  return (
    <section className="empty-state">
      <h1>{heading}</h1>
      <p>{description}</p>
      <Link className="button" to={to}>{action}</Link>
    </section>
  )
}
