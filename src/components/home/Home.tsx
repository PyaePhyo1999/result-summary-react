import Summary from "../utils/Summary"
const Home = () => {
  return (
    <div className="home">
      <div className="home-container">
      {/* result-container */}
        <div className="result-container">
          <h1 className="result-title">Your Result</h1>
          <div className="result-mark">
              <p className="mark">76</p>
              <p>of 100</p>
          </div>
          <div className="result-description">
            <h2>Great</h2>
            <p>You scored higher than 65% of the people who have taken these tests.</p>
          </div>
        
        </div>
      {/* summary-container */}
        <div className="summary-container">
          <div className="container">
             <div className="summary-title">
                <p>Summary</p>
            </div>
            <div className="summary-mark-list">
              {
                Summary.map(
                  (item) =>(
                    <div key={item.category}  className={`summary-row ${item.category.toLowerCase()}`}>
                      <div className="summary-left">
                          <img src={item.icon} alt="" />
                          <p>{item.category}</p>
                      </div>
                      <div className="summary-right">
                          <p id="score">{item.score}</p>
                          <p>/100</p>
                      </div>
                    </div>
                  )
                )
              }
            </div>
            <button className="btn-continue">Continue</button>
          </div>
           
        </div>
      </div>
    </div>
  )
}

export default Home