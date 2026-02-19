"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { motion } from "framer-motion";

const LeftPart = () => {
  return (
    <div className="text-center sm:text-left">
      <div className="mb-6">
        <span className="text-gray-500 font-light tracking-wide">
          spott<span className="text-purple-400">*</span>
        </span>
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: 0.2,
        }}
        className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-[0.95] tracking-tight"
      >
        Discover &<br />
        create amazing
        <br />
        <span className="bg-linear-to-r from-blue-400 via-purple-400 to-orange-400 bg-clip-text text-transparent">
          events.
        </span>
      </motion.h1>

      <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-lg font-light">
        {"Whether you're hosting or attending, Spott makes every event memorable. Join our community today."
          .split(" ")
          .map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 1 + index * 0.1,
              }}
              className="hover:text-purple-400 transition-colors duration-300"
            >
              {word + " "}
            </motion.span>
          ))}
      </p>

      <Link href="/explore">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 2,
          }}
        >
          <Button size="xl" className={"rounded-full"}>
            Get Started
          </Button>
        </motion.div>
      </Link>
    </div>
  );
};

export default LeftPart;
