import { MoveGameMovePage } from '@/_pages/move/game';
import { generateGameMoveMetadata } from '@/_pages/move/game/metadata';

export const generateMetadata = generateGameMoveMetadata;

export default function Page({
  params,
}: PageProps<'/move/game/[versionGroup]'>) {
  return <MoveGameMovePage params={params} />;
}
