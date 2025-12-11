import ClassButtonVariant from "./ClassButtonVariant";

export default function NotFoundComponent() {
  return (
    <div className="flex min-h-[90vh] flex-col items-center justify-center px-4 text-center">
      <pre className="text-4xl leading-none font-bold select-none md:text-6xl">
        ¯\_(ツ)_/¯
      </pre>

      <h1 className="mt-6 text-2xl font-semibold text-gray-800 md:text-4xl">
        Halaman Tidak Ditemukan
      </h1>

      <p className="my-2 max-w-md text-gray-500">
        Halaman mungkin sudah dihapus atau dipindahkan secara permanen
      </p>

      <div className="mt-5">
        <a
          href="/"
          draggable={false}
          className={ClassButtonVariant("secondary")}
        >
          Go Back Home
        </a>
      </div>
    </div>
  );
}
