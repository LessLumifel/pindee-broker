import Link from "next/link";

type FloatingActionsProps = {
  lineId: string;
};

export function FloatingActions({ lineId }: FloatingActionsProps) {
  return (
    <>
      <Link
        href={`https://line.me/R/ti/p/${lineId.replace("@", "")}`}
        className="fixed bottom-22 right-4 z-40 inline-flex h-12 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-white shadow-lg hover:bg-primary-strong"
      >
        LINE ติดต่อเรา
      </Link>
      <Link
        href="/claim/car"
        className="fixed bottom-4 right-4 z-40 inline-flex h-14 items-center justify-center rounded-full bg-danger px-5 text-sm font-semibold text-white shadow-lg lg:hidden"
      >
        แจ้งเคลม/เหตุฉุกเฉิน
      </Link>
    </>
  );
}
