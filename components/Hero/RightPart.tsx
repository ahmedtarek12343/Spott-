"use client";
import { motion } from "framer-motion";
import LazyImage from "../LazyImage";

const RightPart = () => {
  return (
    <motion.div
      initial={{ y: 20 }}
      animate={{ y: 0 }}
      transition={{
        duration: 1,
        ease: "linear",
        repeat: Infinity,
        repeatType: "reverse",
      }}
      className="relative block"
    >
      <LazyImage
        src="/hero.png"
        alt="react meetup"
        width={700}
        height={700}
        className="w-full h-auto"
      />
    </motion.div>
  );
};

export default RightPart;
