import { Container } from 'react-bootstrap';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import '../css/Header.css';

export default function Header({ lottieSrc = '/header-bg.lottie' }) {
  return (
    <Container
      fluid
      as="header"
      className="assembly-header position-relative overflow-hidden d-flex align-items-center justify-content-center p-0"
    >
      <div
        aria-hidden="true"
        className="assembly-header__video-layer position-absolute top-0 start-0 w-100 h-100 pe-none"
      >
        <DotLottieReact
          src={lottieSrc}
          loop
          autoplay
          className="assembly-header__video"
        />
      </div>
      <div
        aria-hidden="true"
        className="assembly-header__scrim position-absolute top-0 start-0 w-100 h-100 pe-none"
      />
      <h1 className="assembly-header__title position-relative m-0 px-3 py-4 text-center text-white fw-bold text-uppercase">
        Assembly Base Manager
      </h1>
    </Container>
  );
}