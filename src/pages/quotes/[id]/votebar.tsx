import React from "react";
import { Box, Flex, FlexProps, Text } from "rebass";
import { Participant } from "src/service/game/participants";
import { theme } from "src/service/theme/configuration";
import styled from "styled-components";
import { FaCheckCircle } from "react-icons/fa";

const MAX_SIZE = 60;

function stuc<T>(El = Flex) {
  type PropType = T & { children?: JSX.Element[]; className?: string };
  return (props: PropType) => (
    <El className={props.className} {...props}>
      {props.children}
    </El>
  );
}

const Container = stuc<
  {
    votes: number;
    maxVotes: number;
    children: any;
    revealAnswer: boolean;
  } & FlexProps
>();

const ProgressFlex = styled(Container)`
  & > .bar {
    height: ${(props) => MAX_SIZE * (props.votes / props.maxVotes)}px;
    background: repeating-linear-gradient(
      -45deg,
      #c83232 0,
      #c83232 2em,
      #eee 0,
      #eee 4em
    );
    transition: height 0.5s;
  }
  & p {
    transform: translateY(${(props) => (props.votes ? "0" : "30px")});
    transition: transform 0.5s;
  }
  & > .correct {
    width: 60px;
    height: auto;
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 8px;
    background-color: transparent;
    transition:
      transform 0.5s,
      opacity 0.5s;
    z-index: -1;
    transform: translateY(${(props) => (props.revealAnswer ? 0 : "70px")});
    opacity: ${(props) => (props.revealAnswer ? 1 : 0)};
  }
`;

export const VoteBar: React.FC<
  Participant & {
    revealAnswer: boolean;
    isCorrect: boolean;
    votes: number;
    max: number;
  }
> = ({ revealAnswer, isCorrect, votes, max, name, picture }) => (
  <ProgressFlex
    maxVotes={1}
    votes={votes > 0 ? 1 : 0}
    revealAnswer={revealAnswer}
    flexDirection="column"
    sx={{
      borderStyle: "solid",
      borderColor:
        revealAnswer && isCorrect ? theme.colors.success : "transparent",
      borderRadius: "12px 12px 0 0",
      borderWidth: "12px 8px 0 8px",
      backgroundColor:
        revealAnswer && isCorrect ? theme.colors.success : "transparent",
      transition: "border 200ms linear",
    }}
  >
    <Box
      role="img"
      sx={{
        borderRadius: "4px 4px 0 0",
        width: "70px",
        height: "70px",
        flexShrink: 0,
        backgroundImage: `url("${picture}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        border: "white 2px solid",
        borderWidth: "2px 2px 0 2px",
      }}
    />
    <Flex className="bar" justifyContent="center" alignItems="flex-end">
      <Text
        as="p"
        variant="heading3"
        color="white"
        sx={{
          "-webkit-text-stroke": "6px black",
          "paint-order": "stroke fill",
        }}
      >
        {votes}
      </Text>
    </Flex>
  </ProgressFlex>
);
