import type { AboutAuthorCardProps } from '@entities/book/types';
import Image from '@shared/ui/image/Image';

const AboutAuthorCard = ({ name, photo, birthDate, deathDate, bio }: AboutAuthorCardProps) => {
  return (
    <div className="flex flex-col gap-5 rounded-2xl font-bold">
      <h3 className="text-primary flex gap-2 text-2xl">
        <span className="text-accent">About</span>
        Author
      </h3>
      <div className="flex items-center justify-between gap-30">
        <div className="text-accent flex flex-col gap-6 text-xl">
          <p>
            Full Name: <span className="text-primary">{name}</span>
          </p>
          <p>
            Birth Date: <span className="text-primary">{birthDate}</span>
          </p>
          {deathDate && (
            <p>
              Death Date: <span className="text-primary">{deathDate}</span>
            </p>
          )}
          <p>
            Bio: <span className="text-primary">{bio}</span>
          </p>
        </div>
        <Image className="rounded-circle h-75 w-75" type="avatar" src={photo} />
      </div>
    </div>
  );
};

export default AboutAuthorCard;
