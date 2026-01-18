import { Component } from "react";

class LifecycleLogger extends Component {
  constructor(props) {
    super(props); //must call super constructor in derived class before accessing "this"

    this.state = {
      count: 0,
    };
  }

  componentDidMount() {
    console.log("Component mounted...");
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log("Component updated...", this.state.count);
    }
  }

  componentWillUnmount() {
    console.log("Component unmount...");
  }

  incrementCount = () => { //function passed to event handler
    this.setState((prevState) => ({ //setState is a function that takes objects or a function that passes objects
      count: prevState.count + 1,
    }));
  };

  render() { //we use return inside a render () {}    
  return (
      <div className="logger-container">
        <h2>LifecycleLogger (Class Component)</h2>
        <p>Count: {this.state.count}</p> {/*accessing props object using "this" */}
        <button onClick={this.incrementCount} className="secondary-btn"> //
          Update
        </button>
      </div>
    );
  }
}

export default LifecycleLogger;
