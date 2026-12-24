import { FC } from "react";
import { Box } from "rebass";
import styled from "styled-components";
import woodenBackground from "src/assets/wooden-background.jpg";

export const SignBox = styled(Box)`
  display: flex;
  margin: auto;
  border-radius: 8px;
  background-image: url(${woodenBackground});
  background-size: cover;
  background-position: center;

  color: white;
  padding: 16px;
  -webkit-text-stroke: 10px black; /* stroke width + color */
  paint-order: stroke fill;

  box-shadow: 0px 8px 30px 10px black;

  border: 10px solid transparent;
  border-image: 16
    repeating-linear-gradient(-45deg, #c83232 0, #c83232 2em, #eee 0, #eee 4em);

  overflow-y: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;
