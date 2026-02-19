"use client";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  useAuth,
  UserButton,
} from "@clerk/nextjs";
import { BarLoader } from "react-spinners";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "./ui/button";
import { Authenticated, Unauthenticated } from "convex/react";
import { useStoreUser } from "@/hooks/useStoreUser";
import { useState } from "react";
import { Calendar, Plus, Ticket } from "lucide-react";
import { motion } from "framer-motion";

const Header = () => {
  const { isLoading } = useStoreUser();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  return (
    <>
      <motion.nav
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/spott.png"
              alt="Logo"
              width={500}
              height={500}
              className="h-11 w-full"
            />
          </Link>
          {/* Search and Location - Desktop */}
          <div className="">asdas</div>
          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            <Unauthenticated>
              <SignInButton mode="modal">
                <Button variant="ghost">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button>Sign Up</Button>
              </SignUpButton>
            </Unauthenticated>
            <Link
              href={"/explore"}
              className={buttonVariants({ variant: "ghost" }) + " mr-2"}
            >
              Explore
            </Link>{" "}
            <Button
              variant={"ghost"}
              size={"sm"}
              onClick={() => setShowUpgradeModal(true)}
              className="mr-2"
            >
              Pricing
            </Button>{" "}
            {/* Show the user button when the user is signed in */}{" "}
            <Authenticated>
              <Link
                href={"/create-event"}
                className={buttonVariants() + " mr-2"}
              >
                <Plus className="w-4 h-4" />
                <span className="hidden md:block">Create Event</span>
              </Link>{" "}
              <UserButton>
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="My Tickets"
                    labelIcon={<Ticket size={16} />}
                    href="/my-tickets"
                  ></UserButton.Link>
                  <UserButton.Link
                    label="My Events"
                    labelIcon={<Calendar size={16} />}
                    href="/my-events"
                  ></UserButton.Link>
                </UserButton.MenuItems>
              </UserButton>
            </Authenticated>
          </div>
        </div>

        {/* Loader */}
        {isLoading && (
          <div className="absolute bottom-0 left-0 w-full">
            <BarLoader width={"100%"} color="#a855f7" />
          </div>
        )}
        {/* Mobile Menu */}
      </motion.nav>

      {/* Modals */}
    </>
  );
};

export default Header;
