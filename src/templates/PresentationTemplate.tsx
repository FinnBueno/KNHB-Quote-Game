import { FC, ReactNode } from "react";
import { Flex } from "rebass";
import christmasBackground from "src/assets/christmas-presents-flat-lay.jpg";
import styled from "styled-components";
import Snowfall from "react-snowfall";

const DecoratedFlex = styled(Flex)`
  z-index: 1;
  overflow: hidden;
  background-image: url(${christmasBackground});
  background-size: cover;
  background-position: center;
`;

export const PresentationTemplate: FC<{ children: ReactNode }> = ({
  children,
}) => (
  <DecoratedFlex
    variant="center"
    bg="primary"
    flexDirection="column"
    alignItems="center"
    justifyContent="center"
    height="100%"
    minHeight="auto"
  >
    <Snowfall />
    <Flex
      variant="container"
      flexDirection="column"
      justifyContent="center"
      height="auto"
      minHeight="100%"
      width="100%"
    >
      {children}
    </Flex>
  </DecoratedFlex>
);
