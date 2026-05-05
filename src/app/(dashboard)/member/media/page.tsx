import { MEMBER_MEDIA_LIBRARY } from "@/lib/site-content";

export default function MemberMediaPage() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {MEMBER_MEDIA_LIBRARY.map((item) => (
        <div key={item.title} className="card-base">
          <h2 className="text-xl font-semibold text-foreground">{item.title}</h2>
          <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
