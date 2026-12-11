function Practice3Child({
  randomNumberToShow = 3,
  onSelect,
}: {
  randomNumberToShow: number,
  onSelect: (name: string) => void,
}) {
  return (
    <>
      <button onClick={() => onSelect('Alice')}>
        Alice
      </button>
      <button onClick={() => onSelect('Bob')}>
        Bob
      </button>
      <div>Random Number: <span>{randomNumberToShow}</span></div>
    </>
  )
}

export default Practice3Child;