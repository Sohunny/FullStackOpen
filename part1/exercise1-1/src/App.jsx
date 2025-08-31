const Header = (props) => {
  console.log(props)
  return (
    <>
    <h1>{props.name}</h1>
    </>
  )
}

const Part = (props) => {
  console.log(props)
  return(
    <>
    {props.part} {props.exercise}
    </>
  )
}

const Content = (props) => {
  console.log(props)
  return(
    <>
    <p>
      <Part part={props.data[0].part} exercise={props.data[0].exercise} /> <br></br>
      <Part part={props.data[1].part} exercise={props.data[1].exercise} /> <br></br>
      <Part part={props.data[2].part} exercise={props.data[2].exercise} />
    </p>
    </>
  )
}

const Total = props => {
  console.log(props)
  return(
    <p>Number of exercises {props.data[0].exercise + props.data[1].exercise + props.data[2].exercise}</p>
  )
}

const App = () => {
  const course = {
    name: 'Half Stack application development',
    coursedata : [
    {part: 'Fundamentals of React', exercise: 10},
    {part: 'Using props to pass data', exercise: 7},
    {part: 'State of a component', exercise: 14}
  ]
  }
  return (
    <div>
      <Header name={course.name} />
      <Content data={course.coursedata} />
      <Total data={course.coursedata}/>
    </div>
  )
}

export default App
