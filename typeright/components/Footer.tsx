import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full min-h-[37px] bg-white border-t border-[#E4EBE5] mt-auto">
      <div className="max-w-[1440px] mx-auto px-6 md:px-[76px] py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#738176]">
        <p>© 2026 TypeRight. Practice makes progress.</p>
        <div className="flex items-center gap-8">
          <Link href="/#privacy" className="hover:text-[#203B2B]">Privacy</Link>
          <Link href="/#terms" className="hover:text-[#203B2B]">Terms</Link>
          <Link href="/#help" className="hover:text-[#203B2B]">Help Center</Link>
          <Link href="/#contact" className="hover:text-[#203B2B]">Contact</Link>
        </div>
      </div>
    </footer>
  );
}