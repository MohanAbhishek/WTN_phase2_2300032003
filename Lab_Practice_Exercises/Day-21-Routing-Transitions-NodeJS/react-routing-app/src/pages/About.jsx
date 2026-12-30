import React from 'react';

function About() {
  return (
    <section className="panel page-transition">
      <span className="tag">Day 21 Summary</span>
      <h1>Routing Transitions &amp; Node.js</h1>
      <p className="muted">
        This React app implements Exercises 1–3 (nested routing, dynamic <code>/students/:id</code> routing,
        and smooth CSS route transitions). Exercises 4–6 (Node.js HTTP servers, modules, Buffers, Streams, and File System)
        are located in the sibling <code>nodejs-exercises/</code> folder.
      </p>
    </section>
  );
}

export default About;
