"use client";

interface AccessKey {
  id: string;
  roomName: string;
  creatorName: string;
  price: string;
  owned: boolean;
  listed: boolean;
}

interface AccessKeyCardProps {
  accessKey: AccessKey;
  variant?: "default" | "owned" | "listed";
}

export function AccessKeyCard({ accessKey, variant = "default" }: AccessKeyCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "owned":
        return "border-primary bg-primary/5";
      case "listed":
        return "border-accent bg-accent/5";
      default:
        return "border-gray-200";
    }
  };

  const getActionButton = () => {
    if (accessKey.owned) {
      return (
        <button className="btn-accent text-sm px-3 py-1">
          List for Sale
        </button>
      );
    }
    return (
      <button className="btn-primary text-sm px-3 py-1">
        Buy Key
      </button>
    );
  };

  return (
    <div className={`card ${getVariantStyles()} hover:shadow-lg transition-all cursor-pointer`}>
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-text truncate">{accessKey.roomName}</h3>
          <p className="text-caption text-muted mt-1">by {accessKey.creatorName}</p>
          <div className="flex items-center mt-2">
            <span className="text-sm font-medium text-primary">{accessKey.price}</span>
            {accessKey.owned && (
              <span className="ml-2 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                Owned
              </span>
            )}
            {accessKey.listed && (
              <span className="ml-2 px-2 py-1 bg-accent/10 text-accent text-xs rounded-full">
                Listed
              </span>
            )}
          </div>
        </div>
        <div className="ml-4">
          {getActionButton()}
        </div>
      </div>
    </div>
  );
}
