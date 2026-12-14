import Link from 'next/link';
import { ChevronRightIcon } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/_shared/ui/card';
import { cn } from '@/_shared/lib/cn';
import { buttonVariants } from '@/_shared/ui/button';

import { getMoveGameHref, type GameGroup } from '../model/game-group';

interface GameGroupCardProps {
  gameGroup: GameGroup;
}

export default function GameGroupCard({ gameGroup }: GameGroupCardProps) {
  return (
    <Card
      className={cn(
        'ring-0 shadow-none [--card-spacing:--spacing(0)] rounded-none bg-transparent',
        'sm:[--card-spacing:--spacing(6)] sm:ring sm:shadow-sm sm:rounded-4xl sm:bg-card',
        'gap-y-6',
      )}
    >
      <CardHeader>
        <CardTitle className="text-base">{gameGroup.generation}세대</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {gameGroup.games.map((game) => (
          <Link
            key={game.identifier}
            href={getMoveGameHref(game.identifier)}
            className={cn(
              buttonVariants({ variant: 'ghost' }),
              'w-full justify-between h-15 text-md rounded-2xl bg-muted/50',
            )}
          >
            <span className=" truncate">{game.nameKo}</span>

            <ChevronRightIcon data-icon="inline-end" className="size-4.5" />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
