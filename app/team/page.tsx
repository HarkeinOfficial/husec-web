import Image from "next/image";
import { supabase } from "@/lib/supabase";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  avatar_url: string;
};

async function getTeamMembers(): Promise<TeamMember[]> {
  const { data, error } = await supabase
    .from("team_members")
    .select("id, name, role, department, bio, avatar_url");

  if (error) {
    console.error("Error fetching team members:", error.message);
    return [];
  }

  return data ?? [];
}

export default async function TeamPage() {
  const teamMembers = await getTeamMembers();

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold text-foreground">Our Team</h1>
          <p className="mt-3 text-muted-foreground">
            The people building the HuSec Protocol.
          </p>
        </div>

        {teamMembers.length === 0 ? (
          <p className="text-center text-muted-foreground">
            No team members found.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-[#A78BFA]/40"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full border border-border">
                    <Image
                      src={member.avatar_url || "/placeholder-avatar.png"}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-sm text-[#A78BFA]">{member.role}</p>
                  </div>
                </div>

                <span className="mt-4 inline-block rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                  {member.department}
                </span>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}