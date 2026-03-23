import { cn } from "../../lib/utils";
import { Avatar } from "../avatar";
import { Card } from "../card";

interface ProfileCardProps {
  name: string;
  role: string;
  bio?: string;
  className?: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, role, bio, className }) => {
  return (
    <Card
      className={cn(
        "flex flex-row items-center gap-md p-sm",
        className
      )}
    >
      <Avatar
        name={name}
        className="w-14 h-14"
      />
      <div className="flex flex-col">
        <h5>{name}</h5>
        <label className="text-brand-primary text-xs uppercase">{role}</label>
        {bio && <p className="text-sm truncate pt-xs">{bio}</p>}
      </div>
    </Card>
  );
};

export { ProfileCard };
export type { ProfileCardProps };
