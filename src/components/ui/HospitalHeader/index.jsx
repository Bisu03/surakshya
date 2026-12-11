import Image from "next/image";
import { HOSPITAL, HOSPITAL_CONTACT } from "@/lib/hospitalBrand";

// Letterhead shared by every printed receipt, bill and report: logo on the
// left, the nursing home's fixed name, address and contact numbers centred.
export default function HospitalHeader({ className = "" }) {
  return (
    <header
      className={`grid grid-cols-2 items-center gap-x-4 gap-y-1 border-b-2 border-black px-3 py-2 sm:grid-cols-[88px_minmax(0,1fr)_88px] sm:px-6 print:grid-cols-[88px_minmax(0,1fr)_88px] print:px-6 ${className}`}
    >
      <Image
        src={HOSPITAL.logo}
        alt={`${HOSPITAL.name} logo`}
        width={88}
        height={88}
        priority
        className="col-start-1 row-start-1 h-12 w-12 object-contain sm:h-[88px] sm:w-[88px] print:h-[88px] print:w-[88px]"
      />
      <div className="col-span-2 row-start-2 min-w-0 break-words text-center leading-tight [container-type:inline-size] sm:col-span-1 sm:col-start-2 sm:row-start-1 print:col-span-1 print:col-start-2 print:row-start-1">
        <h1 className="whitespace-nowrap font-serif text-[length:min(28px,5.8cqi)] font-bold tracking-wide text-blue-900">
          {HOSPITAL.name}
        </h1>
        <p className="mt-1 text-sm font-semibold text-blue-900">
          {HOSPITAL.places.join(" ★ ")} ★ PIN - {HOSPITAL.pin}
        </p>
        <p className="text-sm text-gray-800">{HOSPITAL_CONTACT}</p>
        <p className="text-xs text-gray-700">Email : {HOSPITAL.email}</p>
      </div>
      {/* Same width as the logo so the name stays centred on the page. */}
      <p className="col-start-2 row-start-1 text-right text-xs font-semibold leading-tight text-gray-800 sm:col-start-3 print:col-start-3">
        License No.
        <br />
        {HOSPITAL.license}
      </p>
    </header>
  );
}
