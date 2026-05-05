import { MEMBER_TRAINING_ITEMS } from "@/lib/site-content";

export default function MemberTrainingPage() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {MEMBER_TRAINING_ITEMS.map((item) => (
        <div key={item.title} className="card-base">
          <p className="text-sm font-semibold text-primary">{item.level}</p>
          <h2 className="mt-3 text-xl font-semibold text-foreground">{item.title}</h2>
          <p className="mt-4 text-sm text-muted">ระยะเวลา {item.duration}</p>
        </div>
      ))}
    </div>
  );
}
