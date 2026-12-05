import { Badge } from "@/components/ui/badge";

export function SkillGroup({
  name,
  skills,
  note,
}: {
  name: string;
  skills: string[];
  note?: string;
}) {
  if (skills.length === 0 && !note) return null;
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-medium text-foreground">{name}</h3>
      {note ? (
        <p className="text-xs leading-relaxed text-foreground/80">{note}</p>
      ) : null}
      <div className="flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <Badge
            key={skill}
            variant="outline"
            className="rounded-md border-border/80 bg-background px-2 py-0.5 font-normal"
          >
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  );
}
