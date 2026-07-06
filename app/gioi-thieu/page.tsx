"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import HamburgerDrawer from "@/app/components/HamburgerDrawer";

const BRAND_COLOR = "#72383D";
const BRAND_ORANGE = "#EFE9E1";

// ─── Wave Divider SVG ───────────────────────────────────────────────
function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      style={{
        width: "100%",
        lineHeight: 0,
        transform: flip ? "scaleY(-1)" : "none",
        margin: "0",
      }}
    >
      <svg
        viewBox="0 0 390 28"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", display: "block" }}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={BRAND_COLOR} />
            <stop offset="100%" stopColor={BRAND_ORANGE} />
          </linearGradient>
        </defs>
        <path
          d="M0,14 C65,28 130,0 195,14 C260,28 325,0 390,14 L390,28 L0,28 Z"
          fill="url(#waveGrad)"
        />
      </svg>
    </div>
  );
}

// ─── Criterion Card ──────────────────────────────────────────────────
function CriterionCard({
  icon,
  text,
  delay,
}: {
  icon: string;
  text: string;
  delay: number;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 14,
        padding: "18px 16px",
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        boxShadow: "0 2px 12px rgba(114,56,61,0.07)",
        border: "1px solid #EFE9E1",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}
    >
      <span style={{ fontSize: 22, lineHeight: 1 }}>{icon}</span>
      <p
        style={{
          margin: 0,
          fontSize: 13.5,
          lineHeight: 1.6,
          color: "#333",
          fontFamily: "var(--font-nunito), sans-serif",
        }}
      >
        {text}
      </p>
    </div>
  );
}

