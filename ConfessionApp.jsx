import { useState } from "react";
import { motion } from "framer-motion";

export default function ConfessionGame() {
  const [noClicks, setNoClicks] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const handleNo = () => {
    if (noClicks < 5) setNoClicks(noClicks + 1);
  };

  const handleYes = () => {
    setAccepted(true);
  };

  const noScale = Math.max(1 - noClicks * 0.15, 0);
  const yesScale = 1 + noClicks * 0.25;

  return (
    <div
      className="h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
        position: "fixed",
        top: 0,
        left: 0,
        background: "linear-gradient(135deg, #F8C8DC, #FFB6C1)",
        overflow: "hidden",
        zIndex: 9999,
        fontFamily: "'Press Start 2P', monospace",
      }}
    >
      {/* Floating purple hearts */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "-10%", opacity: 0.6 }}
            transition={{
              duration: 6 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
            className="absolute text-purple-400 text-2xl"
            style={{ left: `${Math.random() * 100}%` }}
          >
            💜
          </motion.div>
        ))}
      </div>

      {!accepted ? (
        <>
          {/* 中文问题 */}
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-4xl md:text-5xl mb-12 font-black leading-tight"  // Slightly smaller for Chinese
            style={{
              color: "#8B5CF6",
              textShadow: "3px 3px 0px #4C1D95, 6px 6px 0px #581C87",
              fontFamily: "'Noto Sans SC', 'Microsoft YaHei', sans-serif",  // Chinese font
              letterSpacing: "0.02em",
            }}
          >
            你爱我吗？
          </motion.h1>

          <div className="flex gap-8">
            {/* 是按钮 */}
            <motion.button
              onClick={handleYes}
              whileHover={{ scale: yesScale + 0.1 }}
              animate={{ scale: yesScale }}
              style={{
                padding: "12px 20px",
                fontSize: "3rem",              // Big Chinese text
                background: "linear-gradient(145deg, #A78BFA, #8B5CF6)",
                color: "white",
                borderRadius: "50px",
                boxShadow: "0 0 40px rgba(139,92,246,0.9), inset 0 0 20px rgba(255,255,255,0.2)",
                minWidth: "140px",
                minHeight: "140px",
                fontFamily: "'Noto Sans SC', 'Microsoft YaHei', sans-serif",  // Chinese font
                textShadow: "2px 2px 0px #4C1D95",
                border: "3px solid #C4B5FD",
                fontWeight: "900",
                lineHeight: 1,
              }}
            >
              是
            </motion.button>

            {/* 否按钮 */}
            {noClicks < 5 && (
              <motion.button
                onClick={handleNo}
                whileHover={{ scale: noScale + 0.05 }}
                animate={{ scale: noScale }}
                style={{
                  padding: "12px 20px",
                  fontSize: "3rem",              // Big Chinese text
                  background: "linear-gradient(145deg, #A78BFA, #8B5CF6)",
                  color: "white",
                  borderRadius: "50px",
                  opacity: 0.9,
                  boxShadow: "0 0 40px rgba(139,92,246,0.7), inset 0 0 20px rgba(255,255,255,0.2)",
                  minWidth: "140px",
                  minHeight: "140px",
                  fontFamily: "'Noto Sans SC', 'Microsoft YaHei', sans-serif",  // Chinese font
                  textShadow: "2px 2px 0px #4C1D95",
                  border: "3px solid #C4B5FD",
                  fontWeight: "900",
                  lineHeight: 1,
                }}
              >
                否
              </motion.button>
            )}
          </div>
        </>
      ) : (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          {/* 中文胜利消息 */}
          <h1 className="text-4xl md:text-5xl font-black mb-8 leading-tight"
            style={{
              color: "#8B5CF6",
              textShadow: "4px 4px 0px #4C1D95, 8px 8px 0px #581C87",
              fontFamily: "'Noto Sans SC', 'Microsoft YaHei', sans-serif",  // Chinese font
              letterSpacing: "0.01em",
            }}
          >
            我就知道你爱我！！
          </h1>
          
          <p className="text-xl md:text-2xl opacity-90 font-bold mb-8"
            style={{
              color: "#A78BFA",
              fontFamily: "'Noto Sans SC', 'Microsoft YaHei', sans-serif",  // Chinese font
              textShadow: "2px 2px 0px #4C1D95",
            }}
          >
            嘿嘿，被我抓到了 😳💜
          </p>
        </motion.div>
      )}
    </div>
  );
}