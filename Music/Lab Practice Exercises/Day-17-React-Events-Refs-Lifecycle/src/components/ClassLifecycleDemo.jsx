import React, { Component } from 'react';

class ClassLifecycleDemo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      seconds: 0,
      studentCount: 5
    };
    this.timerId = null;
  }

  componentDidMount() {
    this.props.onLog('[Class] componentDidMount() -> Component mounted & timer started');
    this.timerId = setInterval(() => {
      this.setState((prev) => ({ seconds: prev.seconds + 1 }));
    }, 1000);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.studentCount !== this.state.studentCount) {
      this.props.onLog(
        `[Class] componentDidUpdate() -> studentCount changed from ${prevState.studentCount} to ${this.state.studentCount}`
      );
    }
  }

  componentWillUnmount() {
    clearInterval(this.timerId);
    this.props.onLog('[Class] componentWillUnmount() -> Timer cleared & component unmounted');
  }

  render() {
    return (
      <div className="lifecycle-card class-card">
        <h3>Class Component Lifecycle</h3>
        <p className="muted">Uses <code>componentDidMount</code>, <code>componentDidUpdate</code>, and <code>componentWillUnmount</code>.</p>
        <div className="metrics-row">
          <span>Active Timer: <strong>{this.state.seconds}s</strong></span>
          <span>Students: <strong>{this.state.studentCount}</strong></span>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => this.setState((prev) => ({ studentCount: prev.studentCount + 1 }))}
        >
          Enroll Student (+1)
        </button>
      </div>
    );
  }
}

export default ClassLifecycleDemo;
