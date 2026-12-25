import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

export default function PageLoader({ onComplete }) {
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    let exitTimer
    const minimumDisplayTimer = window.setTimeout(() => {
      setExiting(true)
      exitTimer = window.setTimeout(onComplete, 650)
    }, 1200)

    return () => {
      window.clearTimeout(minimumDisplayTimer)
      window.clearTimeout(exitTimer)
    }
  }, [onComplete])

  return (
    <div
      className={`page-loader ${exiting ? "page-loader--exiting" : ""}`}
    >
      <output className="sr-only">Loading The Coffee Concept</output>
      <div className="page-loader__content">
        <Link
          to="/"
          onClick={onComplete}
          aria-label="Go to The Coffee Concept home page"
          className="page-loader__mark"
        >
          <span className="page-loader__ring" aria-hidden="true" />
          <img src="/cafe/logo.png" alt="" className="page-loader__logo" />
        </Link>
        <div className="page-loader__wordmark">
          <span>The Coffee</span>
          <strong>Concept.</strong>
        </div>
        <div className="page-loader__progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  )
}
