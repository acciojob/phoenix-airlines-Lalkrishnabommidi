import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";

import { store } from "./redux/store";

import Landing from "./components/Landing";
import FlightSearch from "./components/FlightSearch";
import FlightBooking from "./components/FlightBooking";
import Confirmation from "./components/Confirmation";

import "./styles/App.css";

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <div>
          {/* Do not remove the main div */}
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/flight-search" element={<FlightSearch />} />
            <Route path="/flight-booking" element={<FlightBooking />} />
            <Route path="/confirmation" element={<Confirmation />} />
          </Routes>
        </div>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
