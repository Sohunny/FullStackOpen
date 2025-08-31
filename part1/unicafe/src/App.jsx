import { useState } from 'react'

const StatisticLine = (props) => {
  return(
    <>
    <tr>
      <td>{props.text}</td><td>{props.value}</td>
    </tr>
    </>
  )
}

const Statistics = (props) => {
  return(
    <>
      <h1>statistics</h1>
      <table>
        <tbody>
          <StatisticLine text="good" value={props.good} />
          <StatisticLine text="neutral" value={props.neutral} />
          <StatisticLine text="bad" value={props.bad} />
          <StatisticLine text="all" value={props.all} />
          <StatisticLine text="average" value={props.average} />
          <StatisticLine text="positive" value={props.positive} />
        </tbody>
      </table>
    </>
  )
}

const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
  const [all, setAll] = useState(0)
  const [average, setAvg] = useState(0)
  const [positive, setPos] = useState(0)

  const UpdateGood = () => {
    const updatedgood = good + 1
    setGood(updatedgood)
    const updatedneutral = neutral
    const updatedbad = bad
    setAll(updatedgood+updatedbad+updatedneutral)
    setAvg((updatedgood - updatedbad)/(updatedgood+updatedbad+updatedneutral))
    setPos((updatedgood * 100/(updatedbad + updatedgood + updatedneutral)) + "%")
  }

  const UpdateNeutral = () => {
    const updatedneutral = neutral + 1
    setNeutral(updatedneutral)
    const updatedgood = good
    const updatedbad = bad
    setAll(updatedgood+updatedbad+updatedneutral)
    setAvg((updatedgood - updatedbad)/(updatedgood+updatedbad+updatedneutral))
    setPos((updatedgood * 100/(updatedbad + updatedgood + updatedneutral)) + "%")
  }

  const UpdateBad = () => {
    const updatedbad = bad + 1
    setBad(updatedbad)
    const updatedneutral = neutral
    const updatedgood = good
    setAll(updatedgood+updatedbad+updatedneutral)
    setAvg((updatedgood - updatedbad)/(updatedgood+updatedbad+updatedneutral))
    setPos((updatedgood * 100/(updatedbad + updatedgood + updatedneutral)) + "%")
  }

  const Button = (props) => (
    <div>
      <button onClick={() => {
        props.onClick()
      }}>
      {props.review}
      </button>
    </div>
  )

  if (all === 0) {
      return (
      <div>
        <h1>give feedback</h1>
        <Button review="good" onClick={UpdateGood}></Button>
        <Button review="neutral" onClick={UpdateNeutral}></Button>
        <Button review="bad" onClick={UpdateBad}></Button>
        <h1>statistics</h1>
        <p>No feedback given</p>
      </div>
    )
  }
  return (
    <div>
      <h1>give feedback</h1>
      <Button review="good" onClick={UpdateGood}></Button>
      <Button review="neutral" onClick={UpdateNeutral}></Button>
      <Button review="bad" onClick={UpdateBad}></Button>
      <Statistics good={good} bad={bad} neutral={neutral} all={all} average={average} positive={positive}></Statistics>
    </div>
  )
}

export default App