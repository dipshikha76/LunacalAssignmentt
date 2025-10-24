import React from "react";
import Layout from "./components/Layout";
import Tabs from "./components/Tabs";
import Gallery from "./components/Gallery";

function App() {
  return (
    <Layout>
      <div>
        <Tabs />
        <Gallery />
      </div>
    </Layout>
  );
}

export default App;
