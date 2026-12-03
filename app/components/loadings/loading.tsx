import React from 'react';
import styled from 'styled-components';

// label: texto curto dentro do círculo (cabe ~9 caracteres)
const Loader = ({ label = "Aguarde..." }: { label?: string }) => {
  return (
    <StyledWrapper>
      <div className="center-body">
        <div className="loader-circle-9">
          {label}
          <span />
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .center-body {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    background: var(--loader-bg);
  }

  .loader-circle-9 {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 90px;
    height: 90px;
    background: transparent;
    border: 3px solid var(--loader-track);
    border-radius: 50%;
    text-align: center;
    line-height: 90px;
    font-family: sans-serif;
    font-size: 12px;
    color: var(--loader-accent);
    text-transform: uppercase;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
  }

  .loader-circle-9:before {
    content: "";
    position: absolute;
    top: -3px;
    left: -3px;
    width: 100%;
    height: 100%;
    border: 3px solid transparent;
    border-top: 3px solid var(--loader-accent);
    border-right: 3px solid var(--loader-accent);
    border-radius: 50%;
    animation: animateC 2s linear infinite;
  }

  .loader-circle-9 span {
    display: block;
    position: absolute;
    top: calc(50% - 2px);
    left: 50%;
    width: 50%;
    height: 4px;
    background: transparent;
    transform-origin: left;
    animation: animate 2s linear infinite;
  }

  .loader-circle-9 span:before {
    content: "";
    position: absolute;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--loader-accent);
    top: -6px;
    right: -8px;
    box-shadow: 0 0 20px var(--loader-accent);
  }

  @keyframes animateC {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes animate {
    0% {
      transform: rotate(45deg);
    }
    100% {
      transform: rotate(405deg);
    }
  }`;

export default Loader;
