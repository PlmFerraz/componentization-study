import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Main from "./components/main/Main";
import Header from "./components/header/Header";
import Title from "./components/title/Title";
import Footer from "./components/footer/Footer";
import Text from "./components/text/Text";

function App() {
  return (
    <Main>
      <Header>
        <Title>Hello</Title>
      </Header>
      <Text>Olá</Text>
      <Footer>Paloma Ferraz</Footer>
    </Main>
  );
}

export default App;
