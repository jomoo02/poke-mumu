import { DamageClassIcon } from '@/_entities/damage-class';
import type { MoveFilterOption } from '@/_entities/move';
import { TypeIcon } from '@/_entities/type';

interface OptionIconProps {
  option: MoveFilterOption;
  className?: string;
}

// 선택지 아이콘 (타입 또는 분류). 없으면 null. 크기는 쓰는 곳에서 정한다
export default function OptionIcon({ option, className }: OptionIconProps) {
  if (option.type) {
    return <TypeIcon type={option.type} decorative className={className} />;
  }

  if (option.damageClass) {
    return (
      <DamageClassIcon
        damageClass={option.damageClass}
        decorative
        className={className}
      />
    );
  }

  return null;
}
