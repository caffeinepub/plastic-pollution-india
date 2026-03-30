import {
  ArrowDown,
  Building2,
  CheckCircle,
  Droplets,
  Globe,
  Leaf,
  Loader2,
  MapPin,
  Navigation2,
  Radio,
  Recycle,
  RefreshCw,
  ShoppingBag,
  Trophy,
  Waves,
  Wheat,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// ===== DATA =====
const yearlyData = [
  { year: "2015", waste: 9.4 },
  { year: "2016", waste: 9.8 },
  { year: "2017", waste: 10.3 },
  { year: "2018", waste: 11.2 },
  { year: "2019", waste: 12.1 },
  { year: "2020", waste: 11.8 },
  { year: "2021", waste: 12.4 },
  { year: "2022", waste: 13.2 },
  { year: "2023", waste: 13.8 },
  { year: "2024", waste: 14.3 },
];

const stateData = [
  { name: "Maharashtra", value: 1420000 },
  { name: "Uttar Pradesh", value: 1280000 },
  { name: "Tamil Nadu", value: 980000 },
  { name: "Gujarat", value: 870000 },
  { name: "West Bengal", value: 760000 },
  { name: "Karnataka", value: 690000 },
  { name: "Rajasthan", value: 580000 },
  { name: "Others", value: 7420000 },
];

const wasteTypeData = [
  { name: "Single-Use Plastic", value: 43 },
  { name: "Packaging", value: 27 },
  { name: "Industrial", value: 15 },
  { name: "Agricultural", value: 9 },
  { name: "Others", value: 6 },
];

const managementData = [
  { name: "Open Dumped", value: 35 },
  { name: "Landfilled", value: 40 },
  { name: "Recycled", value: 20 },
  { name: "Incinerated", value: 5 },
];

const STATE_COLORS = [
  "#1FA39A",
  "#F28B6B",
  "#4DD9D0",
  "#F5A882",
  "#6EC6BF",
  "#FFD166",
  "#A8DADC",
  "#457B9D",
];
const TYPE_COLORS = ["#F28B6B", "#1FA39A", "#FFD166", "#4DD9D0", "#A8DADC"];
const MGMT_COLORS = ["#e63946", "#457B9D", "#2ECC71", "#F28B6B"];

// ===== POLLUTION TYPES =====
type PollutionStatus =
  | "Good"
  | "Moderate"
  | "Unhealthy"
  | "Very Unhealthy"
  | "Hazardous";

interface CityPollution {
  city: string;
  region: string;
  aqi: number;
  microplastic: number;
  harmfulScore: number;
}

const BASE_POLLUTION: CityPollution[] = [
  {
    city: "Delhi",
    region: "North India",
    aqi: 312,
    microplastic: 428,
    harmfulScore: 385,
  },
  {
    city: "Kolkata",
    region: "East India",
    aqi: 228,
    microplastic: 356,
    harmfulScore: 298,
  },
  {
    city: "Mumbai",
    region: "West India",
    aqi: 148,
    microplastic: 289,
    harmfulScore: 212,
  },
  {
    city: "Ahmedabad",
    region: "West India",
    aqi: 172,
    microplastic: 310,
    harmfulScore: 245,
  },
  {
    city: "Hyderabad",
    region: "South India",
    aqi: 134,
    microplastic: 198,
    harmfulScore: 167,
  },
  {
    city: "Chennai",
    region: "South India",
    aqi: 118,
    microplastic: 176,
    harmfulScore: 148,
  },
  {
    city: "Bengaluru",
    region: "South India",
    aqi: 96,
    microplastic: 142,
    harmfulScore: 119,
  },
  {
    city: "Jaipur",
    region: "North India",
    aqi: 158,
    microplastic: 267,
    harmfulScore: 213,
  },
  {
    city: "Pune",
    region: "West India",
    aqi: 84,
    microplastic: 128,
    harmfulScore: 106,
  },
  {
    city: "Bhopal",
    region: "Central India",
    aqi: 112,
    microplastic: 187,
    harmfulScore: 149,
  },
];

function getPollutionStatus(aqi: number): {
  status: PollutionStatus;
  color: string;
  bg: string;
} {
  if (aqi <= 50)
    return { status: "Good", color: "#00ff88", bg: "rgba(0,255,136,0.08)" };
  if (aqi <= 100)
    return {
      status: "Moderate",
      color: "#FFD166",
      bg: "rgba(255,209,102,0.08)",
    };
  if (aqi <= 150)
    return {
      status: "Unhealthy",
      color: "#F28B6B",
      bg: "rgba(242,139,107,0.08)",
    };
  if (aqi <= 200)
    return {
      status: "Very Unhealthy",
      color: "#e63946",
      bg: "rgba(230,57,70,0.08)",
    };
  return { status: "Hazardous", color: "#bf4fff", bg: "rgba(191,79,255,0.08)" };
}

// ===== HOOKS =====
function useCounter(end: number, duration: number, started: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, started]);
  return count;
}

function useTypewriter(text: string, speed: number, started: boolean) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!started) return;
    setDisplayed("");
    setDone(false);
    let i = 0;
    const id = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(id);
        setDone(true);
      }
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, started]);
  return { displayed, done };
}

function useLivePollution() {
  const [data, setData] = useState<CityPollution[]>(BASE_POLLUTION);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setData((prev) =>
        prev.map((city) => ({
          ...city,
          aqi: Math.max(
            10,
            Math.min(500, city.aqi + Math.floor((Math.random() - 0.5) * 20)),
          ),
          microplastic: Math.max(
            10,
            Math.min(
              500,
              city.microplastic + Math.floor((Math.random() - 0.5) * 15),
            ),
          ),
          harmfulScore: Math.max(
            10,
            Math.min(
              500,
              city.harmfulScore + Math.floor((Math.random() - 0.5) * 18),
            ),
          ),
        })),
      );
      setLastUpdated(new Date());
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return { data, lastUpdated, loading };
}

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.08 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function useParallax() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const handler = () => setOffset(window.scrollY * 0.45);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return offset;
}

function useNavScroll() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrolled;
}

// ===== SMALL COMPONENTS =====
function StatCounter({
  end,
  suffix,
  label,
  started,
}: { end: number; suffix: string; label: string; started: boolean }) {
  const count = useCounter(end, 2000, started);
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-display font-bold text-gradient-teal">
        {count.toLocaleString()}
        {suffix}
      </div>
      <div className="text-sm mt-2" style={{ color: "#9FB4BA" }}>
        {label}
      </div>
    </div>
  );
}

function ParticleField() {
  const particles = Array.from({ length: 22 }, (_, i) => i);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((i) => {
        const isBottle = i % 4 === 0;
        const isBag = i % 4 === 1;
        const size = 6 + (i % 5) * 2.4;
        return (
          <div
            key={i}
            style={
              {
                position: "absolute",
                width: `${size}px`,
                height: isBottle ? `${size * 2.2}px` : `${size}px`,
                left: `${(i * 4.5 + (i % 3) * 2) % 100}%`,
                background: isBottle
                  ? "rgba(77,217,208,0.22)"
                  : isBag
                    ? "rgba(242,139,107,0.18)"
                    : "rgba(255,255,255,0.1)",
                borderRadius: isBottle
                  ? "3px 3px 6px 6px"
                  : isBag
                    ? "2px"
                    : "50%",
                border: isBottle ? "1px solid rgba(77,217,208,0.35)" : "none",
                animation: `float3d ${9 + (i % 7)}s linear infinite`,
                animationDelay: `${(i * 0.7) % 9}s`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "rgba(4,30,42,0.95)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(0,255,204,0.2)",
          borderRadius: "12px",
          padding: "10px 16px",
          color: "#F2F6F7",
          fontSize: "13px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        <div style={{ color: "#1FA39A", fontWeight: 700 }}>
          {payload[0].name}
        </div>
        <div>{payload[0].value?.toLocaleString()}</div>
      </div>
    );
  }
  return null;
};

const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "rgba(4,30,42,0.95)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(0,255,204,0.2)",
          borderRadius: "12px",
          padding: "10px 16px",
          color: "#F2F6F7",
          fontSize: "13px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        <div style={{ color: "#9FB4BA", fontSize: "11px" }}>{label}</div>
        <div style={{ color: "#1FA39A", fontWeight: 700 }}>
          {payload[0].value} M Tons
        </div>
      </div>
    );
  }
  return null;
};

// ===== CIRCULAR PROGRESS RING =====
function PollutionRing({ value, color }: { value: number; color: string }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / 500, 1);
  const dashOffset = circ * (1 - pct);
  return (
    <svg
      width="72"
      height="72"
      aria-hidden="true"
      style={{ transform: "rotate(-90deg)" }}
    >
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth="5"
      />
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={dashOffset}
        style={{
          transition: "stroke-dashoffset 1.2s ease, stroke 0.8s ease",
          filter: `drop-shadow(0 0 6px ${color}88)`,
        }}
      />
      <text
        x="36"
        y="36"
        textAnchor="middle"
        dominantBaseline="central"
        style={{
          fill: color,
          fontSize: "11px",
          fontWeight: 700,
          transform: "rotate(90deg)",
          transformOrigin: "36px 36px",
        }}
      >
        {Math.round(pct * 100)}%
      </text>
    </svg>
  );
}

