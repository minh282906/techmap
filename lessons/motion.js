LESSONS["motion"] = [
    ["Dùng Motion trong React", "Using Motion in React", [
      ["Hiện ra từ từ", "Fading in",
        "`initial` là lúc đầu, `animate` là lúc cuối.",
        "`initial` is the start and `animate` the end.",
        [[`import { motion } from "motion/react";

export function Card({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.div>
  );
}`, "", "js"]]],
      ["Chuyển động khi biến mất", "Animating on exit",
        "React xóa phần tử ngay lập tức, `AnimatePresence` giữ nó lại tới khi chạy xong `exit`.",
        "React removes elements at once; `AnimatePresence` keeps them until `exit` finishes.",
        [[`import { AnimatePresence, motion } from "motion/react";

export function Toast({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          key={message}
          role="status"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}`, "", "js"]]],
      ["Tôn trọng người không thích chuyển động", "Respecting reduced motion",
        "Người bật \"giảm chuyển động\" trong máy sẽ chỉ thấy mờ dần.",
        "People who turn on \"reduce motion\" will see only fades.",
        [[`import { MotionConfig } from "motion/react";

export function App({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}`, "", "js"]]]
    ]]
];
