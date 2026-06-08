function DateBlock({ numero, dia }) {
  return (
    <div className="date-block">
      <span className="date-numero">{numero}</span>
      <span className="date-dia">{dia}</span>
    </div>
  )
}

export default DateBlock