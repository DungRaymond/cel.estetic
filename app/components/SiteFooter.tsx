import Image from "next/image";
import Link from "next/link";
import { COMPANY, FOOTER_COLUMNS, footerCompanyDetails } from "@/app/data/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div>
          <Image src="/gaia_logo_black.svg" alt="GAIA Cosmeceuticals" width={150} height={146} sizes="150px" style={{ height: "auto", maxWidth: "100%" }} />
          <p style={{ fontSize: 14, fontWeight: 900, margin: "18px 0 4px" }}>{COMPANY.legalName}</p>
          <div style={{ color: "#7F7F7F", fontSize: 13, lineHeight: 1.8 }}>
            {footerCompanyDetails.map((detail) => <p key={detail} style={{ margin: 0 }}>{detail}</p>)}
          </div>
          <div style={{ alignItems: "center", display: "flex", flexWrap: "wrap", gap: 14, marginTop: 20 }}>
            {/* <Image src="/bocongthuong.png" alt="Đã đăng ký Bộ Công Thương" width={170} height={52} sizes="170px" style={{ height: "auto", maxWidth: "100%" }} /> */}
            <a href={`tel:${COMPANY.phone}`} className="footer-contact-link">Gọi tư vấn</a>
          </div>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 style={{ color: "#111", fontSize: 15, fontWeight: 900, margin: "0 0 18px" }}>{column.title}</h2>
            <nav aria-label={column.title}>
              {column.links.map((link) => (
                <Link key={`${column.title}-${link.label}`} href={link.href} style={{ color: "#7F7F7F", display: "block", fontSize: 13, lineHeight: 1.55, marginBottom: 12, textDecoration: "none" }}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid #EAEAEA", color: "#777", fontSize: 12, margin: "0 auto", maxWidth: 1240, padding: "18px 20px", textAlign: "center" }}>
        © 2026 Celestetic Vietnam · Phân phối bởi {COMPANY.brandName}
      </div>
    </footer>
  );
}
