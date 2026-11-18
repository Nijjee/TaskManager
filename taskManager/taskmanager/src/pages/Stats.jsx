

function Stats({tasks}){
    const complited = tasks.filter(task => task.complited).length;
    const active = tasks.length - complited;
    return(
        <main className="Container">
            <h1>Статистика</h1>
            <div className="stats">
                <div>
                    <h2>{tasks.length}</h2>
                    <p>Всего задач</p>
                </div>

                <div>
                    <h2>{active}</h2>
                    <p>Активные</p>
                </div>

                <div>
                    <h2>{complited}</h2>
                    <p>Выполненные</p>
                </div>
            </div>
        </main>
    )
}

export default Stats;
