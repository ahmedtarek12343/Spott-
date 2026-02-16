import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b">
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
          <div className="">asdas</div>
        </div>

        {/* Mobile Menu */}
      </nav>

      {/* Modals */}
    </>
  );
};

export default Header;
