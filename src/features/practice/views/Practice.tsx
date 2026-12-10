import { useState } from 'react';
import styles from '@/features/practice/views/Practice.module.scss';

type NameEntry = {
  id: number,
  name: string,
}

function Practice() {
  // state
  const [inputValue, setInputValue] = useState<string>('');
  const  [addNameInput, setAddNameInput] = useState<string>('');
  const [editNameInput, setEditNameInput] = useState<string>('');
  const [namesList, setNamesList] = useState<NameEntry[]>([
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' },
    { id: 4, name: 'David' },
    { id: 5, name: 'Eve' },
    { id: 6, name: 'Frank' },
    { id: 7, name: 'Grace' },
    { id: 8, name: 'Heidi' },
    { id: 9, name: 'Ivan' },
    { id: 10, name: 'Judy' },
  ]);
  const [editModeId, setEditModeId] = useState<number | null>(null);

  // deriveed values
  const filteredList: NameEntry[] = namesList.filter((nameEntry: NameEntry) => {
    return nameEntry.name.toLocaleLowerCase().trim()
      .includes(inputValue.toLocaleLowerCase().trim())
  })

  // event handlers
  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(event.target.value);
  }

  function handleAddNameInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    setAddNameInput(event.target.value);
  }

  function handleEditNameInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    setEditNameInput(event.target.value);
  }

  function addName() {
    if (addNameInput.trim() === '') {
      return;
    }

    const ids: number[] = namesList.map((nameEntry: NameEntry) => {
      return nameEntry.id;
    });

    const greatestId: number = Math.max(0, ...ids);

    const newNamesList: NameEntry[] = [...namesList, {
      id: greatestId + 1, name: addNameInput.trim(),
    }];
    setNamesList(newNamesList);
    setAddNameInput('');
  }

  function handleEditName(nameEntry: NameEntry) {
    setEditModeId(nameEntry.id);
    setEditNameInput(nameEntry.name)
  }

  function handleSaveName() {
    const newNamesList: NameEntry[] = namesList.map((nameEntry: NameEntry) => {
      return nameEntry.id === editModeId
        ? { id: nameEntry.id, name: editNameInput.trim() }
        : nameEntry;
    });

    setNamesList(newNamesList);
    setEditModeId(null);
    setEditNameInput('');
  }

  function handleCancel() {
    setEditModeId(null);
    setEditNameInput('');
  }

  function handleDeleteName(id: number) {
    const newList: NameEntry[] = namesList.filter((nameEntry: NameEntry) => {
      return nameEntry.id !== id;
    });
    setNamesList(newList);
  }

  return (
    <>
      <div>
        <label htmlFor='search-names'>Search Names:</label>
      </div>
      <input
        id='search-names'
        value={inputValue}
        onChange={handleInputChange}
      />
      <div>
        <div>{inputValue}</div>
        <br />
        <div>The list:</div>
        <ul className={styles['names-list']}>
          {namesList.map((nameEntry: NameEntry) => {
            return (
              <li key={nameEntry.id}>
                {
                  editModeId === nameEntry.id
                    ? <input
                      value={editNameInput}
                      onChange={handleEditNameInputChange}
                    />
                    : <span>{nameEntry.name}</span>
                }
                {
                  editModeId === nameEntry.id ?
                    <>
                      <button
                        type='button'
                        className={styles['save-btn']}
                        onClick={handleSaveName}
                        disabled={editNameInput.trim() === ''}
                      >
                        Save
                      </button> 
                      <button
                        type='button'
                        className={styles['cancel-btn']}
                        onClick={handleCancel}
                      >
                        Cancel
                      </button>
                    </> :
                    <button
                      type='button'
                      className={styles['edit-btn']}
                      onClick={() => handleEditName(nameEntry)}
                    >
                    Edit
                    </button>
                }
                <button
                  type='button'
                  className={styles['delete-btn']}
                  onClick={() => handleDeleteName(nameEntry.id)}
                  disabled={editModeId !== null}
                >
                  Delete
                </button>
              </li>
            )
          })}
        </ul>
        <br />
        <div>
          <label htmlFor='add-a-name'>Add a name:</label>
        </div>
        <input
          id='add-a-name'
          value={addNameInput}
          onChange={handleAddNameInputChange}
        />
        <button
          type='button'
          onClick={addName}
        >Add name
        </button>
        <br />
        <br />
        <div>The filtered list</div>
        <ul className={styles['filtered-list']}>
          {filteredList.map((nameEntry: NameEntry) => {
            return (
              <li key={nameEntry.id}>{nameEntry.name}</li>
            )
          })}
        </ul>
      </div>
    </>
  )
}

export default Practice;