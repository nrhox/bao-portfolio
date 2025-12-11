export default function Footer() {
  return (
    <footer className="border-t-3 border-t-black bg-white">
      <div className="container mx-auto px-5 py-4 md:py-8">
        <div className="text-center text-base font-semibold md:text-xl">
          &#169;{new Date().getFullYear()} Jalu Nugroho - All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