// ===== CITY POLLUTION CARD =====
function CityPollutionCard({
  city,
  index,
  loading,
}: { city: CityPollution; index: number; loading: boolean }) {
  const { status, color, bg } = getPollutionStatus(city.aqi);
  const isHazardous = city.aqi > 200;
  const isVeryUnhealthy = city.aqi > 150;
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top - rect.height / 2) / rect.height) * 6;
    const y = (-(e.clientX - rect.left - rect.width / 2) / rect.width) * 6;
    setTilt({ x, y });
  }, []);

  const handleMouseLeave = useCallback(() => setTilt({ x: 0, y: 0 }), []);

  if (loading) {
    return (
      <div className="glass-card p-5">
        <div className="animate-shimmer rounded-lg h-6 w-24 mb-3" />
        <div className="animate-shimmer rounded h-10 w-16 mb-2" />
        <div className="animate-shimmer rounded h-4 w-full mb-2" />
        <div className="animate-shimmer rounded h-4 w-3/4" />
      </div>
    );
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-card p-5 relative overflow-hidden"
      style={{
        background: bg,
        borderColor: `${color}33`,
        transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease, box-shadow 0.3s ease",
        boxShadow: isHazardous
          ? `0 4px 24px ${color}44, 0 0 40px ${color}22`
          : "0 4px 16px rgba(0,0,0,0.3)",
        animationDelay: `${index * 0.08}s`,
      }}
    >
      {(isHazardous || isVeryUnhealthy) && (
        <div
          className="absolute top-3 right-3"
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: color,
            animation: "live-pulse 1.2s ease-in-out infinite",
            boxShadow: `0 0 12px ${color}`,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          bottom: "-20px",
          right: "-20px",
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${color}15 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div className="flex items-start justify-between mb-3">
        <div>
          <div
            className="font-display font-bold text-base"
            style={{ color: "#F2F6F7" }}
          >
            {city.city}
          </div>
          <div
            className="flex items-center gap-1 mt-0.5"
            style={{ color: "#9FB4BA", fontSize: "11px" }}
          >
            <MapPin size={10} />
            {city.region}
          </div>
        </div>
        <span
          className="px-2 py-1 rounded-full font-bold"
          style={{
            background: `${color}22`,
            color,
            border: `1px solid ${color}44`,
            fontSize: "10px",
          }}
        >
          {status}
        </span>
      </div>

      <div className="flex items-center gap-4 mb-3">
        <PollutionRing value={city.aqi} color={color} />
        <div>
          <div
            style={{
              color,
              fontSize: "28px",
              fontWeight: 900,
              lineHeight: 1,
              fontFamily: "Bricolage Grotesque, sans-serif",
            }}
          >
            {city.aqi}
          </div>
          <div style={{ color: "#9FB4BA", fontSize: "10px" }}>AQI Level</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div
          className="rounded-xl p-2 text-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div style={{ color: "#4DD9D0", fontSize: "15px", fontWeight: 700 }}>
            {city.microplastic}
          </div>
          <div style={{ color: "#9FB4BA", fontSize: "9px" }}>
            Microplastic Idx
          </div>
        </div>
        <div
          className="rounded-xl p-2 text-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div style={{ color: "#F28B6B", fontSize: "15px", fontWeight: 700 }}>
            {city.harmfulScore}
          </div>
          <div style={{ color: "#9FB4BA", fontSize: "9px" }}>Harmful Score</div>
        </div>
      </div>
    </div>
  );
}

// ===== SECTION WRAPPER =====
function Section({
  id,
  children,
  className = "",
}: { id: string; children: React.ReactNode; className?: string }) {
  const { ref, visible } = useScrollReveal();
  return (
    <section
      ref={ref}
      id={id}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </section>
  );
}

// ===== WAVE DIVIDER =====
function WaveDivider({
  flip = false,
  color = "rgba(6,43,58,0.6)",
}: { flip?: boolean; color?: string }) {
  return (
    <div
      style={{
        lineHeight: 0,
        transform: flip ? "scaleY(-1)" : undefined,
        overflow: "hidden",
      }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 60"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        style={{ height: "60px", width: "100%" }}
      >
        <path
          d="M0,30 C240,60 480,0 720,30 C960,60 1200,0 1440,30 L1440,60 L0,60 Z"
          fill={color}
        />
        <path
          d="M0,45 C360,15 720,60 1080,35 C1260,20 1380,50 1440,45 L1440,60 L0,60 Z"
          fill={color}
          opacity="0.6"
        />
      </svg>
    </div>
  );
}

// ===== LIVE POLLUTION TRACKER =====
function LivePollutionTracker() {
  const { data, lastUpdated, loading } = useLivePollution();
  const { ref, visible } = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState<PollutionStatus | "All">(
    "All",
  );

  const filtered =
    activeFilter === "All"
      ? data
      : data.filter((c) => getPollutionStatus(c.aqi).status === activeFilter);

  const filters: Array<PollutionStatus | "All"> = [
    "All",
    "Good",
    "Moderate",
    "Unhealthy",
    "Very Unhealthy",
    "Hazardous",
  ];
  const filterColors: Record<string, string> = {
    All: "#9FB4BA",
    Good: "#00ff88",
    Moderate: "#FFD166",
    Unhealthy: "#F28B6B",
    "Very Unhealthy": "#e63946",
    Hazardous: "#bf4fff",
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      id="tracker"
    >
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(4,15,24,0.98) 0%, rgba(8,22,36,0.99) 100%)",
          borderTop: "1px solid rgba(0,255,204,0.1)",
          borderBottom: "1px solid rgba(0,255,204,0.1)",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(0,255,136,0.08)",
                border: "1px solid rgba(0,255,136,0.3)",
                borderRadius: "50px",
                padding: "6px 16px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#00ff88",
                  animation: "live-pulse 1.5s ease-in-out infinite",
                  boxShadow: "0 0 8px #00ff88",
                }}
              />
              <span
                style={{
                  color: "#00ff88",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Live Data Stream
              </span>
            </div>

            <h2
              className="font-display font-bold"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                marginBottom: "12px",
                background:
                  "linear-gradient(135deg, #4DD9D0, #00ffcc, #1FA39A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Live Regional Pollution Monitor
            </h2>
            <p
              style={{
                color: "#9FB4BA",
                maxWidth: "600px",
                margin: "0 auto 8px",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
            >
              Real-time air quality, microplastic concentration, and harmful
              pollution levels across major Indian cities.
            </p>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "#9FB4BA",
                fontSize: "11px",
                marginBottom: "8px",
              }}
            >
              <Radio size={12} />
              Last updated: {lastUpdated.toLocaleTimeString()} · Auto-refreshes
              every 30s
            </div>
            <div
              style={{
                color: "#5A7A85",
                fontSize: "10px",
                letterSpacing: "0.05em",
                display: "block",
              }}
            >
              ⚠ Data simulated for educational purposes. Based on real baseline
              pollution indices.
            </div>
          </div>

          {/* Filter tabs */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: "32px",
            }}
          >
            {filters.map((f) => (
              <button
                type="button"
                key={f}
                onClick={() => setActiveFilter(f)}
                data-ocid="tracker.tab"
                style={{
                  padding: "6px 16px",
                  borderRadius: "50px",
                  fontSize: "12px",
                  fontWeight: 600,
                  border: `1px solid ${activeFilter === f ? filterColors[f] : "rgba(255,255,255,0.1)"}`,
                  background:
                    activeFilter === f
                      ? `${filterColors[f]}18`
                      : "rgba(255,255,255,0.04)",
                  color: activeFilter === f ? filterColors[f] : "#9FB4BA",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  boxShadow:
                    activeFilter === f
                      ? `0 0 16px ${filterColors[f]}33`
                      : "none",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* City cards grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "16px",
              marginBottom: "32px",
            }}
          >
            {filtered.map((city, i) => (
              <CityPollutionCard
                key={city.city}
                city={city}
                index={i}
                loading={loading}
              />
            ))}
            {filtered.length === 0 && (
              <div
                data-ocid="tracker.empty_state"
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "40px",
                  color: "#9FB4BA",
                  fontSize: "14px",
                }}
              >
                No cities match the selected filter.
              </div>
            )}
          </div>

          {/* Legend */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "12px",
              padding: "16px 24px",
              display: "flex",
              flexWrap: "wrap",
              gap: "16px",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <span
              style={{ color: "#9FB4BA", fontSize: "12px", marginRight: "8px" }}
            >
              AQI Scale:
            </span>
            {[
              { label: "Good (0–50)", color: "#00ff88" },
              { label: "Moderate (51–100)", color: "#FFD166" },
              { label: "Unhealthy (101–150)", color: "#F28B6B" },
              { label: "Very Unhealthy (151–200)", color: "#e63946" },
              { label: "Hazardous (201+)", color: "#bf4fff" },
            ].map((l) => (
              <div
                key={l.label}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: l.color,
                    boxShadow: `0 0 6px ${l.color}`,
                  }}
                />
                <span style={{ color: "#9FB4BA", fontSize: "11px" }}>
                  {l.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== MAIN APP =====

// ===== LIVE LOCATION TRACKER =====
const statePlasticData: Record<
  string,
  { rank: number; wasteKgPerDay: number; level: string; score: number }
> = {
  Maharashtra: { rank: 1, wasteKgPerDay: 5080, level: "Critical", score: 95 },
  Delhi: { rank: 2, wasteKgPerDay: 3490, level: "Critical", score: 92 },
  "Uttar Pradesh": {
    rank: 3,
    wasteKgPerDay: 3100,
    level: "Critical",
    score: 88,
  },
  Karnataka: { rank: 4, wasteKgPerDay: 2650, level: "High", score: 82 },
  "Tamil Nadu": { rank: 5, wasteKgPerDay: 2580, level: "High", score: 80 },
  "West Bengal": { rank: 6, wasteKgPerDay: 2430, level: "High", score: 77 },
  Gujarat: { rank: 7, wasteKgPerDay: 2200, level: "High", score: 74 },
  Rajasthan: { rank: 8, wasteKgPerDay: 1950, level: "Moderate", score: 68 },
  "Andhra Pradesh": {
    rank: 9,
    wasteKgPerDay: 1800,
    level: "Moderate",
    score: 65,
  },
  "Madhya Pradesh": {
    rank: 10,
    wasteKgPerDay: 1650,
    level: "Moderate",
    score: 60,
  },
  Kerala: { rank: 11, wasteKgPerDay: 1400, level: "Moderate", score: 55 },
  Telangana: { rank: 12, wasteKgPerDay: 1350, level: "Moderate", score: 53 },
  Punjab: { rank: 13, wasteKgPerDay: 1200, level: "Low", score: 45 },
  Haryana: { rank: 14, wasteKgPerDay: 1100, level: "Low", score: 42 },
  Bihar: { rank: 15, wasteKgPerDay: 980, level: "Low", score: 38 },
  Odisha: { rank: 16, wasteKgPerDay: 850, level: "Low", score: 34 },
  Assam: { rank: 17, wasteKgPerDay: 720, level: "Low", score: 28 },
  Jharkhand: { rank: 18, wasteKgPerDay: 680, level: "Low", score: 26 },
  Uttarakhand: { rank: 19, wasteKgPerDay: 520, level: "Low", score: 20 },
  "Himachal Pradesh": {
    rank: 20,
    wasteKgPerDay: 380,
    level: "Very Low",
    score: 15,
  },
  Sikkim: { rank: 21, wasteKgPerDay: 120, level: "Very Low", score: 5 },
  Goa: { rank: 22, wasteKgPerDay: 310, level: "Very Low", score: 12 },
  Meghalaya: { rank: 23, wasteKgPerDay: 290, level: "Very Low", score: 11 },
  Manipur: { rank: 24, wasteKgPerDay: 260, level: "Very Low", score: 10 },
  Nagaland: { rank: 25, wasteKgPerDay: 220, level: "Very Low", score: 9 },
  Tripura: { rank: 26, wasteKgPerDay: 200, level: "Very Low", score: 8 },
  Mizoram: { rank: 27, wasteKgPerDay: 180, level: "Very Low", score: 7 },
  "Arunachal Pradesh": {
    rank: 28,
    wasteKgPerDay: 160,
    level: "Very Low",
    score: 6,
  },
};

const indiaAverage = {
  rank: 0,
  wasteKgPerDay: 1450,
  level: "Moderate",
  score: 50,
};

function getAqiInfo(aqi: number): {
  label: string;
  color: string;
  advice: string;
  bg: string;
} {
  if (aqi <= 50)
    return {
      label: "Good",
      color: "#00e400",
      advice: "Air quality is excellent! Great day to be outside.",
      bg: "rgba(0,228,0,0.1)",
    };
  if (aqi <= 100)
    return {
      label: "Moderate",
      color: "#ffff00",
      advice:
        "Air quality is acceptable. Sensitive people should limit prolonged outdoor exertion.",
      bg: "rgba(255,255,0,0.08)",
    };
  if (aqi <= 150)
    return {
      label: "Unhealthy for Sensitive",
      color: "#ff7e00",
      advice:
        "Sensitive groups should reduce outdoor activity. Consider wearing a mask.",
      bg: "rgba(255,126,0,0.1)",
    };
  if (aqi <= 200)
    return {
      label: "Unhealthy",
      color: "#ff0000",
      advice:
        "Everyone should reduce prolonged outdoor exertion. Wear a mask outdoors.",
      bg: "rgba(255,0,0,0.1)",
    };
  if (aqi <= 300)
    return {
      label: "Very Unhealthy",
      color: "#8f3f97",
      advice:
        "Health alert! Avoid outdoor activities. Use air purifiers indoors.",
      bg: "rgba(143,63,151,0.12)",
    };
  return {
    label: "Hazardous",
    color: "#7e0023",
    advice: "Emergency health warning! Stay indoors. Seal windows and doors.",
    bg: "rgba(126,0,35,0.15)",
  };
}

function getPlasticLevelColor(level: string): string {
  const map: Record<string, string> = {
    Critical: "#ff3b3b",
    High: "#ff7e00",
    Moderate: "#FFD166",
    Low: "#4DD9D0",
    "Very Low": "#00ff88",
  };
  return map[level] ?? "#9FB4BA";
}

interface LocationResult {
  state: string;
  city: string;
  aqi: number;
  lat: number;
  lon: number;
}

function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function LiveLocationTracker() {
  const { ref, visible } = useScrollReveal();
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [isTracking, setIsTracking] = useState(false);
  const [result, setResult] = useState<LocationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [secondsAgo, setSecondsAgo] = useState(0);

  const watchIdRef = useRef<number | null>(null);
  const lastFetchedCoords = useRef<{ lat: number; lon: number } | null>(null);

  // Tick "seconds ago" counter
  useEffect(() => {
    if (!lastUpdated) return;
    const interval = setInterval(() => {
      setSecondsAgo(Math.floor((Date.now() - lastUpdated.getTime()) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [lastUpdated]);

  // Cleanup watch on unmount
  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  const fetchPollutionData = useCallback(async (lat: number, lon: number) => {
    try {
      const [geoRes, aqiRes] = await Promise.all([
        fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
          {
            headers: {
              "User-Agent": "PlasticFreeIndia/1.0",
              "Accept-Language": "en",
            },
          },
        ),
        fetch(`https://api.waqi.info/feed/geo:${lat};${lon}/?token=demo`),
      ]);
      const [geoData, aqiData] = await Promise.all([
        geoRes.json(),
        aqiRes.json(),
      ]);

      const state = geoData?.address?.state ?? "Unknown";
      const city =
        geoData?.address?.city ??
        geoData?.address?.town ??
        geoData?.address?.village ??
        "";
      const aqi = typeof aqiData?.data?.aqi === "number" ? aqiData.data.aqi : 0;

      setResult({ state, city, aqi, lat, lon });
      setLastUpdated(new Date());
      setSecondsAgo(0);
      lastFetchedCoords.current = { lat, lon };
      setStatus("success");
    } catch {
      setErrorMsg("Failed to fetch pollution data. Please try again.");
      setStatus("error");
    }
  }, []);

  const startTracking = useCallback(() => {
    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is not supported by your browser.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    setIsTracking(true);

    const id = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude: lat, longitude: lon } = pos.coords;
        const prev = lastFetchedCoords.current;
        // Throttle: only re-fetch if moved >500m or first fetch
        if (!prev || haversineDistance(prev.lat, prev.lon, lat, lon) > 500) {
          fetchPollutionData(lat, lon);
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMsg(
            "Location access denied. Please enable location permissions in your browser settings and try again.",
          );
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setErrorMsg(
            "Location unavailable. Please check your device's location settings.",
          );
        } else {
          setErrorMsg("Location request timed out. Please try again.");
        }
        setStatus("error");
        setIsTracking(false);
      },
      { timeout: 10000, enableHighAccuracy: true, maximumAge: 5000 },
    );

    watchIdRef.current = id;
  }, [fetchPollutionData]);

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setIsTracking(false);
  }, []);

  const handleRefresh = useCallback(() => {
    if (result) {
      lastFetchedCoords.current = null; // force re-fetch
      fetchPollutionData(result.lat, result.lon);
    }
  }, [result, fetchPollutionData]);

  const plasticInfo = result
    ? (statePlasticData[result.state] ?? indiaAverage)
    : null;
  const aqiInfo = result ? getAqiInfo(result.aqi) : null;

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      id="location-tracker"
    >
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(4,15,24,0.98) 0%, rgba(6,18,30,0.99) 100%)",
          borderTop: "1px solid rgba(0,255,204,0.08)",
          borderBottom: "1px solid rgba(0,255,204,0.08)",
          padding: "80px 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Radar background animation */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "600px",
            height: "600px",
            pointerEvents: "none",
            zIndex: 0,
            opacity: isTracking ? 0.18 : 0.1,
            transition: "opacity 0.5s ease",
          }}
        >
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: `${i * 130}px`,
                height: `${i * 130}px`,
                borderRadius: "50%",
                border: `1px solid ${isTracking ? "#00ffcc" : "#4DD9D0"}`,
                animation: `radar-ring 3s ease-out ${i * 0.6}s infinite`,
              }}
            />
          ))}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -100%)",
              width: "2px",
              height: "200px",
              background: `linear-gradient(to bottom, transparent, ${isTracking ? "#00ffcc" : "#4DD9D0"})`,
              transformOrigin: "50% 100%",
              animation: `radar-sweep ${isTracking ? "2s" : "4s"} linear infinite`,
            }}
          />
        </div>

        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: isTracking
                  ? "rgba(0,255,204,0.12)"
                  : "rgba(0,255,204,0.08)",
                border: `1px solid ${isTracking ? "rgba(0,255,204,0.4)" : "rgba(0,255,204,0.25)"}`,
                borderRadius: "50px",
                padding: "6px 16px",
                marginBottom: "20px",
                transition: "all 0.3s ease",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: isTracking ? "#00ff88" : "#00ffcc",
                  animation: "live-pulse 1.5s ease-in-out infinite",
                  boxShadow: `0 0 8px ${isTracking ? "#00ff88" : "#00ffcc"}`,
                }}
              />
              <span
                style={{
                  color: isTracking ? "#00ff88" : "#00ffcc",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {isTracking ? "Tracking Active" : "Live GPS Tracking"}
              </span>
            </div>
            <h2
              className="font-display font-bold"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                marginBottom: "12px",
                background:
                  "linear-gradient(135deg, #4DD9D0, #00ffcc, #1FA39A)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              📍 Live Location Pollution Tracker
            </h2>
            <p
              style={{
                color: "#9FB4BA",
                maxWidth: "560px",
                margin: "0 auto",
                fontSize: "15px",
                lineHeight: 1.7,
              }}
            >
              Enable continuous GPS tracking to see real-time AQI and plastic
              pollution data for your exact region — updates automatically as
              you move.
            </p>
          </div>

          {/* Idle */}
          {status === "idle" && (
            <div style={{ textAlign: "center" }}>
              <button
                type="button"
                data-ocid="location_tracker.primary_button"
                onClick={startTracking}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "12px",
                  background: "linear-gradient(135deg, #00b4aa, #007a73)",
                  border: "none",
                  borderRadius: "50px",
                  padding: "18px 40px",
                  color: "#fff",
                  fontSize: "17px",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow:
                    "0 0 30px rgba(0,255,204,0.3), 0 4px 20px rgba(0,180,170,0.4)",
                  animation: "pulse-button 2.5s ease-in-out infinite",
                  letterSpacing: "0.03em",
                }}
              >
                <Navigation2 size={22} />
                Track My Location
              </button>
              <p
                style={{
                  color: "#4D6B70",
                  marginTop: "16px",
                  fontSize: "13px",
                }}
              >
                Your location is used only in your browser — never stored.
              </p>
            </div>
          )}

          {/* Loading */}
          {status === "loading" && (
            <div
              data-ocid="location_tracker.loading_state"
              style={{ textAlign: "center", padding: "40px" }}
            >
              <Loader2
                size={48}
                style={{
                  color: "#00ffcc",
                  animation: "spin 1s linear infinite",
                  margin: "0 auto 16px",
                  display: "block",
                }}
              />
              <p
                style={{ color: "#4DD9D0", fontSize: "16px", fontWeight: 600 }}
              >
                Detecting your location...
              </p>
              <p
                style={{ color: "#4D6B70", fontSize: "13px", marginTop: "8px" }}
              >
                Fetching AQI and plastic data for your region
              </p>
            </div>
          )}

          {/* Error */}
          {status === "error" && (
            <div
              data-ocid="location_tracker.error_state"
              style={{
                background: "rgba(255,59,59,0.08)",
                border: "1px solid rgba(255,59,59,0.3)",
                borderRadius: "16px",
                padding: "32px",
                textAlign: "center",
                maxWidth: "500px",
                margin: "0 auto",
              }}
            >
              <MapPin
                size={36}
                style={{
                  color: "#ff3b3b",
                  margin: "0 auto 16px",
                  display: "block",
                }}
              />
              <p
                style={{
                  color: "#ff8080",
                  fontSize: "15px",
                  fontWeight: 600,
                  marginBottom: "8px",
                }}
              >
                Location Error
              </p>
              <p
                style={{
                  color: "#9FB4BA",
                  fontSize: "14px",
                  marginBottom: "24px",
                  lineHeight: 1.6,
                }}
              >
                {errorMsg}
              </p>
              <button
                type="button"
                data-ocid="location_tracker.secondary_button"
                onClick={() => setStatus("idle")}
                style={{
                  background: "rgba(255,59,59,0.15)",
                  border: "1px solid rgba(255,59,59,0.4)",
                  borderRadius: "8px",
                  padding: "10px 24px",
                  color: "#ff8080",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                Try Again
              </button>
            </div>
          )}

          {/* Success Results */}
          {status === "success" && result && plasticInfo && aqiInfo && (
            <div
              data-ocid="location_tracker.card"
              style={{
                background: "rgba(0,20,30,0.75)",
                border: "1px solid rgba(0,255,204,0.2)",
                borderRadius: "20px",
                padding: "32px",
                backdropFilter: "blur(16px)",
                boxShadow:
                  "0 0 40px rgba(0,255,204,0.08), 0 8px 32px rgba(0,0,0,0.4)",
              }}
            >
              {/* Location header row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "12px",
                  marginBottom: "28px",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "12px" }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      borderRadius: "50%",
                      background: "rgba(0,255,204,0.1)",
                      border: "1px solid rgba(0,255,204,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={20} style={{ color: "#00ffcc" }} />
                  </div>
                  <div>
                    <div
                      style={{
                        color: "#e0f7f5",
                        fontSize: "18px",
                        fontWeight: 700,
                      }}
                    >
                      {result.city ? `${result.city}, ` : ""}
                      {result.state}
                    </div>
                    <div style={{ color: "#4D6B70", fontSize: "12px" }}>
                      {result.lat.toFixed(4)}°N, {result.lon.toFixed(4)}°E
                    </div>
                    {lastUpdated && (
                      <div
                        style={{
                          color: "#1FA39A",
                          fontSize: "11px",
                          marginTop: "2px",
                        }}
                      >
                        Updated{" "}
                        {secondsAgo === 0 ? "just now" : `${secondsAgo}s ago`}
                      </div>
                    )}
                  </div>
                  {/* LIVE badge */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      background: "rgba(0,255,136,0.1)",
                      border: "1px solid rgba(0,255,136,0.35)",
                      borderRadius: "50px",
                      padding: "3px 10px",
                    }}
                  >
                    <div
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "50%",
                        background: "#00ff88",
                        animation: "live-pulse 1.5s ease-in-out infinite",
                        boxShadow: "0 0 6px #00ff88",
                      }}
                    />
                    <span
                      style={{
                        color: "#00ff88",
                        fontSize: "10px",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                      }}
                    >
                      LIVE
                    </span>
                  </div>
                </div>

                {/* Action buttons */}
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {isTracking ? (
                    <button
                      type="button"
                      data-ocid="location_tracker.toggle"
                      onClick={stopTracking}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "rgba(255,59,59,0.1)",
                        border: "1px solid rgba(255,59,59,0.3)",
                        borderRadius: "8px",
                        padding: "8px 16px",
                        color: "#ff8080",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontWeight: 600,
                      }}
                    >
                      <div
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background: "#ff3b3b",
                          animation: "live-pulse 1s ease-in-out infinite",
                        }}
                      />
                      Stop Tracking
                    </button>
                  ) : (
                    <button
                      type="button"
                      data-ocid="location_tracker.toggle"
                      onClick={startTracking}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "rgba(0,255,136,0.1)",
                        border: "1px solid rgba(0,255,136,0.3)",
                        borderRadius: "8px",
                        padding: "8px 16px",
                        color: "#00ff88",
                        cursor: "pointer",
                        fontSize: "13px",
                        fontWeight: 600,
                      }}
                    >
                      <Navigation2 size={14} />
                      Resume Tracking
                    </button>
                  )}
                  <button
                    type="button"
                    data-ocid="location_tracker.secondary_button"
                    onClick={handleRefresh}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      background: "rgba(0,255,204,0.08)",
                      border: "1px solid rgba(0,255,204,0.2)",
                      borderRadius: "8px",
                      padding: "8px 16px",
                      color: "#4DD9D0",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: 600,
                    }}
                  >
                    <RefreshCw size={14} />
                    Refresh
                  </button>
                </div>
              </div>

              {/* Tracking status bar */}
              {isTracking && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "rgba(0,255,136,0.06)",
                    border: "1px solid rgba(0,255,136,0.2)",
                    borderRadius: "8px",
                    padding: "8px 14px",
                    marginBottom: "20px",
                    fontSize: "12px",
                    color: "#00ff88",
                  }}
                >
                  <div
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#00ff88",
                      animation: "live-pulse 1s ease-in-out infinite",
                      flexShrink: 0,
                    }}
                  />
                  Continuous tracking active — data refreshes automatically when
                  you move more than 500m
                </div>
              )}

              {/* Data panels */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                  marginBottom: "24px",
                }}
              >
                {/* AQI Panel */}
                <div
                  style={{
                    background: aqiInfo.bg,
                    border: `1px solid ${aqiInfo.color}33`,
                    borderRadius: "16px",
                    padding: "24px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      color: "#9FB4BA",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: "16px",
                    }}
                  >
                    Air Quality Index
                  </div>
                  <div
                    style={{
                      width: "100px",
                      height: "100px",
                      borderRadius: "50%",
                      border: `3px solid ${aqiInfo.color}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                      boxShadow: `0 0 20px ${aqiInfo.color}40`,
                      background: `${aqiInfo.color}12`,
                    }}
                  >
                    <span
                      style={{
                        color: aqiInfo.color,
                        fontSize: "32px",
                        fontWeight: 800,
                        lineHeight: 1,
                      }}
                    >
                      {result.aqi > 0 ? result.aqi : "N/A"}
                    </span>
                    <span
                      style={{
                        color: aqiInfo.color,
                        fontSize: "10px",
                        opacity: 0.7,
                      }}
                    >
                      AQI
                    </span>
                  </div>
                  <div
                    style={{
                      color: aqiInfo.color,
                      fontSize: "15px",
                      fontWeight: 700,
                    }}
                  >
                    {aqiInfo.label}
                  </div>
                </div>

                {/* Plastic Pollution Panel */}
                <div
                  style={{
                    background: `${getPlasticLevelColor(plasticInfo.level)}0d`,
                    border: `1px solid ${getPlasticLevelColor(plasticInfo.level)}33`,
                    borderRadius: "16px",
                    padding: "24px",
                  }}
                >
                  <div
                    style={{
                      color: "#9FB4BA",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: "12px",
                    }}
                  >
                    Plastic Pollution
                  </div>
                  {plasticInfo.rank > 0 ? (
                    <div style={{ marginBottom: "8px" }}>
                      <span style={{ color: "#e0f7f5", fontSize: "13px" }}>
                        National Rank:{" "}
                      </span>
                      <span
                        style={{
                          color: getPlasticLevelColor(plasticInfo.level),
                          fontSize: "20px",
                          fontWeight: 800,
                        }}
                      >
                        #{plasticInfo.rank}
                      </span>
                    </div>
                  ) : (
                    <div
                      style={{
                        color: "#9FB4BA",
                        fontSize: "13px",
                        marginBottom: "8px",
                      }}
                    >
                      State not in database — showing India average
                    </div>
                  )}
                  <div style={{ marginBottom: "12px" }}>
                    <span style={{ color: "#9FB4BA", fontSize: "12px" }}>
                      Daily Plastic Waste:{" "}
                    </span>
                    <span
                      style={{
                        color: "#e0f7f5",
                        fontSize: "15px",
                        fontWeight: 700,
                      }}
                    >
                      {plasticInfo.wasteKgPerDay.toLocaleString()} kg/day
                    </span>
                  </div>
                  <div
                    style={{
                      display: "inline-block",
                      background: `${getPlasticLevelColor(plasticInfo.level)}22`,
                      border: `1px solid ${getPlasticLevelColor(plasticInfo.level)}55`,
                      borderRadius: "6px",
                      padding: "3px 10px",
                      color: getPlasticLevelColor(plasticInfo.level),
                      fontSize: "12px",
                      fontWeight: 700,
                      marginBottom: "14px",
                    }}
                  >
                    {plasticInfo.level}
                  </div>
                  <div
                    style={{
                      color: "#4D6B70",
                      fontSize: "11px",
                      marginBottom: "6px",
                    }}
                  >
                    Pollution Score: {plasticInfo.score}/100
                  </div>
                  <div
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      borderRadius: "4px",
                      height: "6px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${plasticInfo.score}%`,
                        height: "100%",
                        background: `linear-gradient(90deg, ${getPlasticLevelColor(plasticInfo.level)}, ${getPlasticLevelColor(plasticInfo.level)}99)`,
                        borderRadius: "4px",
                        transition: "width 1s ease",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Health Advice */}
              <div
                style={{
                  background: `${aqiInfo.color}0d`,
                  border: `1px solid ${aqiInfo.color}22`,
                  borderRadius: "12px",
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: `${aqiInfo.color}22`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <CheckCircle size={18} style={{ color: aqiInfo.color }} />
                </div>
                <div>
                  <div
                    style={{
                      color: aqiInfo.color,
                      fontSize: "12px",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      marginBottom: "2px",
                    }}
                  >
                    Health Advice
                  </div>
                  <div
                    style={{
                      color: "#c0d8da",
                      fontSize: "14px",
                      lineHeight: 1.5,
                    }}
                  >
                    {aqiInfo.advice}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [heroStarted, setHeroStarted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pledges, setPledges] = useState<string[]>([]);
  const parallaxOffset = useParallax();
  const navScrolled = useNavScroll();
  const { displayed: heroText, done: typewriterDone } = useTypewriter(
    "India's Plastic Crisis Demands Action Now",
    55,
    heroStarted,
  );

  useEffect(() => {
    const timer = setTimeout(() => setHeroStarted(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "The Crisis", href: "#intro" },
    { label: "Data", href: "#data" },
    { label: "Live Tracker", href: "#tracker" },
    { label: "Solutions", href: "#solutions" },
    { label: "Examples", href: "#examples" },
    { label: "Take Action", href: "#action" },
  ];

  const handlePledge = (pledge: string) => {
    if (!pledges.includes(pledge)) setPledges((prev) => [...prev, pledge]);
  };

  return (
    <div
      style={{
        background:
          "linear-gradient(160deg, #041E2A 0%, #062B3A 30%, #07384A 60%, #0A2F40 100%)",
        minHeight: "100vh",
      }}
    >
      <style>{`
        @keyframes bg-animate {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animated-bg {
          background: linear-gradient(270deg, #041E2A, #062B3A, #07384A, #062035, #041E2A) !important;
          background-size: 400% 400% !important;
          animation: bg-animate 18s ease infinite !important;
        }
        .card-hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card-hover-lift:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 16px 48px rgba(30,163,154,0.2), 0 0 0 1px rgba(0,255,204,0.1);
        }
        @keyframes float3d {
          0% { transform: translateY(100vh) translateX(0) rotateX(0deg) rotateY(0deg) rotateZ(0deg); opacity: 0; }
          5% { opacity: 0.7; }
          50% { opacity: 0.5; }
          95% { opacity: 0.3; }
          100% { transform: translateY(-10vh) translateX(80px) rotateX(360deg) rotateY(360deg) rotateZ(180deg); opacity: 0; }
        }
        @keyframes typewriter-cursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      {/* ===== NAVBAR ===== */}
      <nav
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl"
        style={{
          background: navScrolled ? "rgba(4,20,30,0.97)" : "rgba(6,43,58,0.85)",
          backdropFilter: "blur(24px)",
          border: navScrolled
            ? "1px solid rgba(0,255,204,0.2)"
            : "1px solid rgba(30,163,154,0.3)",
          borderRadius: "50px",
          padding: "10px 24px",
          transition:
            "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
          boxShadow: navScrolled
            ? "0 8px 40px rgba(0,0,0,0.5), 0 0 20px rgba(0,255,204,0.05)"
            : "none",
        }}
      >
        <div className="flex items-center justify-between">
          <a
            href="#home"
            className="flex items-center gap-2"
            data-ocid="nav.link"
          >
            <div
              className="p-1.5 rounded-full"
              style={{ background: "rgba(30,163,154,0.2)" }}
            >
              <Leaf className="w-4 h-4" style={{ color: "#1FA39A" }} />
            </div>
            <span
              className="font-display font-bold text-sm md:text-base"
              style={{ color: "#F2F6F7" }}
            >
              PlasticFree<span style={{ color: "#1FA39A" }}>India</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-5">
            {navLinks.slice(0, -1).map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-ocid="nav.link"
                className="nav-link-animated text-sm font-medium"
                style={{ color: "#C9D6D9", paddingBottom: "2px" }}
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="#action"
            data-ocid="nav.primary_button"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #1FA39A, #1E8F86)",
              color: "#fff",
              boxShadow:
                "0 0 20px rgba(30,163,154,0.4), 0 0 40px rgba(0,255,204,0.1)",
            }}
          >
            Take Action
          </a>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            style={{ color: "#C9D6D9" }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-ocid="nav.toggle"
          >
            ☰
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pb-2 flex flex-col gap-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-ocid="nav.link"
                className="px-4 py-2 rounded-lg text-sm"
                style={{ color: "#C9D6D9" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ===== HERO ===== */}
      <section
        id="home"
        className="animated-bg relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${parallaxOffset}px)`,
            background: `
              radial-gradient(ellipse 80% 60% at 50% 100%, rgba(30,163,154,0.18) 0%, transparent 70%),
              radial-gradient(ellipse 60% 40% at 20% 20%, rgba(242,139,107,0.1) 0%, transparent 60%),
              radial-gradient(ellipse 40% 40% at 80% 60%, rgba(0,255,204,0.06) 0%, transparent 60%)
            `,
          }}
        />
        <ParticleField />

        <div
          className="absolute bottom-0 left-0 w-full overflow-hidden"
          style={{ lineHeight: 0 }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 80"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            style={{ height: "80px", width: "100%" }}
          >
            <path
              d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
              fill="rgba(6,43,58,0.5)"
            />
            <path
              d="M0,60 C360,20 720,80 1080,40 C1260,20 1380,60 1440,60 L1440,80 L0,80 Z"
              fill="rgba(4,20,30,0.9)"
            />
          </svg>
        </div>

        <div
          className="relative z-10 text-center px-6 max-w-5xl mx-auto"
          style={{ animation: "fadeInUp 1s ease-out forwards" }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8 uppercase tracking-widest"
            style={{
              background: "rgba(242,139,107,0.15)",
              border: "1px solid rgba(242,139,107,0.4)",
              color: "#F28B6B",
            }}
          >
            <Globe className="w-3 h-3" />
            Plastic Pollution in India — A Wake-Up Call
          </div>

          <h1
            className="font-display font-black leading-tight mb-6"
            style={{
              fontSize: "clamp(2.4rem, 6.5vw, 4.8rem)",
              color: "#F2F6F7",
              minHeight: "2.4em",
            }}
          >
            <span
              style={{
                background:
                  "linear-gradient(135deg, #F2F6F7 0%, #C9D6D9 50%, #4DD9D0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {heroText}
            </span>
            {!typewriterDone && (
              <span
                style={{
                  display: "inline-block",
                  width: "3px",
                  height: "0.85em",
                  background: "#00ffcc",
                  marginLeft: "4px",
                  verticalAlign: "middle",
                  animation: "typewriter-cursor 0.8s step-end infinite",
                  boxShadow: "0 0 8px #00ffcc",
                  borderRadius: "1px",
                }}
              />
            )}
          </h1>

          <p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
            style={{ color: "#C9D6D9" }}
          >
            Imagine walking on a beach in 2050 — not on sand, but on plastic
            bottles, packets, and bags. This is not just imagination.{" "}
            <strong style={{ color: "#F28B6B" }}>
              This could be our future.
            </strong>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-3xl mx-auto">
            {[
              {
                end: 400,
                suffix: "M",
                label: "Tons of plastic produced globally per year",
                delay: "0.2s",
              },
              {
                end: 400,
                suffix: " yrs",
                label: "Years for plastic to decompose in nature",
                delay: "0.4s",
              },
              {
                end: 14,
                suffix: "M+",
                label: "Tons of plastic waste generated in India (2024)",
                delay: "0.6s",
              },
            ].map((stat) => (
              <div
                key={stat.suffix}
                className="glass-card-neon p-6"
                style={{
                  animation: heroStarted
                    ? "counter-up 0.8s ease-out forwards"
                    : "none",
                  animationDelay: stat.delay,
                  opacity: heroStarted ? 1 : 0,
                }}
              >
                <StatCounter
                  end={stat.end}
                  suffix={stat.suffix}
                  label={stat.label}
                  started={heroStarted}
                />
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#intro"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #1FA39A, #00c9a7)",
                color: "#fff",
                boxShadow:
                  "0 0 30px rgba(30,163,154,0.5), 0 0 60px rgba(0,255,204,0.15)",
              }}
              data-ocid="hero.primary_button"
            >
              Explore the Crisis
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#tracker"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105"
              style={{
                background: "rgba(0,255,136,0.1)",
                border: "1px solid rgba(0,255,136,0.4)",
                color: "#00ff88",
                boxShadow: "0 0 20px rgba(0,255,136,0.15)",
              }}
              data-ocid="hero.secondary_button"
            >
              <Radio className="w-4 h-4" />
              Live Tracker
            </a>
          </div>
        </div>
      </section>

      <WaveDivider color="rgba(4,15,24,0.8)" />

      {/* ===== INTRODUCTION ===== */}
      <Section id="intro" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-6 uppercase tracking-widest"
            style={{
              background: "rgba(30,163,154,0.12)",
              border: "1px solid rgba(30,163,154,0.3)",
              color: "#1FA39A",
            }}
          >
            <Leaf className="w-3 h-3" /> Introduction
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3
                className="font-display font-bold text-3xl md:text-4xl mb-6 leading-tight"
                style={{ color: "#F2F6F7" }}
              >
                The Plastic Epidemic{" "}
                <span className="text-gradient-coral">Threatening India</span>
              </h3>
              <div
                className="space-y-4"
                style={{ color: "#C9D6D9", lineHeight: 1.8 }}
              >
                <p>
                  India generates over{" "}
                  <strong style={{ color: "#F28B6B" }}>
                    14.3 million tons
                  </strong>{" "}
                  of plastic waste annually — and less than 20% gets recycled.
                  The rest chokes our rivers, contaminates our soil, enters our
                  food chain, and pollutes our oceans.
                </p>
                <p>
                  From the streets of Delhi to the beaches of Chennai, plastic
                  has become an inescapable part of our landscape. But it
                  doesn't have to stay this way. With the right policies,
                  innovation, and individual action — we can reverse this
                  crisis.
                </p>
                <p>
                  <strong style={{ color: "#1FA39A" }}>
                    This is our time to act.
                  </strong>
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: "🏭",
                  stat: "14.3M",
                  label: "Tons generated per year",
                  color: "#F28B6B",
                },
                {
                  icon: "♻️",
                  stat: "<20%",
                  label: "Actually recycled",
                  color: "#1FA39A",
                },
                {
                  icon: "🌊",
                  stat: "#5",
                  label: "Ocean polluter globally",
                  color: "#4DD9D0",
                },
                {
                  icon: "💧",
                  stat: "90%+",
                  label: "Bottled water has microplastics",
                  color: "#FFD166",
                },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="glass-card card-hover-lift p-6 text-center"
                  style={{
                    borderColor: `${item.color}22`,
                    animationDelay: `${i * 0.15}s`,
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "8px" }}>
                    {item.icon}
                  </div>
                  <div
                    className="font-display font-black text-2xl"
                    style={{ color: item.color }}
                  >
                    {item.stat}
                  </div>
                  <div
                    style={{
                      color: "#9FB4BA",
                      fontSize: "12px",
                      marginTop: "4px",
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4
              className="text-center font-display font-bold text-2xl mb-10"
              style={{ color: "#F2F6F7" }}
            >
              Our Objectives
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                {
                  num: "01",
                  title: "Introduce the Crisis",
                  desc: "Understand the scale of plastic pollution in India and globally",
                },
                {
                  num: "02",
                  title: "Scope the Problem",
                  desc: "Quantify plastic waste growth with real Indian state-wise data",
                },
                {
                  num: "03",
                  title: "Analyze Root Causes",
                  desc: "Identify types, sources, and mismanagement driving the crisis",
                },
                {
                  num: "04",
                  title: "Present Solutions",
                  desc: "Introduce innovative, practical, and scalable approaches",
                },
                {
                  num: "05",
                  title: "Inspire Action",
                  desc: "Motivate every individual to commit to small but powerful changes",
                },
              ].map((obj, i) => (
                <div
                  key={obj.num}
                  className="glass-card card-hover-lift p-6 text-center"
                  style={{
                    borderColor: "rgba(30,163,154,0.2)",
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  <div className="font-display font-black text-3xl mb-3 text-gradient-teal">
                    {obj.num}
                  </div>
                  <h4
                    className="font-display font-bold text-sm mb-2"
                    style={{ color: "#F2F6F7" }}
                  >
                    {obj.title}
                  </h4>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "#9FB4BA" }}
                  >
                    {obj.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <WaveDivider flip color="rgba(4,15,24,0.7)" />

      {/* ===== PROBLEM SCOPING ===== */}
      <Section id="scoping" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="section-divider mb-16" />
          <h2
            className="text-center font-display font-bold uppercase tracking-widest text-sm mb-4"
            style={{ color: "#F28B6B" }}
          >
            Problem Scoping
          </h2>
          <h3
            className="text-center font-display font-bold text-3xl md:text-4xl mb-4"
            style={{ color: "#F2F6F7" }}
          >
            How Plastic is Growing in India
          </h3>
          <p
            className="text-center max-w-2xl mx-auto mb-12"
            style={{ color: "#C9D6D9" }}
          >
            India's plastic waste has grown from 9.4 million tons in 2015 to
            over 14.3 million tons in 2024 — a 52% increase in just 9 years.
          </p>

          <div className="glass-card-strong p-6 md:p-10 mb-12">
            <h4
              className="font-display font-semibold mb-6"
              style={{ color: "#F2F6F7" }}
            >
              Year-wise Plastic Waste in India (Million Tons)
            </h4>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={yearlyData}
                margin={{ top: 10, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.08)"
                />
                <XAxis
                  dataKey="year"
                  stroke="#9FB4BA"
                  tick={{ fill: "#9FB4BA", fontSize: 12 }}
                />
                <YAxis
                  stroke="#9FB4BA"
                  tick={{ fill: "#9FB4BA", fontSize: 12 }}
                  domain={[8, 16]}
                />
                <Tooltip
                  content={<CustomBarTooltip />}
                  cursor={{ fill: "rgba(30,163,154,0.1)" }}
                />
                <Bar
                  dataKey="waste"
                  radius={[6, 6, 0, 0]}
                  animationBegin={200}
                  animationDuration={1500}
                >
                  {yearlyData.map((entry, index) => (
                    <Cell key={entry.year} fill={`url(#barGrad${index})`} />
                  ))}
                </Bar>
                <defs>
                  {yearlyData.map((entry, index) => (
                    <linearGradient
                      key={entry.year}
                      id={`barGrad${index}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor={index >= 7 ? "#F28B6B" : "#1FA39A"}
                        stopOpacity={1}
                      />
                      <stop
                        offset="100%"
                        stopColor={index >= 7 ? "#F28B6B" : "#1FA39A"}
                        stopOpacity={0.4}
                      />
                    </linearGradient>
                  ))}
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Globe className="w-7 h-7" />,
                title: "Land Pollution",
                stat: "60%",
                desc: "Over 60% of India's plastic waste ends up in open dumps or on land, contaminating soil and groundwater.",
                color: "#F28B6B",
              },
              {
                icon: <Waves className="w-7 h-7" />,
                title: "Ocean Pollution",
                stat: "#5 World",
                desc: "India is among the world's top 5 contributors to ocean plastic, with rivers acting as plastic highways.",
                color: "#1FA39A",
              },
              {
                icon: <Droplets className="w-7 h-7" />,
                title: "Microplastics",
                stat: "90%+",
                desc: "Microplastics found in over 90% of Indian bottled water samples and in most urban tap water supplies.",
                color: "#FFD166",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="glass-card card-hover-lift p-7"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="p-3 rounded-xl"
                    style={{ background: `${item.color}22`, color: item.color }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="font-display font-black text-2xl"
                      style={{ color: item.color }}
                    >
                      {item.stat}
                    </div>
                    <div
                      className="font-semibold text-sm"
                      style={{ color: "#F2F6F7" }}
                    >
                      {item.title}
                    </div>
                  </div>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#C9D6D9" }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== DATA / CHARTS ===== */}
      <Section id="data" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="section-divider mb-16" />
          <h2
            className="text-center font-display font-bold uppercase tracking-widest text-sm mb-4"
            style={{ color: "#1FA39A" }}
          >
            Analyzing the Problem
          </h2>
          <h3
            className="text-center font-display font-bold text-3xl md:text-4xl mb-4"
            style={{ color: "#F2F6F7" }}
          >
            India's Plastic Footprint — The Data
          </h3>
          <p
            className="text-center max-w-2xl mx-auto mb-14"
            style={{ color: "#C9D6D9" }}
          >
            Breaking down where plastic waste comes from, what type it is, and
            what happens to it.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="glass-card-strong p-8">
              <h4
                className="font-display font-bold text-lg mb-2"
                style={{ color: "#F2F6F7" }}
              >
                State-wise Plastic Waste Distribution
              </h4>
              <p className="text-sm mb-6" style={{ color: "#9FB4BA" }}>
                Top generating states by annual volume (tons)
              </p>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={stateData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={40}
                    paddingAngle={3}
                    dataKey="value"
                    animationBegin={100}
                    animationDuration={1400}
                  >
                    {stateData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={STATE_COLORS[index % STATE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                  <Legend
                    formatter={(value) => (
                      <span style={{ color: "#C9D6D9", fontSize: "12px" }}>
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card-strong p-8">
              <h4
                className="font-display font-bold text-lg mb-2"
                style={{ color: "#F2F6F7" }}
              >
                Plastic Waste by Type
              </h4>
              <p className="text-sm mb-6" style={{ color: "#9FB4BA" }}>
                What kinds of plastic are most prevalent
              </p>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={wasteTypeData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={40}
                    paddingAngle={3}
                    dataKey="value"
                    animationBegin={300}
                    animationDuration={1400}
                  >
                    {wasteTypeData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={TYPE_COLORS[index % TYPE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                  <Legend
                    formatter={(value) => (
                      <span style={{ color: "#C9D6D9", fontSize: "12px" }}>
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card-strong p-8">
            <h4
              className="font-display font-bold text-xl mb-2"
              style={{ color: "#F2F6F7" }}
            >
              Plastic Waste Management in India
            </h4>
            <p className="text-sm mb-8" style={{ color: "#9FB4BA" }}>
              Where does the plastic end up?
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {managementData.map((item, i) => (
                <div key={item.name} className="text-center">
                  <div
                    className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center"
                    style={{
                      background: `conic-gradient(${MGMT_COLORS[i]} ${item.value * 3.6}deg, rgba(255,255,255,0.05) 0deg)`,
                      boxShadow: `0 0 20px ${MGMT_COLORS[i]}44`,
                    }}
                  >
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center"
                      style={{ background: "#041E2A" }}
                    >
                      <span
                        className="font-display font-black text-lg"
                        style={{ color: MGMT_COLORS[i] }}
                      >
                        {item.value}%
                      </span>
                    </div>
                  </div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "#F2F6F7" }}
                  >
                    {item.name}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "#9FB4BA" }}>
                    {item.name === "Recycled"
                      ? "Only recycled"
                      : item.name === "Open Dumped"
                        ? "Worst outcome"
                        : item.name === "Landfilled"
                          ? "Uncontrolled"
                          : "Energy recovery"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <WaveDivider color="rgba(4,15,24,0.9)" />

      {/* ===== LIVE POLLUTION TRACKER ===== */}
      <LivePollutionTracker />

      {/* ===== LIVE LOCATION TRACKER ===== */}
      <LiveLocationTracker />

      <WaveDivider flip color="rgba(7,56,74,0.8)" />

      {/* ===== SOLUTIONS ===== */}
      <Section id="solutions" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="section-divider mb-16" />
          <h2
            className="text-center font-display font-bold uppercase tracking-widest text-sm mb-4"
            style={{ color: "#1FA39A" }}
          >
            Solving the Problem
          </h2>
          <h3
            className="text-center font-display font-bold text-3xl md:text-4xl mb-12"
            style={{ color: "#F2F6F7" }}
          >
            Innovative Solutions to Fight Plastic Pollution
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: <Droplets className="w-8 h-8" />,
                title: "Deposit–Return System",
                badge: "Policy",
                color: "#1FA39A",
                desc: "Add ₹3 deposit to every plastic bottle purchase. Return the bottle → get ₹3 back. Simple economics that turns waste into a valuable resource, dramatically reducing littering.",
                impact: "Could recover millions of bottles from streets daily",
              },
              {
                icon: <Trophy className="w-8 h-8" />,
                title: "Reward System for Plastic Collection",
                badge: "Community",
                color: "#FFD166",
                desc: "Organise city-wide plastic collection drives. Reward top collectors with certificates, coupons, and public recognition. Creates healthy competition for a cleaner environment.",
                impact: "Motivates behavioral change through appreciation",
              },
              {
                icon: <Building2 className="w-8 h-8" />,
                title: "Plastic Waste to Construction",
                badge: "Innovation",
                color: "#F28B6B",
                desc: "Recycle plastic waste into roads, bricks, tiles, and building panels. Plastic roads mixed with bitumen are stronger, more durable, and water-resistant — while removing tons of waste.",
                impact: "Homes & roads built from recycled plastic",
              },
              {
                icon: <Recycle className="w-8 h-8" />,
                title: "Refill and Reuse Stores",
                badge: "Retail",
                color: "#4DD9D0",
                desc: "Stores where products like shampoo, detergent, and cooking oil are sold without packaging. Customers bring their own containers and refill only what they need — zero packaging waste.",
                impact: "Reduces packaging waste almost to zero",
              },
            ].map((s, i) => (
              <div
                key={s.title}
                className="glass-card card-hover-lift p-8"
                style={{
                  borderColor: `${s.color}33`,
                  animationDelay: `${i * 0.12}s`,
                }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="p-4 rounded-2xl flex-shrink-0"
                    style={{ background: `${s.color}20`, color: s.color }}
                  >
                    {s.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h4
                        className="font-display font-bold text-lg"
                        style={{ color: "#F2F6F7" }}
                      >
                        {s.title}
                      </h4>
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-semibold"
                        style={{ background: `${s.color}22`, color: s.color }}
                      >
                        {s.badge}
                      </span>
                    </div>
                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ color: "#C9D6D9" }}
                    >
                      {s.desc}
                    </p>
                    <div
                      className="flex items-center gap-2 text-xs"
                      style={{ color: s.color }}
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>{s.impact}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="glass-card-strong p-8 md:p-10">
            <h4
              className="font-display font-bold text-xl mb-2"
              style={{ color: "#F2F6F7" }}
            >
              Plastic → Construction: How It Works
            </h4>
            <p className="text-sm mb-8" style={{ color: "#9FB4BA" }}>
              8-step industrial process to transform waste into building
              materials
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
              {[
                { step: "01", label: "Collection", icon: "🗑️" },
                { step: "02", label: "Sorting", icon: "🔍" },
                { step: "03", label: "Cleaning", icon: "💧" },
                { step: "04", label: "Shredding", icon: "⚙️" },
                { step: "05", label: "Melting", icon: "🔥" },
                { step: "06", label: "Mixing", icon: "🧪" },
                { step: "07", label: "Moulding", icon: "🏗️" },
                { step: "08", label: "Final Product", icon: "🧱" },
              ].map((s, i) => (
                <div key={s.step} className="relative">
                  <div
                    className="glass-card p-4 text-center h-full"
                    style={{
                      borderColor:
                        i === 7
                          ? "rgba(30,163,154,0.5)"
                          : "rgba(255,255,255,0.1)",
                      background: i === 7 ? "rgba(30,163,154,0.12)" : undefined,
                      animationDelay: `${i * 0.08}s`,
                    }}
                  >
                    <div className="text-2xl mb-2">{s.icon}</div>
                    <div
                      className="text-xs font-bold mb-1"
                      style={{ color: i === 7 ? "#1FA39A" : "#F28B6B" }}
                    >
                      {s.step}
                    </div>
                    <div className="text-xs" style={{ color: "#C9D6D9" }}>
                      {s.label}
                    </div>
                  </div>
                  {i < 7 && (
                    <div
                      className="hidden lg:flex absolute top-1/2 -right-1.5 -translate-y-1/2 z-10 text-xs"
                      style={{ color: "#1FA39A" }}
                    >
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              {[
                "Plastic Bricks",
                "Plastic Tiles",
                "Plastic Roads",
                "Building Panels",
              ].map((product) => (
                <span
                  key={product}
                  className="px-4 py-2 rounded-full text-sm font-semibold"
                  style={{
                    background: "rgba(30,163,154,0.2)",
                    color: "#1FA39A",
                    border: "1px solid rgba(30,163,154,0.4)",
                  }}
                >
                  ✅ {product}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ===== ALTERNATIVES ===== */}
      <Section id="alternatives" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-center font-display font-bold uppercase tracking-widest text-sm mb-4"
            style={{ color: "#FFD166" }}
          >
            Alternatives to Plastic
          </h2>
          <h3
            className="text-center font-display font-bold text-3xl md:text-4xl mb-12"
            style={{ color: "#F2F6F7" }}
          >
            Eco-Friendly Replacements for Daily Use
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <ShoppingBag className="w-10 h-10" />,
                title: "Cloth Bags",
                desc: "Reusable cloth bags completely replace single-use plastic carry bags. Durable, washable, and eco-friendly.",
                color: "#1FA39A",
                tag: "Reusable",
              },
              {
                icon: <Wheat className="w-10 h-10" />,
                title: "Bamboo Products",
                desc: "Toothbrushes, straws, cutlery, and packaging made from fast-growing bamboo — fully biodegradable.",
                color: "#4DD9D0",
                tag: "Biodegradable",
              },
              {
                icon: <Recycle className="w-10 h-10" />,
                title: "Steel & Glass",
                desc: "Steel and glass containers for water bottles, storage, and food packaging — infinitely reusable and recyclable.",
                color: "#FFD166",
                tag: "Infinite Life",
              },
              {
                icon: <Leaf className="w-10 h-10" />,
                title: "Plant-Based Packaging",
                desc: "Plastics made from sugarcane, corn starch, bamboo, potato starch, and rice husk — look like plastic but decompose in weeks.",
                color: "#F28B6B",
                tag: "Compostable",
              },
            ].map((alt, i) => (
              <div
                key={alt.title}
                className="glass-card card-hover-lift p-8 text-center group"
                style={{
                  borderColor: `${alt.color}22`,
                  animationDelay: `${i * 0.12}s`,
                }}
              >
                <div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-5 group-hover:scale-110 transition-transform"
                  style={{ background: `${alt.color}18`, color: alt.color }}
                >
                  {alt.icon}
                </div>
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3"
                  style={{ background: `${alt.color}18`, color: alt.color }}
                >
                  {alt.tag}
                </span>
                <h4
                  className="font-display font-bold text-lg mb-3"
                  style={{ color: "#F2F6F7" }}
                >
                  {alt.title}
                </h4>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#C9D6D9" }}
                >
                  {alt.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <WaveDivider color="rgba(4,15,24,0.7)" />

      {/* ===== EXAMPLES ===== */}
      <Section id="examples" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="section-divider mb-16" />
          <h2
            className="text-center font-display font-bold uppercase tracking-widest text-sm mb-4"
            style={{ color: "#4DD9D0" }}
          >
            Inspiring Examples
          </h2>
          <h3
            className="text-center font-display font-bold text-3xl md:text-4xl mb-12"
            style={{ color: "#F2F6F7" }}
          >
            States Leading the Way
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                city: "Sikkim",
                badge: "First Plastic Bag Ban",
                icon: "🏔️",
                color: "#1FA39A",
                desc: "Sikkim became a national role model by implementing one of India's first comprehensive plastic bag bans. Citizens switched to eco-friendly alternatives, dramatically reducing plastic pollution across the state's pristine Himalayan ecosystem.",
                metric: "First state to ban",
              },
              {
                city: "Majuli",
                badge: "Community Initiative",
                icon: "🏝️",
                color: "#4DD9D0",
                desc: "Local communities on the world's largest river island organise regular plastic-free campaigns. People use traditional bamboo baskets and natural materials instead of plastic, preserving both culture and environment.",
                metric: "100% community-driven",
              },
              {
                city: "Indore",
                badge: "Cleanest City",
                icon: "🏙️",
                color: "#FFD166",
                desc: "Indore has consistently ranked as India's cleanest city by implementing strict waste segregation, door-to-door collection, and advanced recycling systems that have dramatically controlled plastic pollution in the city.",
                metric: "#1 Cleanest City (7x)",
              },
              {
                city: "Ambikapur",
                badge: "Plastic to Resource Model",
                icon: "🔄",
                color: "#F28B6B",
                desc: "Ambikapur pioneered the 'Plastic to Resource' model — converting collected plastic waste into useful construction materials, road-building aggregate, and useful products, creating a zero-waste circular economy.",
                metric: "Zero landfill model",
              },
            ].map((ex, i) => (
              <div
                key={ex.city}
                data-ocid={`examples.item.${i + 1}`}
                className="glass-card card-hover-lift p-8 group"
                style={{
                  borderColor: `${ex.color}22`,
                  animationDelay: `${i * 0.12}s`,
                }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="text-4xl animate-float"
                    style={{ animationDelay: `${i * 0.5}s` }}
                  >
                    {ex.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="flex items-center gap-1.5"
                        style={{ color: "#9FB4BA" }}
                      >
                        <MapPin className="w-4 h-4" />
                        <span className="text-xs">{ex.city}, India</span>
                      </div>
                      <span
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ background: `${ex.color}22`, color: ex.color }}
                      >
                        {ex.badge}
                      </span>
                    </div>
                    <h4
                      className="font-display font-bold text-2xl mb-3"
                      style={{ color: "#F2F6F7" }}
                    >
                      {ex.city}
                    </h4>
                    <p
                      className="text-sm leading-relaxed mb-4"
                      style={{ color: "#C9D6D9" }}
                    >
                      {ex.desc}
                    </p>
                    <div
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                      style={{ background: `${ex.color}18`, color: ex.color }}
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      {ex.metric}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ===== CTA / PLEDGE ===== */}
      <Section id="action" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div
            className="rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #0D4F4A 0%, #07384A 40%, #1E3A2F 100%)",
              border: "1px solid rgba(0,255,204,0.2)",
              boxShadow:
                "0 0 80px rgba(30,163,154,0.2), 0 0 160px rgba(0,255,136,0.05)",
            }}
          >
            <div
              className="absolute inset-0 rounded-3xl"
              style={{
                background:
                  "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(30,163,154,0.12) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <div className="relative z-10">
              <div className="text-5xl mb-6">🌍</div>
              <h3
                className="font-display font-black text-4xl md:text-5xl mb-4"
                style={{ color: "#F2F6F7" }}
              >
                Make Your Pledge Today
              </h3>
              <p
                className="text-lg max-w-xl mx-auto mb-10"
                style={{ color: "#C9D6D9" }}
              >
                Real change doesn't come from policies alone — it comes from
                people. If every individual takes a small step, millions of
                small actions can transform the planet.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-10">
                {[
                  { label: "Use Less Plastic", icon: "🛍️", key: "less" },
                  { label: "Recycle More", icon: "♻️", key: "recycle" },
                  { label: "Spread Awareness", icon: "📢", key: "awareness" },
                ].map((p) => (
                  <button
                    type="button"
                    key={p.key}
                    onClick={() => handlePledge(p.key)}
                    data-ocid={`action.${p.key === "less" ? "primary_button" : p.key === "recycle" ? "secondary_button" : "toggle"}`}
                    className="flex items-center gap-3 px-7 py-4 rounded-2xl font-semibold text-base transition-all hover:scale-105"
                    style={{
                      background: pledges.includes(p.key)
                        ? "linear-gradient(135deg, #1FA39A, #1E8F86)"
                        : "rgba(255,255,255,0.08)",
                      border: pledges.includes(p.key)
                        ? "1px solid rgba(0,255,204,0.4)"
                        : "1px solid rgba(255,255,255,0.2)",
                      color: pledges.includes(p.key) ? "#fff" : "#C9D6D9",
                      boxShadow: pledges.includes(p.key)
                        ? "0 0 30px rgba(30,163,154,0.4)"
                        : "none",
                    }}
                  >
                    <span className="text-xl">{p.icon}</span>
                    {pledges.includes(p.key) ? `✓ ${p.label}` : p.label}
                  </button>
                ))}
              </div>

              {pledges.length > 0 && (
                <div
                  className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl mb-8"
                  style={{
                    background: "rgba(30,163,154,0.15)",
                    border: "1px solid rgba(0,255,204,0.3)",
                    color: "#00ffcc",
                  }}
                  data-ocid="action.success_state"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">
                    {pledges.length === 3
                      ? "You've made all 3 pledges! 🎉 You're a PlasticFree Champion!"
                      : `You've made ${pledges.length} pledge${pledges.length > 1 ? "s" : ""} — keep going!`}
                  </span>
                </div>
              )}

              <blockquote
                className="font-display font-bold text-2xl md:text-3xl"
                style={{ color: "#F2F6F7", fontStyle: "italic" }}
              >
                "There is no Planet B"
              </blockquote>
              <p className="mt-3 text-sm" style={{ color: "#9FB4BA" }}>
                Every action counts. Start today.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* ===== FOOTER ===== */}
      <footer
        style={{
          borderTop: "1px solid rgba(30,163,154,0.15)",
          padding: "32px 24px",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <div className="flex items-center justify-center gap-2 mb-3">
            <div
              className="p-1.5 rounded-full"
              style={{ background: "rgba(30,163,154,0.2)" }}
            >
              <Leaf className="w-4 h-4" style={{ color: "#1FA39A" }} />
            </div>
            <span
              className="font-display font-bold"
              style={{ color: "#F2F6F7" }}
            >
              PlasticFree<span style={{ color: "#1FA39A" }}>India</span>
            </span>
          </div>
          <p
            style={{
              color: "#9FB4BA",
              fontSize: "13px",
              lineHeight: 1.7,
              marginBottom: "16px",
            }}
          >
            A call to action for a cleaner, greener, plastic-free India.
            Together, we can make a difference.
          </p>
          <p style={{ color: "#5A7A85", fontSize: "12px" }}>
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#1FA39A", textDecoration: "none" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
