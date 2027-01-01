import { useUsers } from "@/context/users/UsersContext";

function UsersStats() {
  const { candidates, applications, avgScore } = useUsers();
  return (
    <div className="grid grid-cols-3 mt-6">
      <div className="border-3 border-border p-6">
        <p className="font-mono text-3xl font-bold">{candidates.length}</p>
        <p className="font-mono text-xs text-muted-foreground mt-1">
          TOTAL USERS
        </p>
      </div>
      <div className="border-3 border-l-0 border-border p-6">
        <p className="font-mono text-3xl font-bold">{applications.length}</p>
        <p className="font-mono text-xs text-muted-foreground mt-1">
          TOTAL APPLICATIONS
        </p>
      </div>
      <div className="border-3 border-l-0 border-border p-6">
        <p className="font-mono text-3xl font-bold">{avgScore}</p>
        <p className="font-mono text-xs text-muted-foreground mt-1">
          AVG AI SCORE
        </p>
      </div>
    </div>
  );
}

export default UsersStats;
