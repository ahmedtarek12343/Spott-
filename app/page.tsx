import LeftPart from "@/components/Hero/LeftPart";
import RightPart from "@/components/Hero/RightPart";

export default function LandingPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="pb-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left content */}
          <LeftPart />
          {/* Right - 3D Phone Mockup */}
          <RightPart />
        </div>
      </section>
    </div>
  );
}
