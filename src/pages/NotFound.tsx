import { Link } from 'react-router-dom'
import { PageIntro, primaryButton, secondaryButton } from '../components/ui'

export default function NotFound() {
  return (
    <PageIntro label="Page not found" title="This page does not exist.">
      <p>The link may be old or mistyped. Go back to the homepage, or tell us what you were looking for.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className={primaryButton}>
          Go to the homepage
        </Link>
        <Link to="/contact" className={secondaryButton}>
          Contact us
        </Link>
      </div>
    </PageIntro>
  )
}
