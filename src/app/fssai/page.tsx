import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "FSSAI Registration | Indian Eats",
  description: "Food business registration details for Indian Eats, Idukki, Kerala.",
};

export default function RegistrationPage() {
  const details = [
    ["Food business operator", business.operator],
    ["Kind of business", business.businessType],
    ["Business premises", business.premises],
    ["Issuing authority", business.authority],
    ["Place of issue", business.place],
    ["Certificate type", business.certificateType],
    ["Issued on", business.issuedOn],
    ["Fee paid up to", business.feePaidUpTo],
  ];
  return <main className="container registration-page">
    <Link href="/" className="section-tag">← Back to Indian Eats</Link>
    <header><span className="section-tag">Our business details</span><h1 className="section-title">FSSAI registration</h1><p>Food business registration information for Indian Eats, Idukki, Kerala.</p></header>
    <section className="registration-certificate" aria-label="Registration summary">
      <div className="registration-certificate-heading"><span>Food Safety and Standards Authority of India</span><h2>Registration Certificate</h2><p>Under the Food Safety and Standards Act, 2006</p></div>
      <div className="registration-id"><span>Registration number</span><strong>{business.registrationNumber}</strong></div>
      <dl>{details.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>
    <section className="registration-explanation"><h2>About these details</h2><p>This summary is transcribed from the registration certificate supplied by Indian Eats. The date above is recorded as “Fee paid up to” on the certificate. It is not a live confirmation of registration status.</p><p>This is a food business registration, not a product quality award or an organic certification.</p></section>
    <section className="registration-verification"><div><h2>Check with the official source</h2><p>Visit the FSSAI FoSCoS portal and use registration number <strong>{business.registrationNumber}</strong> to look up the business.</p></div><a className="btn-primary" href={business.verificationUrl} target="_blank" rel="noopener noreferrer">Open FSSAI FoSCoS ↗</a></section>
    <Link href="/#products" className="store-text-link">Explore our products →</Link>
  </main>;
}
