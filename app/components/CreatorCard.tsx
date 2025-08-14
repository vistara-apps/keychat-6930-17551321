"use client";

interface Creator {
  id: string;
  name: string;
  bio: string;
  profilePictureUrl: string;
  keyPrice: string;
  memberCount: number;
}

interface CreatorCardProps {
  creator: Creator;
}

export function CreatorCard({ creator }: CreatorCardProps) {
  return (
    <div className="card hover:shadow-lg transition-shadow cursor-pointer">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-semibold">
          {creator.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text truncate">{creator.name}</h3>
          <p className="text-caption text-muted mt-1 line-clamp-2">{creator.bio}</p>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-primary">{creator.keyPrice}</span>
              <span className="text-caption text-muted">{creator.memberCount} members</span>
            </div>
            <button className="btn-primary text-sm px-3 py-1">
              Buy Key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
