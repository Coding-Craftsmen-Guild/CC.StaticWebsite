import { Avatar } from "../avatar";
import { Card } from "../card";

interface ProfileCardProps {
  name: string;
  role: string;
  bio?: string;
  /** Heading element for the name. The visual size stays `text-lg`. */
  as?: "h2" | "h3" | "h4" | "h5";
  className?: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, role, bio, as: Heading = "h3", className }) => {
  return (
    <Card variant="horizontal" className={className}>
      <Avatar name={name} size="xl" className="text-sm" />
      <div className="flex flex-col min-w-0">
        <Heading className="text-lg">{name}</Heading>
        <p className="text-muted text-xs uppercase tracking-wide">{role}</p>
        {bio && <p className="text-sm truncate pt-xs">{bio}</p>}
      </div>
    </Card>
  );
};

export { ProfileCard };
export type { ProfileCardProps };
