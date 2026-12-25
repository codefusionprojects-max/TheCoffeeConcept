import { useEffect, useState } from "react"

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
      role="status"
      aria-label="Loading The Coffee Concept"
    >
      <div className="page-loader__content">
        <div className="page-loader__mark">
          <span className="page-loader__ring" aria-hidden="true" />
          <img src="/cafe/logo.png" alt="" className="page-loader__logo" />
        </div>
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
