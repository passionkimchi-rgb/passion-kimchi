"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Lock, Tag, ChevronRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
    emoji: string;
}

// Demo cart items — in production these come from global state / URL params
const DEMO_ITEMS: CartItem[] = [
    { id: 1, name: "Traditional Napa Cabbage", price: 25000, quantity: 2, emoji: "🥬" },
    { id: 6, name: "Premium Gift Set", price: 95000, quantity: 1, emoji: "🥗" },
];

export default function CheckoutPage() {
    const [step, setStep] = useState<"customer" | "delivery" | "payment">("customer");
    const [promoOpen, setPromoOpen] = useState(false);
    const [promoCode, setPromoCode] = useState("");
    const [promoApplied, setPromoApplied] = useState(false);
    const [form, setForm] = useState({
        email: "", firstName: "", lastName: "", phone: "",
        address: "", city: "", state: "", zip: "", country: "United States",
    });

    const subtotal = DEMO_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 50000 ? 0 : 3000;
    const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
    const total = subtotal + shipping - discount;

    const handleField = (key: string, val: string) =>
        setForm((prev) => ({ ...prev, [key]: val }));

    const handleApplyPromo = () => {
        if (promoCode.trim().toUpperCase() === "KIMCHI10") setPromoApplied(true);
        else alert("Invalid promo code. Try KIMCHI10!");
    };

    return (
        <div style={{ minHeight: "100vh", background: "#fff", fontFamily: "var(--font-inter, Inter, sans-serif)" }}>
            {/* Minimal Header */}
            <header style={{
                borderBottom: "1px solid #ECECEC",
                padding: "1.2rem 2rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                position: "sticky",
                top: 0,
                background: "rgba(255,255,255,0.97)",
                backdropFilter: "blur(10px)",
                zIndex: 100,
            }}>
                <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#666", textDecoration: "none", fontSize: "0.9rem" }}>
                    <ArrowLeft size={16} />
                    Continue Shopping
                </Link>
                <div style={{ fontSize: "1.4rem", fontWeight: 900, letterSpacing: "-1px" }}>
                    KIMCHI<span style={{ color: "#FF4444" }}>.</span>
                </div>
                <div style={{ width: 120 }} />
            </header>

            {/* Main Layout */}
            <div style={{
                maxWidth: 1100,
                margin: "0 auto",
                display: "grid",
                gridTemplateColumns: "1fr 420px",
                gap: "0",
                minHeight: "calc(100vh - 65px)",
            }}>
                {/* LEFT: Form */}
                <div style={{ padding: "3rem 4rem 3rem 2rem", borderRight: "1px solid #ECECEC" }}>
                    {/* Step Indicators */}
                    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "2.5rem" }}>
                        {(["customer", "delivery", "payment"] as const).map((s, i) => (
                            <span key={s} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                                <span style={{
                                    fontSize: "0.85rem",
                                    fontWeight: step === s ? 700 : 400,
                                    color: step === s ? "#000" : "#999",
                                    cursor: "pointer",
                                    textTransform: "capitalize",
                                }} onClick={() => setStep(s)}>{s}</span>
                                {i < 2 && <ChevronRight size={14} color="#ccc" />}
                            </span>
                        ))}
                    </div>

                    <motion.div
                        key={step}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {step === "customer" && (
                            <div>
                                <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "1.5rem" }}>Customer Details</h2>
                                <p style={{ fontSize: "0.9rem", color: "#666", marginBottom: "1.5rem" }}>
                                    Already have an account? <a href="#" style={{ color: "#000", fontWeight: 600 }}>Log in</a>
                                </p>
                                <InputField label="Email address" type="email" value={form.email} onChange={(v) => handleField("email", v)} />
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                    <InputField label="First name" value={form.firstName} onChange={(v) => handleField("firstName", v)} />
                                    <InputField label="Last name" value={form.lastName} onChange={(v) => handleField("lastName", v)} />
                                </div>
                                <InputField label="Phone number" type="tel" value={form.phone} onChange={(v) => handleField("phone", v)} />
                                <ActionButton label="Continue to Delivery" onClick={() => setStep("delivery")} />
                            </div>
                        )}

                        {step === "delivery" && (
                            <div>
                                <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "1.5rem" }}>Delivery Details</h2>
                                <div style={{ marginBottom: "1rem" }}>
                                    <label style={labelStyle}>Country / Region</label>
                                    <select
                                        value={form.country}
                                        onChange={(e) => handleField("country", e.target.value)}
                                        style={{ ...inputStyle, background: "url(\"data:image/svg+xml,...\") no-repeat right 12px center", appearance: "none" }}
                                    >
                                        <option>United States</option>
                                        <option>South Korea</option>
                                        <option>Canada</option>
                                        <option>Australia</option>
                                    </select>
                                </div>
                                <InputField label="Street address" value={form.address} onChange={(v) => handleField("address", v)} />
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 120px", gap: "1rem" }}>
                                    <InputField label="City" value={form.city} onChange={(v) => handleField("city", v)} />
                                    <InputField label="State" value={form.state} onChange={(v) => handleField("state", v)} />
                                    <InputField label="ZIP" value={form.zip} onChange={(v) => handleField("zip", v)} />
                                </div>
                                <div style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}>
                                    <p style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "1rem" }}>Delivery Method</p>
                                    <label style={{
                                        display: "flex", alignItems: "center", justifyContent: "space-between",
                                        padding: "1rem", border: "2px solid #000", cursor: "pointer", background: "#F8F8F8",
                                    }}>
                                        <span>
                                            <span style={{ fontWeight: 600 }}>Standard Delivery</span>
                                            <span style={{ color: "#666", fontSize: "0.85rem", display: "block" }}>3–5 business days</span>
                                        </span>
                                        <span style={{ fontWeight: 700 }}>{shipping === 0 ? "FREE" : `₩${shipping.toLocaleString()}`}</span>
                                    </label>
                                </div>
                                <ActionButton label="Continue to Payment" onClick={() => setStep("payment")} />
                            </div>
                        )}

                        {step === "payment" && (
                            <div>
                                <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "1.5rem" }}>Payment</h2>
                                <p style={{ fontSize: "0.85rem", color: "#888", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                                    <Lock size={13} /> All transactions are encrypted and secure
                                </p>
                                <InputField label="Card number" placeholder="1234 5678 9012 3456" value="" onChange={() => { }} />
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                    <InputField label="Expiry date" placeholder="MM / YY" value="" onChange={() => { }} />
                                    <InputField label="Security code" placeholder="CVC" value="" onChange={() => { }} />
                                </div>
                                <InputField label="Name on card" value="" onChange={() => { }} />
                                <ActionButton
                                    label={`Place Order · ₩${total.toLocaleString()}`}
                                    onClick={() => alert("Order placed! (Connect your real Stripe key in .env.local to accept payments)")}
                                />
                            </div>
                        )}
                    </motion.div>

                    {/* Secure footer */}
                    <div style={{ marginTop: "3rem", display: "flex", alignItems: "center", gap: "0.5rem", color: "#aaa", fontSize: "0.82rem" }}>
                        <Lock size={13} />
                        Secure checkout · All major cards accepted
                    </div>
                </div>

                {/* RIGHT: Order Summary */}
                <div style={{ background: "#F8F8F8", padding: "3rem 2rem 3rem 2.5rem", borderLeft: "1px solid #ECECEC" }}>
                    <div style={{ position: "sticky", top: "5rem" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                            <h3 style={{ fontSize: "1.1rem", fontWeight: 700 }}>Order Summary</h3>
                            <Link href="/" style={{ fontSize: "0.82rem", color: "#666", textDecoration: "underline" }}>Edit</Link>
                        </div>

                        {/* Items */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
                            {DEMO_ITEMS.map((item) => (
                                <div key={item.id} style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                                    <div style={{ position: "relative", flexShrink: 0 }}>
                                        <div style={{
                                            width: 56, height: 56, background: "#fff", border: "1px solid #ECECEC",
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            fontSize: "1.8rem", borderRadius: 4,
                                        }}>{item.emoji}</div>
                                        <span style={{
                                            position: "absolute", top: -8, right: -8, background: "#000", color: "#fff",
                                            fontSize: "0.7rem", fontWeight: 700, width: 20, height: 20,
                                            borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                                        }}>{item.quantity}</span>
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{item.name}</p>
                                    </div>
                                    <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>₩{(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                            ))}
                        </div>

                        {/* Promo code */}
                        <div style={{ marginBottom: "1.5rem" }}>
                            <button
                                onClick={() => setPromoOpen(!promoOpen)}
                                style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.4rem", color: "#555", fontSize: "0.88rem" }}
                            >
                                <Tag size={14} /> Enter a promo code
                            </button>
                            {promoOpen && (
                                <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                                    <input
                                        value={promoCode}
                                        onChange={(e) => setPromoCode(e.target.value)}
                                        placeholder="e.g. KIMCHI10"
                                        style={{ ...inputStyle, flex: 1, fontSize: "0.88rem" }}
                                    />
                                    <button onClick={handleApplyPromo} style={{
                                        background: "#000", color: "#fff", border: "none", padding: "0 1rem",
                                        fontWeight: 600, cursor: "pointer", fontSize: "0.85rem",
                                    }}>Apply</button>
                                </div>
                            )}
                            {promoApplied && (
                                <p style={{ fontSize: "0.82rem", color: "green", marginTop: "0.4rem" }}>✓ 10% discount applied!</p>
                            )}
                        </div>

                        <div style={{ borderTop: "1px solid #DEDEDE", paddingTop: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                            <SummaryRow label="Subtotal" value={`₩${subtotal.toLocaleString()}`} />
                            {promoApplied && <SummaryRow label="Discount (10%)" value={`−₩${discount.toLocaleString()}`} color="green" />}
                            <SummaryRow label="Delivery" value={shipping === 0 ? "FREE" : `₩${shipping.toLocaleString()}`} />
                            <div style={{ borderTop: "1px solid #DEDEDE", paddingTop: "1rem", marginTop: "0.5rem", display: "flex", justifyContent: "space-between" }}>
                                <span style={{ fontWeight: 800, fontSize: "1.1rem" }}>Total</span>
                                <span style={{ fontWeight: 800, fontSize: "1.1rem" }}>₩{total.toLocaleString()}</span>
                            </div>
                        </div>

                        <div style={{ marginTop: "2rem", borderTop: "1px solid #DEDEDE", paddingTop: "1.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                            <a href="/contact" style={{ fontSize: "0.82rem", color: "#888", textDecoration: "underline" }}>Contact Us</a>
                            <a href="#" style={{ fontSize: "0.82rem", color: "#888", textDecoration: "underline" }}>Shipping Policy</a>
                            <a href="#" style={{ fontSize: "0.82rem", color: "#888", textDecoration: "underline" }}>Return Policy</a>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .checkout-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}

// --- Sub-components ---
const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.9rem 1rem",
    border: "1.5px solid #DEDEDE",
    fontSize: "0.95rem",
    outline: "none",
    background: "#fff",
    transition: "border-color 0.2s",
    borderRadius: 2,
};

const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.82rem",
    fontWeight: 600,
    color: "#333",
    marginBottom: "0.4rem",
};

function InputField({ label, type = "text", value, onChange, placeholder }: {
    label: string; type?: string; value: string; onChange: (v: string) => void; placeholder?: string;
}) {
    return (
        <div style={{ marginBottom: "1rem" }}>
            <label style={labelStyle}>{label}</label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#000")}
                onBlur={(e) => (e.target.style.borderColor = "#DEDEDE")}
            />
        </div>
    );
}

function ActionButton({ label, onClick }: { label: string; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            style={{
                width: "100%", background: "#000", color: "#fff", padding: "1.1rem",
                border: "none", fontWeight: 700, fontSize: "1rem", cursor: "pointer",
                marginTop: "0.5rem", transition: "background 0.2s", letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.background = "#FF4444")}
            onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.background = "#000")}
        >
            {label}
        </button>
    );
}

function SummaryRow({ label, value, color = "#444" }: { label: string; value: string; color?: string }) {
    return (
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
            <span style={{ color: "#666" }}>{label}</span>
            <span style={{ fontWeight: 600, color }}>{value}</span>
        </div>
    );
}
