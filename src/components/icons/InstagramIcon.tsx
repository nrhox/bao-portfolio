import type { tPropsIcon } from "../../types/icon";

export default function InstagramIcon({ className, strokeWidth }: tPropsIcon) {
  return (
    <svg
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      strokeWidth={strokeWidth}
      className={className}
      viewBox="0 0 48 48"
    >
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        d="M34 6H14a8 8 0 0 0-8 8v20a8 8 0 0 0 8 8h20a8 8 0 0 0 8-8V14a8 8 0 0 0-8-8Z"
      ></path>
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        d="M24 32a8 8 0 1 0 0-16a8 8 0 0 0 0 16Z"
      ></path>
      <path fill="currentColor" d="M35 15a2 2 0 1 0 0-4a2 2 0 0 0 0 4"></path>
    </svg>
  );
}
