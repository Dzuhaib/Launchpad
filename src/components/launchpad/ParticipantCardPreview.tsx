import Image from "next/image";
import { LAUNCHPAD } from "@/data/launchpadData";

const SAMPLE_PARTICIPANT = {
  name: "Faiza Faisal",
  initials: "FF",
  participantId: `${LAUNCHPAD.participantPrefix}-012282`,
} as const;

export function ParticipantCardPreview() {
  return (
    <div
      className="relative aspect-[1080/1350] w-full [container-type:inline-size]"
      aria-label={`Sample ${LAUNCHPAD.name} solo participant card for ${SAMPLE_PARTICIPANT.name}`}
    >
      <div className="absolute inset-0 overflow-hidden rounded-[4.4cqw] border border-[#D98A63]/75 bg-[#112B24] text-[#F8F3EA] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)]">
        <div className="absolute left-[60.19cqw] top-[-13.89cqw] h-[51.85cqw] w-[51.85cqw] rounded-full bg-[#BE5A38]/[0.13]" />
        <div className="absolute left-[-24.07cqw] top-[61.11cqw] h-[59.26cqw] w-[59.26cqw] rounded-full bg-[#79A58D]/[0.11]" />
        <div className="absolute left-[80.56cqw] top-[54.63cqw] h-[31.48cqw] w-[31.48cqw] rounded-full bg-[#BE5A38]/[0.08]" />

        <div className="absolute left-[60cqw] top-[-4.26cqw] h-[44.81cqw] w-[44.81cqw] rounded-full border border-[#F8F3EA]/[0.05]" />
        <div className="absolute left-[64.07cqw] top-[-0.19cqw] h-[36.67cqw] w-[36.67cqw] rounded-full border border-[#F8F3EA]/[0.06]" />
        <div className="absolute left-[-6.11cqw] top-[42.59cqw] h-[27.78cqw] w-[27.78cqw] rounded-full border border-[#F8F3EA]/[0.045]" />
        <div className="absolute left-[-11.2cqw] top-[37.5cqw] h-[37.96cqw] w-[37.96cqw] rounded-full border border-[#F8F3EA]/[0.035]" />

        <div className="absolute left-[68.89cqw] top-[4.44cqw] h-[27.41cqw] w-[27.41cqw] rounded-full border border-[#F8F3EA]/[0.12]" />
        <div className="absolute left-[69.81cqw] top-[5.37cqw] h-[25.56cqw] w-[25.56cqw] rounded-full border-[0.28cqw] border-[#BE5A38]/70" />

        <div className="absolute left-[71.48cqw] top-[7.04cqw] flex h-[22.22cqw] w-[22.22cqw] items-center justify-center rounded-full border-[0.19cqw] border-[#F8F3EA]/35 bg-[radial-gradient(circle_at_35%_25%,#D97A55_0%,#BE5A38_55%,#9D4226_100%)]">
          <span className="select-none font-sans text-[7.4cqw] font-extrabold leading-none tracking-[-0.02em] text-[#F8F3EA]">
            {SAMPLE_PARTICIPANT.initials}
          </span>
        </div>

        <div className="absolute left-[6.67cqw] top-[6.67cqw] h-[9.63cqw] w-[27.78cqw] rounded-[2.22cqw] bg-[#F5EFE4]" />
        <Image
          src="/logo/logo.png"
          alt="AIVIZED"
          width={600}
          height={200}
          priority
          className="absolute left-[8.89cqw] top-[7.59cqw] h-[7.78cqw] w-[23.33cqw] object-contain"
        />

        <p className="absolute inset-x-0 top-[32.2cqw] whitespace-nowrap text-center font-serif text-[5.95cqw] font-semibold leading-none tracking-[-0.02em] text-[#F8F3EA]">
          AIVIZED LAUNCHPAD {LAUNCHPAD.year}
        </p>

        <div className="absolute left-[47.41cqw] top-[40.56cqw] h-[0.28cqw] w-[5.19cqw] rounded-full bg-[#BE5A38]" />

        <p className="absolute inset-x-0 top-[42.3cqw] text-center font-sans text-[1.76cqw] font-bold uppercase leading-none tracking-[0.17em] text-[#F0B59C]">
          Solo Participant Card
        </p>

        <p className="absolute inset-x-0 top-[46.1cqw] whitespace-nowrap text-center font-serif text-[8.15cqw] font-semibold leading-none tracking-[-0.015em] text-[#F8F3EA]">
          {SAMPLE_PARTICIPANT.name}
        </p>

        <p className="absolute inset-x-0 top-[84.8cqw] text-center font-sans text-[1.5cqw] font-semibold leading-none tracking-[0.01em] text-[#D9C9B7]/90">
          {LAUNCHPAD.tagline}
        </p>

        <div className="absolute inset-x-0 bottom-0 top-[92.59cqw] rounded-t-[3.89cqw] bg-[#F3EBDD]" />

        <p className="absolute left-[6.67cqw] top-[98.5cqw] font-sans text-[1.2cqw] font-bold uppercase leading-none tracking-[0.28em] text-[#68766E]">
          Participant ID
        </p>
        <p className="absolute left-[6.67cqw] top-[102.6cqw] font-mono text-[3.5cqw] font-semibold leading-none tracking-[0.05em] text-[#112B24]">
          {SAMPLE_PARTICIPANT.participantId}
        </p>

        <div className="absolute left-[6.67cqw] top-[108.7cqw] flex items-center gap-[1.11cqw]">
          <span className="inline-flex h-[4.44cqw] items-center gap-[0.85cqw] rounded-full bg-[#BE5A38] px-[2.1cqw] font-sans text-[1.25cqw] font-bold uppercase leading-none tracking-[0.18em] text-[#F8F3EA]">
            <span className="h-[0.42cqw] w-[0.42cqw] rounded-full bg-[#F8F3EA]" />
            Registered
          </span>
          <span className="inline-flex h-[4.44cqw] items-center rounded-full bg-[#112B24] px-[1.8cqw] font-sans text-[1.25cqw] font-bold uppercase leading-none tracking-[0.18em] text-[#F8F3EA]">
            Solo Participant
          </span>
        </div>

        <div className="absolute left-[6.67cqw] top-[116.8cqw] h-[0.14cqw] w-[60cqw] bg-[#112B24]/15" />

        <p className="absolute left-[6.67cqw] top-[119.1cqw] font-sans text-[1.55cqw] font-bold leading-none tracking-[0.02em] text-[#112B24]">
          launchpad.aivized.com
        </p>
        <p className="absolute left-[6.67cqw] top-[122cqw] font-sans text-[1.05cqw] font-semibold uppercase leading-none tracking-[0.16em] text-[#68766E]">
          AIVIZED · AI Launchpad {LAUNCHPAD.year}
        </p>

        <a
          href="#register"
          aria-label="Open the Launchpad registration form"
          className="absolute left-[72.96cqw] top-[97.04cqw] block h-[20.37cqw] w-[20.37cqw] rounded-[2.04cqw] border border-[#112B24]/10 bg-white p-[1.48cqw] shadow-[0_0.5cqw_1.5cqw_rgba(17,43,36,0.12)] transition-transform duration-300 hover:scale-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[0.4cqw] focus-visible:outline-[#BE5A38]"
        >
          <Image
            src="/launchpad-register-qr.svg"
            alt={`QR code to register for ${LAUNCHPAD.name}`}
            width={188}
            height={188}
            unoptimized
            className="h-full w-full"
          />
        </a>
        <p className="absolute left-[72.96cqw] top-[119.2cqw] w-[20.37cqw] text-center font-sans text-[1.2cqw] font-bold uppercase leading-none tracking-[0.2em] text-[#112B24]">
          Scan to Register
        </p>
        <p className="absolute left-[72.96cqw] top-[121.4cqw] w-[20.37cqw] text-center font-sans text-[1.25cqw] font-medium leading-none text-[#5D6F67]">
          {LAUNCHPAD.cardTagline}
        </p>
      </div>
    </div>
  );
}
