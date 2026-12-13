export function SkillGroup({
  name,
  skills,
}: {
  name: string;
  skills: string[];
}) {
  if (skills.length === 0) return null;
  return (
    <div className="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)]">
      <h3 className="font-medium">{name}</h3>
      <ul translate="no" className="flex flex-wrap gap-2 text-sm">
        {skills.map((skill) => (
          <li key={skill} className="rounded-md border bg-card px-2.5 py-1">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
