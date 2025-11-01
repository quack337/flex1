import './App.scss'
import logo from './assets/react.svg';

const Header = () =>
  <header>
    <div>
      <img src={logo} alt="logo" />
      <h1>프론트엔드 프레임웍 - flex 서식</h1>
    </div>
  </header>;

const Content = () =>
  <div id="Content">
    <h1>안녕하세요</h1>
    <p>동해물과 백두산이 말으고 달토록 하나님이 보호하사 우리 대한 만세.
    남산 우헤 저 소나무 철갑을 두른 듯 바람이슬 불변함은 우리 긔상일세.
    가을 하날 공활한대 구름 업시 놉고 밝은 달은 우리가슴 일편단심일세.
    이 긔상과 이 마음으로 님군을 섬기며 괴로오나 질거우나 나라사랑하세.
    동해물과 백두산이 말으고 달토록 하나님이 보호하사 우리 대한 만세.
    남산 우헤 저 소나무 철갑을 두른 듯 바람이슬 불변함은 우리 긔상일세.
    가을 하날 공활한대 구름 업시 놉고 밝은 달은 우리가슴 일편단심일세.
    이 긔상과 이 마음으로 님군을 섬기며 괴로오나 질거우나 나라사랑하세
    </p>
    <p>동해물과 백두산이 말으고 달토록 하나님이 보호하사 우리 대한 만세.
    남산 우헤 저 소나무 철갑을 두른 듯 바람이슬 불변함은 우리 긔상일세.
    가을 하날 공활한대 구름 업시 놉고 밝은 달은 우리가슴 일편단심일세.
    이 긔상과 이 마음으로 님군을 섬기며 괴로오나 질거우나 나라사랑하세.
    동해물과 백두산이 말으고 달토록 하나님이 보호하사 우리 대한 만세.
    남산 우헤 저 소나무 철갑을 두른 듯 바람이슬 불변함은 우리 긔상일세.
    가을 하날 공활한대 구름 업시 놉고 밝은 달은 우리가슴 일편단심일세.
    이 긔상과 이 마음으로 님군을 섬기며 괴로오나 질거우나 나라사랑하세
    </p>
    <p>
      <button className="btn">확인</button>
      <button className="btn blue">확인</button>
      <button className="btn green">확인</button>
      <button className="btn red">확인</button>
    </p>
    <p>
      <button className="btn sm">확인</button>
      <button className="btn blue sm">확인</button>
      <button className="btn green sm">확인</button>
      <button className="btn red sm">확인</button>
    </p>
    <p>
      <button className="btn xs">확인</button>
      <button className="btn blue xs">확인</button>
      <button className="btn green xs">확인</button>
      <button className="btn red xs">확인</button>
    </p>
  </div>;

const App = () =>
  <div id="App">
    <Header />
    <Content />
  </div>;

export default App;