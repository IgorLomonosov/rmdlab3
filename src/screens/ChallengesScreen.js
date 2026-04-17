import React, { useContext } from 'react';
import { ScrollView } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GameContext } from '../context/GameContext';

const SafeArea = styled(SafeAreaView)`
  flex: 1;
  background-color: ${(props) => props.theme.background};
`;
const Header = styled.View`
  padding: 24px 20px 10px 20px;
`;
const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: ${(props) => props.theme.text};
`;
const ListContainer = styled.ScrollView`
  padding: 0 20px;
`;
const Card = styled.View`
  flex-direction: row;
  align-items: center;
  background-color: ${(props) => props.theme.cardBg};
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 12px;
  border-width: 1px;
  border-color: ${(props) => props.theme.border};
  opacity: ${(props) => props.completed ? 0.6 : 1};
`;
const InfoBlock = styled.View`
  flex: 1;
`;
const TaskTitle = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.theme.text};
  text-decoration-line: ${(props) => props.completed ? 'line-through' : 'none'};
  margin-bottom: 4px;
`;
const TaskDesc = styled.Text`
  font-size: 13px;
  color: ${(props) => props.theme.text};
  opacity: 0.8;
`;
const StatusIndicator = styled.View`
  width: 24px;
  height: 24px;
  border-radius: 12px;
  border-width: 2px;
  border-color: ${(props) => props.completed ? '#22c55e' : props.theme.border};
  background-color: ${(props) => props.completed ? '#22c55e' : 'transparent'};
  justify-content: center;
  align-items: center;
`;
const CheckMark = styled.Text`
  color: white;
  font-weight: bold;
  font-size: 12px;
`;
const ProgressText = styled.Text`
  font-size: 12px;
  color: ${(props) => props.theme.score};
  font-weight: bold;
  margin-right: 12px;
`;

const ChallengeCard = ({ title, desc, completed, progress }) => (
  <Card completed={completed}>
    <InfoBlock>
      <TaskTitle completed={completed}>{title}</TaskTitle>
      <TaskDesc>{desc}</TaskDesc>
    </InfoBlock>
    {!completed && progress && <ProgressText>{progress}</ProgressText>}
    <StatusIndicator completed={completed}>
      {completed && <CheckMark>✓</CheckMark>}
    </StatusIndicator>
  </Card>
);

export default function ChallengesScreen() {
  const { score, stats } = useContext(GameContext);

  const challenges = [
    {
      id: 1,
      title: 'Зробити 10 кліків',
      desc: 'Натисніть на об\'єкт 10 разів.',
      completed: stats.taps >= 10,
      progress: `${Math.min(stats.taps, 10)}/10`
    },
    {
      id: 2,
      title: 'Подвійний клік 5 разів',
      desc: 'Зробіть 5 подвійних натискань.',
      completed: stats.doubleTaps >= 5,
      progress: `${Math.min(stats.doubleTaps, 5)}/5`
    },
    {
      id: 3,
      title: 'Довге натискання (3с)',
      desc: 'Утримуйте об\'єкт 3 секунди.',
      completed: stats.longPresses >= 1,
      progress: null
    },
    {
      id: 4,
      title: 'Перетягнути об\'єкт',
      desc: 'Використайте жест Pan для руху.',
      completed: stats.dragged,
      progress: null
    },
    {
      id: 5,
      title: 'Свайп вправо',
      desc: 'Зробіть швидкий свайп вправо.',
      completed: stats.swipeRight,
      progress: null
    },
    {
      id: 6,
      title: 'Свайп вліво',
      desc: 'Зробіть швидкий свайп вліво.',
      completed: stats.swipeLeft,
      progress: null
    },
    {
      id: 7,
      title: 'Змінити розмір',
      desc: 'Використайте жест Pinch (масштаб).',
      completed: stats.pinched,
      progress: null
    },
    {
      id: 8,
      title: 'Отримати 100 очок',
      desc: 'Наберіть загалом 100 очок.',
      completed: score >= 100,
      progress: `${Math.min(score, 100)}/100`
    },
    {
      id: 9,
      title: 'Перші кроки',
      desc: 'Наберіть 50 очок.',
      completed: score >= 50,
      progress: `${Math.min(score, 50)}/50`
    }
  ];

  return (
    <SafeArea>
      <Header>
        <Title>Завдання</Title>
      </Header>
      <ListContainer showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
        {challenges.map((challenge) => (
          <ChallengeCard
            key={challenge.id}
            title={challenge.title}
            desc={challenge.desc}
            completed={challenge.completed}
            progress={challenge.progress}
          />
        ))}
      </ListContainer>
    </SafeArea>
  );
}