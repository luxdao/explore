import React from 'react';

import { cn } from 'lib/utils/cn';
import { Field } from '@luxdao/ui/field';
import { Input } from '@luxdao/ui/input';
import { InputGroup } from '@luxdao/ui/input-group';
import { Skeleton } from '@luxdao/ui/skeleton';
import CopyToClipboard from 'ui/shared/CopyToClipboard';

type Props = {
  label: string;
  value: string;
  className?: string;
  isLoading?: boolean;
};

const RewardsReadOnlyInputWithCopy = ({ label, value, className, isLoading }: Props) => {
  return (
    <Skeleton loading={ isLoading } className={ cn(className) }>
      <Field label={ label } floating size="lg" readOnly>
        <InputGroup endElement={ <CopyToClipboard text={ value }/> } endElementProps={{ className: 'px-3' }}>
          <Input value={ value } className="font-medium"/>
        </InputGroup>
      </Field>
    </Skeleton>
  );
};

export default RewardsReadOnlyInputWithCopy;
