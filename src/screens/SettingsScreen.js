import React, { useContext } from 'react';
import { Alert, ScrollView } from 'react-native';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GameContext } from '../context/GameContext';

const SafeArea = styled(SafeAreaView)`
  flex: 1;
  background-color: ${(props) => props.theme.background};
`;
const Header = styled.View`
  padding: 24px 20px 20px 20px;
`;
const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: ${(props) => props.theme.text};
`;
const Content = styled.ScrollView`
  flex: 1;
`;
const Section = styled.View`
  background-color: ${(props) => props.theme.cardBg};
  margin: 10px 20px;
  padding: 16px;
  border-radius: 16px;
  border-width: 1px;
  border-color: ${(props) => props.theme.border};
`;
const SectionTitle = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${(props) => props.theme.text};
  margin-bottom: 12px;
`;
const Row = styled.View`
  flex-direction: row;
  justify-content: space-between;
`;
const ThemeBtn = styled.TouchableOpacity`
  padding: 8px 12px;
  border-radius: 8px;
  background-color: ${(props) => props.active ? props.theme.score : 'transparent'};
  border-width: 1px;
  border-color: ${(props) => props.active ? props.theme.score : props.theme.border};
  align-items: center;
  flex: 1;
  margin: 0 4px;
`;
const ThemeBtnText = styled.Text`
  color: ${(props) => props.active ? 'white' : props.theme.text};
  font-weight: bold;
  font-size: 12px;
`;
const ColorCircle = styled.TouchableOpacity`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: ${(props) => props.color};
  border-width: ${(props) => props.active ? '3px' : '0px'};
  border-color: ${(props) => props.theme.text};
`;
const DeveloperText = styled.Text`
  font-size: 18px;
  font-weight: bold;
  color: ${(props) => props.theme.text};
  margin-bottom: 8px;
  text-align: center;
`;
const UniversityText = styled.Text`
  font-size: 14px;
  color: ${(props) => props.theme.text};
  opacity: 0.8;
  text-align: center;
`;
const ResetButton = styled.TouchableOpacity`
  background-color: #ef4444;
  margin: 20px;
  padding: 16px 32px;
  border-radius: 12px;
  align-items: center;
  elevation: 3;
`;
const ResetButtonText = styled.Text`
  color: white;
  font-size: 18px;
  font-weight: bold;
`;

export default function SettingsScreen() {
  const { themeMode, setThemeMode, buttonColor, setButtonColor, resetGame } = useContext(GameContext);

  const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'];

  const handleReset = () => {
    Alert.alert(
      "Скинути прогрес?",
      "Ви впевнені, що хочете обнулити рахунок та всі виконані завдання?",
      [
        { text: "Скасувати", style: "cancel" },
        { text: "Скинути", style: "destructive", onPress: resetGame }
      ]
    );
  };

  return (
    <SafeArea>
      <Header>
        <Title>Налаштування</Title>
      </Header>
      
      <Content showsVerticalScrollIndicator={false}>
        <Section>
          <SectionTitle>Тема оформлення</SectionTitle>
          <Row>
            <ThemeBtn active={themeMode === 'light'} onPress={() => setThemeMode('light')}>
              <ThemeBtnText active={themeMode === 'light'}>СВІТЛА</ThemeBtnText>
            </ThemeBtn>
            <ThemeBtn active={themeMode === 'dark'} onPress={() => setThemeMode('dark')}>
              <ThemeBtnText active={themeMode === 'dark'}>ТЕМНА</ThemeBtnText>
            </ThemeBtn>
            <ThemeBtn active={themeMode === 'system'} onPress={() => setThemeMode('system')}>
              <ThemeBtnText active={themeMode === 'system'}>АВТО</ThemeBtnText>
            </ThemeBtn>
          </Row>
        </Section>

        <Section>
          <SectionTitle>Колір кнопки клікера</SectionTitle>
          <Row>
            {colors.map(c => (
              <ColorCircle 
                key={c} 
                color={c} 
                active={buttonColor === c} 
                onPress={() => setButtonColor(c)} 
              />
            ))}
          </Row>
        </Section>

        <Section>
          <DeveloperText>Розробник: Ломоносов Ігор Олегович (ІПЗ-22-4)</DeveloperText>
          <UniversityText>Житомирська політехніка</UniversityText>
          <UniversityText style={{ marginTop: 8, fontStyle: 'italic' }}>Лабораторна робота №3</UniversityText>
        </Section>

        <ResetButton onPress={handleReset}>
          <ResetButtonText>Скинути прогрес</ResetButtonText>
        </ResetButton>
      </Content>
    </SafeArea>
  );
}