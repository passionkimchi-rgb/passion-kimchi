"use client";

import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
    return (
        <main className="success-page">
            <section className="hero" style={{ marginTop: 0 }}>
                <div className="hero-content" style={{ textAlign: "center", display: "block" }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <CheckCircle size={80} color="#FF4444" style={{ margin: "0 auto 2rem" }} />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{ fontSize: "4rem", marginBottom: "1.5rem" }}
                    >
                        Thank You for Your <span className="highlight">Passion!</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        style={{ fontSize: "1.4rem", color: "#666", marginBottom: "3rem", maxWidth: "600px", margin: "0 auto 3rem" }}
                    >
                        Your order has been received and is being prepared with care. We'll notify you once your authentic kimchi is on its way.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="hero-buttons"
                        style={{ justifyContent: "center" }}
                    >
                        <Link href="/" className="btn-primary">
                            Back to Store <ArrowRight size={20} style={{ marginLeft: "10px", display: "inline" }} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            <style jsx global>{`
        .success-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #fff;
        }
      `}</style>
        </main>
    );
}
