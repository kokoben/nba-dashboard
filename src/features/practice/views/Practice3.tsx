import { useState } from 'react';
import Practice3Child from '@/features/practice/views/Practice3Child';

function Practice3() {
  // state
  const [selectedName, setSelectedName] = useState<string>('Alice');
  const [randomNumber, setRandomNumber] = useState<number>(2);
  const [randomNumberInput, setRandomNumberInput] = useState<string>('');

  // event handlers
  function selectName(name: string): void {
    setSelectedName(name);
  }

  // derived values
  function saveIsDisabled() {
    const value = randomNumberInput.trim();

    return value === '' || !Number.isFinite(Number(randomNumberInput));
  }

  function handleChangeInput(event: React.ChangeEvent<HTMLInputElement>) {
    setRandomNumberInput(event.target.value);
  }

  function handleSave() {
    setRandomNumber(Number(randomNumberInput));
  }

  return (
    <>
    <div>
      Selected Name: {selectedName}
    </div>
    <Practice3Child
      randomNumberToShow={randomNumber}
      onSelect={selectName}
    />
    <input value={randomNumberInput} onChange={handleChangeInput} />
    <button
      onClick={handleSave}
      disabled={saveIsDisabled()}
    >
      Save
    </button>
    </>
  )
}

export default Practice3;