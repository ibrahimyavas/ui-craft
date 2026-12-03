// Ported from MyUILibrary (AvatarTagPillChip) onto kit tokens.
import * as React from "react";
import { useState } from "react";
import { X, RotateCcw } from "@/lib/icons";

export interface AvatarChipUser {
  id: string;
  name: string;
  avatar: string;
}

export const DEFAULT_AVATAR_CHIP_USERS: AvatarChipUser[] = [
  {
    id: 'user-1',
    name: 'John Doe',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'user-2',
    name: 'Emily Smith',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'user-3',
    name: 'Max Bosh',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
  },
  {
    id: 'user-4',
    name: 'Mike Kingston',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  },
];

export interface AvatarTagPillChipProps {
  id?: string;
  name?: string;
  avatar?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'outline' | 'flat' | 'solid';
  onRemove?: () => void;
  className?: string;
}

export const AvatarTagPillChip: React.FC<AvatarTagPillChipProps> = ({
  name = 'John Doe',
  avatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  size = 'md',
  variant = 'outline',
  onRemove,
  className = '',
}) => {
  const sizeMap = {
    sm: {
      container: 'pl-1 pr-2.5 py-0.5 gap-2 text-xs',
      avatar: 'w-5 h-5',
      icon: 'w-3 h-3',
    },
    md: {
      container: 'pl-1.5 pr-3 py-1 gap-2.5 text-xs sm:text-sm',
      avatar: 'w-6 h-6',
      icon: 'w-3.5 h-3.5',
    },
    lg: {
      container: 'pl-2 pr-4 py-1.5 gap-3 text-sm font-semibold',
      avatar: 'w-8 h-8',
      icon: 'w-4 h-4',
    },
  }[size];

  const variantMap = {
    outline:
      'bg-surface border border-line/90 text-fg shadow-xs hover:border-line-strong ',
    flat:
      'bg-canvas-subtle border border-transparent text-fg hover:bg-line/80',
    solid:
      'bg-fg text-canvas border border-transparent shadow-xs',
  }[variant];

  return (
    <div
      className={`inline-flex items-center rounded-full transition-all duration-150 select-none font-sans group ${sizeMap.container} ${variantMap} ${className}`}
    >
      {/* User Avatar */}
      <img
        src={avatar}
        alt={name}
        className={`${sizeMap.avatar} rounded-full object-cover shrink-0 ring-1 ring-fg/5 `}
      />

      {/* User Name */}
      <span className="font-medium tracking-tight whitespace-nowrap">{name}</span>

      {/* Remove 'X' Button */}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="p-0.5 rounded-full text-fg-subtle hover:text-fg hover:bg-fg/85 transition-colors cursor-pointer shrink-0 ml-0.5"
          aria-label={`Remove ${name}`}
        >
          <X className={sizeMap.icon} />
        </button>
      )}
    </div>
  );
};

export interface AvatarTagPillChipGroupProps {
  users?: AvatarChipUser[];
  size?: 'sm' | 'md' | 'lg';
  layout?: 'grid' | 'flex';
  allowRemoval?: boolean;
  className?: string;
}

export const AvatarTagPillChipGroup: React.FC<AvatarTagPillChipGroupProps> = ({
  users: initialUsers = DEFAULT_AVATAR_CHIP_USERS,
  size = 'md',
  layout = 'grid',
  allowRemoval = true,
  className = '',
}) => {
  const [users, setUsers] = useState<AvatarChipUser[]>(initialUsers);

  const handleRemove = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleReset = () => {
    setUsers(initialUsers);
  };

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      {/* Chips Container */}
      <div
        className={
          layout === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 gap-3.5'
            : 'flex flex-wrap items-center gap-3'
        }
      >
        {users.map((user) => (
          <AvatarTagPillChip
            key={user.id}
            id={user.id}
            name={user.name}
            avatar={user.avatar}
            size={size}
            onRemove={allowRemoval ? () => handleRemove(user.id) : undefined}
          />
        ))}
      </div>

      {/* Empty State / Reset action */}
      {users.length === 0 && (
        <div className="flex flex-col items-center gap-2 py-4 text-xs text-fg-subtle">
          <span>Tüm kullanıcı etiketleri kaldırıldı.</span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-medium hover:bg-blue-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Listeyi Sıfırla
          </button>
        </div>
      )}
    </div>
  );
};

