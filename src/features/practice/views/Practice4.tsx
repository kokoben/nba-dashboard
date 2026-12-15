import { useState, useEffect } from 'react';
import styles from '@/features/practice/views/Practice4.module.scss';

type PlayerStats = {
  points: number,
  rebounds: number,
}
type PlayerData = {
  id: number,
  name: string,
  stats: PlayerStats,
}

type EditModeData = {
  id: number,
  stat: 'points' | 'rebounds',
  val: number,
}

export function Practice4() {
  // state
  const [tableData, setTableData] = useState<PlayerData[]>([{
    id: 1,
    name: 'Alice',
    stats: {
      points: 4,
      rebounds: 6,
    }
  }, {
    id: 2,
    name: 'Bob',
    stats: {
      points: 20,
      rebounds: 10,
    }
  }, {
    id: 3,
    name: 'Cathy',
    stats: {
      points: 30,
      rebounds: 26,
    },
  }]);


  const [editModeInput, setEditModeInput] = useState<string>('');
  const [editModeData, setEditModeData] = useState<EditModeData | null>(null);
  const [messageData, setMessageData] = useState<EditModeData | null>(null);

  // derived values
  function inputIsDisabled() {
    const value: string = editModeInput.trim();
    return value === '' || !Number.isFinite(Number(value));
  }

  // use effect
  useEffect(() => {
    if (messageData === null) {
      return;
    }

    const timeoutId = setTimeout(() => {
      setMessageData(null);
    }, 3000);

    return (() => clearTimeout(timeoutId));
  }, [messageData])


  // event handlers
  function handleClickCell(localEditModeData: EditModeData) {
    if (editModeData !== null) {
      return;
    }

    setEditModeData(localEditModeData);
    setEditModeInput(String(localEditModeData.val));
  }

  function handleChangeInput(event: React.ChangeEvent<HTMLInputElement>) {
    setEditModeInput(event.target.value);
  }

  function handleSaveInput() {
    if (editModeData === null) {
      return;
    }

    const newData: PlayerData[] = tableData.map((d: PlayerData) => {
      if (d.id === editModeData.id) {
        const newD: PlayerData = {
          id: editModeData?.id,
          name: d.name,
          stats: { ...d.stats },
        }

        if (editModeData.stat === 'points') {
          newD.stats.points = Number(editModeInput);
        } else {
          newD.stats.rebounds = Number(editModeInput);
        }

        return newD;
      }
      return d;
    });

    setTableData(newData);
    setEditModeData(null);
    setMessageData(editModeData);
    setEditModeInput('');
  }

  return (
    <>
      <div className={styles['table-wrapper']}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Points</th>
              <th>Rebounds</th>
            </tr>
          </thead>
          <tbody>
            {
              tableData.map((data: PlayerData) => {
                return (
                  <tr key={data.id}>
                    <td>
                      {data.name}
                    </td>
                    <td
                      onClick={() => handleClickCell({ id: data.id, stat: 'points', val: data.stats.points })}
                    >
                      {editModeData && editModeData.id === data.id && editModeData.stat === 'points'
                        ? <input
                            className={styles['input']}
                            value={editModeInput}
                            onChange={handleChangeInput}
                          />
                        : 
                        data.stats.points
                      }
                    </td>
                    <td
                      onClick={() => handleClickCell({ id: data.id, stat: 'rebounds', val: data.stats.rebounds })}
                    >
                      {editModeData && editModeData.id === data.id && editModeData.stat === 'rebounds'
                        ? <input
                            className={styles['input']}
                            value={editModeInput}
                            onChange={handleChangeInput}
                          />
                        :
                        data.stats.rebounds
                      }
                    </td>
                  </tr>
                )
              })
            }
          </tbody>
        </table>
        {editModeData &&
          <button
            type='button'
            onClick={handleSaveInput}
            disabled={inputIsDisabled()}
          >
            Save
          </button>}
          {messageData !== null && <div>Saving...</div>}
          <div>
            <span>Practice dynamically generating elements</span>
            {Array.from({ length: 5 }, (_, i) => (
              <div
                key={i}
              >
                hello {i}
              </div>
            ))}
          </div>
      </div>
    </>
  )
}

export default Practice4;