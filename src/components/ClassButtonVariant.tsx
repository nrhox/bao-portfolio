export default function ClassButtonVariant(
  variant: "primary" | "secondary",
): string {
  if (variant === "primary")
    return "group flex w-fit items-center border-2 bg-black md:px-5 py-1.5 px-4 md:py-2 text-base md:text-lg font-semibold text-white";
  if (variant === "secondary")
    return "group flex w-fit items-center border-3 bg-white md:px-5 py-1.5 px-4 md:py-2 text-base md:text-lg font-semibold text-black transition duration-150 ease-in-out active:border-purple-600 active:bg-purple-600 active:text-white";
  return "";
}
