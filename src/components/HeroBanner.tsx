
import HeroBannerImage from "../assets/banner-stack.png";

export default function HeroBanner() {
  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-8">

        {/* Left Content */}
        <div className="max-w-2xl">
          <h1 className="text-4xl leading-[1.08] font-extrabold tracking-tight text-[#111827] sm:text-5xl lg:text-[52px]">
            Build Your Ideal
            <span className="block bg-linear-to-r from-[#ff5733] via-[#ed267b] to-[#8739e8] bg-clip-text text-transparent">
              Development Stack
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-6 text-[#64748b] sm:text-[15px]">
            Explore frontend, backend, database, and tooling options.
            Compare them side by side, and put together the stack that
            fits your next project.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">

            <a
              href="#technologies"
              className="inline-flex min-h-10 items-center justify-center rounded-md bg-linear-to-r from-[#ff6336] to-[#ed398b] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:text-sm"
            >
              Explore Technologies
            </a>

            <a
              href="#about"
              className="inline-flex min-h-10 items-center justify-center rounded-md border border-[#e2e8f0] bg-white px-5 py-2 text-xs font-medium text-[#475569] transition hover:border-[#cbd5e1] hover:bg-slate-50 sm:text-sm"
            >
              Learn More
            </a>

          </div>
        </div>

        {/* Right Side - Banner Image */}
        <div className="flex items-center justify-center">
          <img
            src={HeroBannerImage}
            alt="Development stack illustration"
            className="h-auto w-full max-w-xl object-contain"
          />
        </div>

      </div>
    </section>
  );
}
