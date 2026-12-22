/** Marks information the brand still has to supply, so nothing invented slips in. */
export default function Pending({ children }) {
  return <span className="inline-block rounded-lg sm:whitespace-nowrap border-2 border-dashed border-current px-2 py-0.5 text-base font-semibold lg:text-sm">{children}</span>
}