// ─── Vision / Mission Row ────────────────────────────────────────────
function VisionMissionCard({
  label,
  icon,
  text,
}: {
  label: string;
  icon: string;
  text: string;
}) {
  return (
    <div
      style={{
        flex: 1,
        background: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.18)",
        borderRadius: 16,
        padding: "22px 18px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 12,
        }}
      >
        <span style={{ fontSize: 20 }}>{icon}</span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
            color: BRAND_ORANGE,
            textTransform: "uppercase",
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          {label}
        </span>
      </div>
      <p
        style={{
          margin: 0,
          fontSize: 14,
          lineHeight: 1.7,
          color: "rgba(255,255,255,0.88)",
          fontFamily: "var(--font-nunito), sans-serif",
        }}
      >
        {text}
      </p>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────
export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const criteria = [
    { icon: "🌍", text: "Hiệu quả đã được kiểm chứng trên toàn cầu" },
    { icon: "🏅", text: "Chất lượng đạt chứng nhận từ các tổ chức uy tín quốc tế" },
    { icon: "🔬", text: "Ứng dụng công nghệ khoa học tiên tiến trong điều trị da" },
    { icon: "🌿", text: "An toàn, lành tính và phù hợp với làn da người Việt" },
  ];

  return (
    <div style={{ width: "100%", background: "#fafafa", overflowX: "hidden" }}>
      <HamburgerDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeLabel="GIỚI THIỆU"
        overlayZIndex={40}
        drawerZIndex={50}
      />

      {/* ── Topbar ── */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          background: BRAND_COLOR,
          padding: "14px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Header
          onToggleMenu={() => setMenuOpen(true)}
          lineColor="#fff"
          textColor="#fff"
          right={
            <svg
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12 C5 9 11.5 7 13 7 C14.5 7 21 9 21 12"
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M10.5 11.5 C10.5 8.5 11.5 7 13 7 C14.5 7 15.5 8.5 15.5 11.5"
                stroke="white"
                strokeWidth="1.4"
                fill="none"
              />
              <path
                d="M3.5 12 L5 24 L21 24 L22.5 12 Z"
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
              <line
                x1="3.5"
                y1="19.5"
                x2="22.5"
                y2="19.5"
                stroke="white"
                strokeWidth="1"
                strokeOpacity="0.3"
              />
              <circle cx="13" cy="21.5" r="1.1" fill="white" fillOpacity="0.35" />
            </svg>
          }
        />
      </header>

      {/* ── Breadcrumb ── */}
      <div
        style={{
          padding: "10px 16px",
          fontSize: 12,
          color: "#888",
          fontFamily: "var(--font-nunito), sans-serif",
        }}
      >
        <Link href="/" style={{ color: "#888", textDecoration: "none" }}>
          Trang chủ
        </Link>
        {" › "}
        <span style={{ color: BRAND_COLOR, fontWeight: 600 }}>Về chúng tôi</span>
      </div>

      {/* ══════════════════════════════════════════════
          HERO – GAIA
      ══════════════════════════════════════════════ */}
      <section
        style={{
          background: `linear-gradient(160deg, #EFE9E1 0%, #fff 100%)`,
          padding: "48px 24px 0",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circle bg */}
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${BRAND_ORANGE}18, transparent 70%)`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: -40,
            width: 160,
            height: 160,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${BRAND_COLOR}12, transparent 70%)`,
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
            position: "relative",
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: "inline-block",
              background: `linear-gradient(90deg, ${BRAND_COLOR}, ${BRAND_ORANGE})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 3,
              textTransform: "uppercase",
              marginBottom: 10,
              fontFamily: "var(--font-nunito), sans-serif",
            }}
          >
            Nhà phân phối độc quyền
          </div>

          {/* GAIA wordmark */}
          <h1
            style={{
              margin: "0 0 6px",
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: -2,
              lineHeight: 1,
              fontFamily: "var(--font-nunito), sans-serif",
              background: `linear-gradient(135deg, ${BRAND_COLOR} 0%, ${BRAND_ORANGE} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            GAIA
          </h1>

          <p
            style={{
              margin: "0 0 36px",
              fontSize: 14,
              color: "#666",
              lineHeight: 1.6,
              fontFamily: "var(--font-nunito), sans-serif",
              maxWidth: 300,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Nâng tầm vẻ đẹp và sức khỏe làn da Việt
          </p>
        </div>
      </section>

      <WaveDivider />

      {/* ══════════════════════════════════════════════
          SỨ MỆNH & TẦM NHÌN GAIA
      ══════════════════════════════════════════════ */}
      <section
        style={{
          background: BRAND_COLOR,
          padding: "40px 20px 48px",
          color: "#fff",
        }}
      >
        <div
          style={{
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: 2.5,
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.6)",
            marginBottom: 6,
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          Sứ mệnh &amp; Tầm nhìn
        </div>
        <h2
          style={{
            margin: "0 0 20px",
            fontSize: 22,
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.3,
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          Thương hiệu dẫn đầu về dược mỹ phẩm tại Việt Nam
        </h2>
        <p
          style={{
            margin: "0 0 32px",
            fontSize: 14,
            lineHeight: 1.8,
            color: "rgba(255,255,255,0.88)",
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          Mang trong mình sứ mệnh nâng tầm vẻ đẹp và sức khỏe làn da Việt. Chúng tôi
          hướng tới việc trở thành thương hiệu dẫn đầu, uy tín về chất lượng bền vững và
          xây dựng niềm tin thông qua các sản phẩm dược mỹ phẩm an toàn, chất lượng cao.
          Gaia chính thức ra đời trở thành một thương hiệu uy tín phân phối độc quyền
          Celestetic tại thị trường Việt Nam.
        </p>

        {/* 4 criteria */}
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            color: BRAND_ORANGE,
            marginBottom: 14,
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          4 Tiêu chí tuyển chọn thương hiệu
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {criteria.map((c, i) => (
            <CriterionCard key={i} icon={c.icon} text={c.text} delay={i * 120} />
          ))}
        </div>
      </section>

      <WaveDivider flip />

      {/* ══════════════════════════════════════════════
          CELESTETIC SECTION
      ══════════════════════════════════════════════ */}
      <section style={{ background: "#fff", padding: "48px 20px 0" }}>
        {/* Brand badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#EFE9E1",
            border: `1px solid ${BRAND_COLOR}30`,
            borderRadius: 24,
            padding: "6px 14px",
            marginBottom: 18,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${BRAND_COLOR}, ${BRAND_ORANGE})`,
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: BRAND_COLOR,
              fontFamily: "var(--font-nunito), sans-serif",
            }}
          >
            Thương hiệu flagship
          </span>
        </div>

        <h2
          style={{
            margin: "0 0 6px",
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: -0.5,
            color: "#1a1a1a",
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          CELESTETIC
        </h2>
        <div
          style={{
            fontSize: 12,
            color: "#888",
            marginBottom: 18,
            fontFamily: "var(--font-nunito), sans-serif",
            fontStyle: "italic",
          }}
        >
          Dược mỹ phẩm cao cấp · Xuất xứ Bỉ
        </div>

        {/* Thin gradient rule */}
        <div
          style={{
            height: 2,
            borderRadius: 2,
            background: `linear-gradient(90deg, ${BRAND_COLOR}, ${BRAND_ORANGE}, transparent)`,
            marginBottom: 20,
          }}
        />

        <p
          style={{
            margin: "0 0 32px",
            fontSize: 14,
            lineHeight: 1.8,
            color: "#444",
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          CELESTETIC Việt Nam là thương hiệu dược mỹ phẩm cao cấp đến từ Bỉ. Chúng tôi
          cam kết cung cấp các giải pháp chăm sóc da chuyên sâu với các hoạt chất tiên
          tiến đạt tiêu chuẩn an toàn quốc tế, đồng thời cá nhân hóa theo từng tình
          trạng da. CELESTETIC Việt Nam đồng hành cùng bác sĩ và đối tác nhằm mang lại
          hiệu quả điều trị tối ưu và bền vững.
        </p>
      </section>

      {/* Vision & Mission cards */}
      <section
        style={{
          background: "#1a1a1a",
          padding: "36px 20px 48px",
        }}
      >
        <div
          style={{
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: 2.5,
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.4)",
            marginBottom: 18,
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          CELESTETIC — Định hướng
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <VisionMissionCard
            icon="🔭"
            label="Tầm nhìn"
            text="Trở thành thương hiệu dược mỹ phẩm cao cấp hàng đầu tại Việt Nam, tiên phong mang đến các giải pháp chăm sóc da chuyên sâu đạt chuẩn quốc tế, giúp nâng tầm chất lượng làn da và sự tự tin cho khách hàng."
          />
          <VisionMissionCard
            icon="💡"
            label="Sứ mệnh"
            text="Mang đến sự chăm sóc vượt trội, bắt nguồn từ khoa học — được chứng minh bằng kết quả với sự minh bạch tuyệt đối."
          />
        </div>
      </section>

      {/* ── CTA strip ── */}
      <section
        style={{
          background: `linear-gradient(90deg, ${BRAND_COLOR}, ${BRAND_ORANGE})`,
          padding: "28px 20px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: "0 0 16px",
            fontSize: 15,
            fontWeight: 700,
            color: "#fff",
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          Trải nghiệm sản phẩm ngay hôm nay
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          <Link
            href="/san-pham"
            style={{
              display: "inline-block",
              background: "#fff",
              color: BRAND_COLOR,
              fontWeight: 800,
              fontSize: 13,
              padding: "12px 24px",
              borderRadius: 28,
              textDecoration: "none",
              letterSpacing: 0.5,
              fontFamily: "var(--font-nunito), sans-serif",
            }}
          >
            XEM SẢN PHẨM
          </Link>
          <a
            href="/lien-he"
            style={{
              display: "inline-block",
              background: "rgba(255,255,255,0.15)",
              color: "#fff",
              fontWeight: 700,
              fontSize: 13,
              padding: "12px 24px",
              borderRadius: 28,
              textDecoration: "none",
              border: "1.5px solid rgba(255,255,255,0.5)",
              letterSpacing: 0.5,
              fontFamily: "var(--font-nunito), sans-serif",
            }}
          >
            LIÊN HỆ
          </a>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: "#1a1a1a", padding: "40px 20px 24px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              border: "2px solid #fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 900,
                color: BRAND_COLOR,
                fontFamily: "var(--font-nunito), sans-serif",
              }}
            >
              cel.
            </span>
          </div>
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "#fff",
                fontFamily: "var(--font-nunito), sans-serif",
              }}
            >
              GAIA COSMECEUTICALS
            </div>
            <div
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.5)",
                fontFamily: "var(--font-nunito), sans-serif",
              }}
            >
              EXCLUSIVE DISTRIBUTOR
            </div>
          </div>
        </div>

        <div
          style={{
            fontSize: 12,
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.9,
            marginBottom: 24,
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        >
          <div>📍 Lô TT16-11, KĐT Văn Phú, P. Phú La, Q. Hà Đông, TP Hà Nội</div>
          <div>
            📞{" "}
            <span style={{ color: BRAND_COLOR, fontWeight: 700 }}>
              0932471988
            </span>
          </div>
          <div>✉️ info@gaiacosmetics.vn</div>
        </div>

        <div
          style={{
            textAlign: "center",
            fontSize: 11,
            color: "rgba(255,255,255,0.3)",
            fontFamily: "var(--font-nunito), sans-serif",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 20,
          }}
        >
          © 2026 CEL • By GAIA Cosmeceuticals
        </div>
      </footer>
    </div>
  );
}
