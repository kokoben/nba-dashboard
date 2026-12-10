import { useState, useEffect } from 'react';
import styles from '@/features/practice/views/Practice2.module.scss';

type PlayerStat = {
  points: number,
  rebounds: number,
}

type PlayerData = {
  id: number,
  name: string,
  stats: PlayerStat,
}

type EditModeData = {
  id: number,
  column: 'points' | 'rebounds',
}

function Practice2() {
  // state
  const [data, setData] = useState<PlayerData[]>([{
    id: 1,
    name: 'Alice',
    stats: {
      points: 2,
      rebounds: 3,
    }
  }, {
    id: 2,
    name: 'Bob',
    stats: {
      points: 4,
      rebounds: 6,
    },
  }, {
    id: 3,
    name: 'Carl',
    stats: {
      points: 12,
      rebounds: 5,
    },
  }, {
    id: 4,
    name: 'David',
    stats: {
      points: 20,
      rebounds: 23,
    },
  }, {
    id: 5,
    name: 'Earl',
    stats: {
      points: 55,
      rebounds: 23,
    },
  }]);

  const [editModeData, setEditModeData] = useState<EditModeData | null>(null);
  const [editModeInput, setEditModeInput] = useState<string>('');
  const [saveData, setSaveData] = useState<EditModeData | null>(null);

  // derived state
  const editedPlayerName: string | undefined = editModeData === null ? '' : data.find((d: PlayerData) => {
    return d.id === editModeData.id;
  })?.name ?? '';

  const title = editModeData === null ? 'Player stats'
    : `${editedPlayerName}'s ${editModeData.column === 'points' ? 'points' : 'rebounds'}`;

  // useEffect
  useEffect(() => {
    if (saveData === null) {
      return;
    }

    const timerId = setTimeout(() => {
      setSaveData(null);
    }, 3000)

    return (() => {
      clearTimeout(timerId);
    });
  }, [saveData]);

  // event handlers
  function handleEditCell(data: PlayerData, column: 'points' | 'rebounds') {
    if (editModeData !== null) {
      return;
    }

    setEditModeData({
      id: data.id,
      column,
    });

    setEditModeInput(String(data.stats[column]));
  }

  function handleChangeInput(event: React.ChangeEvent<HTMLInputElement>): void {
    setEditModeInput(event.target.value);
  }

  function handleSaveInput(event: React.MouseEvent<HTMLButtonElement>): void {
    event.stopPropagation();

    if (editModeData === null) {
      return;
    }

    const newData: PlayerData[] = data.map((d: PlayerData) => {
      if (d.id !== editModeData.id) {
        return d;
      }

      return {
        id: d.id,
        name: d.name,
        stats: {
          ...d.stats,
          [editModeData.column]: Number(editModeInput),
        }
      }
    })

    setData(newData);
    setEditModeInput('');
    setSaveData(editModeData);
    setEditModeData(null);
  }

  function saveIsDisabled() {
    const newValue = Number(editModeInput.trim());
    const inputIsNumber = Number.isFinite(newValue);

    return editModeInput.trim() === '' || !inputIsNumber;
  }


  return (
    <div className={styles['table-wrapper']}>
      <h2>{title}</h2>
      <table>
        <thead>
          <tr>
            <th>
              Name
            </th>
            <th>
              Points
            </th>
            <th>
              Rebounds
            </th>
          </tr>
        </thead>
        <tbody>
          {
            data.map((d: PlayerData) => {
              return (
                <tr key={d.id}>
                  <td>{d.name}</td>
                  <td onClick={() => handleEditCell(d, 'points')}>
                    {editModeData !== null && editModeData.id === d.id && editModeData.column === 'points'
                      ? <>
                          <input
                            className={styles['input-field']}
                            value={editModeInput}
                            onChange={handleChangeInput}
                          />
                          <button
                            type='button'
                            disabled={saveIsDisabled()}
                            onClick={handleSaveInput}
                          >
                            Save
                          </button>
                        </>
                      : d.stats.points}
                  </td>
                  <td onClick={() => handleEditCell(d, 'rebounds')}>
                    {editModeData !== null && editModeData.id === d.id && editModeData.column === 'rebounds'
                      ? <>
                        <input
                          className={styles['input-field']}
                          value={editModeInput}
                          onChange={handleChangeInput}
                        />
                        <button
                          type='button'
                          onClick={handleSaveInput}
                          disabled={saveIsDisabled()}
                        >
                          Save
                        </button>
                      </>
                      : d.stats.rebounds}
                  </td>
                </tr>
              )
            })
          }
        </tbody>
      </table>
      {saveData && <div>Saved...</div>}
    </div>
  )
}

export default Practice2;