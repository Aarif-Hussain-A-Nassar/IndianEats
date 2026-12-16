import Link from "next/link";
import { business } from "@/lib/business";

export default function RegistrationNotice({ compact = false }: { compact?: boolean }) {
  return <aside className={`registration-notice${compact ? " registration-notice-compact" : ""}`} aria-label="FSSAI registration">
    <div><span className="registration-label">FSSAI registration</span><p className="registration-number">{business.registrationNumber}</p>{!compact && <p className="registration-caption">{business.name} · Wholesaler & retailer · Idukki, Kerala</p>}</div>
    <Link href="/fssai" className="registration-link">View registration details ↗</Link>
  </aside>;
}
