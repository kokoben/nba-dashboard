function Practice3Child({
  onSelect,
}: {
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
    </>
  )
}

export default Practice3Child;