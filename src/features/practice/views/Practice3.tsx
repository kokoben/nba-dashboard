import { useState } from 'react';
import Practice3Child from '@/features/practice/views/Practice3Child';

function Practice3() {
  // state
  const [selectedName, setSelectedName] = useState<string>('Alice');

  // event handlers
  function selectName(name: string): void {
    setSelectedName(name);
  }

  return (
    <>
    <div>
      Selected Name: {selectedName}
    </div>
    <Practice3Child onSelect={selectName} />
    </>
  )
}

export default Practice3;