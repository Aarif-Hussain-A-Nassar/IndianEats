import Link from "next/link";
import Image from "next/image";
import { business } from "@/lib/business";

export default function RegistrationNotice({ compact = false }: { compact?: boolean }) {
  return <aside className={`registration-notice${compact ? " registration-notice-compact" : ""}`} aria-label="FSSAI registration">
    <div className="registration-identity">
      {!compact && <div className="registration-logo-panel"><Image src="/images/fssai-logo.png" alt="Food Safety and Standards Authority of India (FSSAI)" width={300} height={148} className="registration-logo" /></div>}
      <div className="registration-details"><span className="registration-label">FSSAI registration number</span><p className="registration-number">{business.registrationNumber}</p>{!compact && <p className="registration-caption">{business.name} · Wholesaler & retailer<br />Idukki, Kerala</p>}</div>
    </div>
    <Link href="/fssai" className="registration-link">View registration details ↗</Link>
  </aside>;
}
