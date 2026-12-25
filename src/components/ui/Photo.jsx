import { useState } from "react"
import Icon from "@/components/ui/Icon"

export default function Photo({ file, alt, className = "", priority = false, loading }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-espresso ${className}`}>
      {failed ? (
        <span className="absolute inset-0 grid place-content-center gap-3 p-4 text-center text-sm text-cream">
          <Icon name="cup" className="mx-auto" />
          Image unavailable
        </span>
      ) : (
        <img
          src={`/cafe/${file}`}
          alt={alt}
          loading={loading ?? (priority ? "eager" : "lazy")}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          draggable="false"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover [object-position:var(--photo-position,center)]"
        />
      )}
    </div>
  )
}
