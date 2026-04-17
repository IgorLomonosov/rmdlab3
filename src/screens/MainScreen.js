import React, { useContext, useRef } from 'react';
import { Animated } from 'react-native';
import { 
  TapGestureHandler, 
  LongPressGestureHandler, 
  PanGestureHandler, 
  FlingGestureHandler,
  PinchGestureHandler,
  Directions, 
  State 
} from 'react-native-gesture-handler';
import styled from 'styled-components/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GameContext } from '../context/GameContext';

const SafeArea = styled(SafeAreaView)`
  flex: 1;
  background-color: ${(props) => props.theme.background};
`;
const CenterContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;
const ScoreCard = styled.View`
  align-items: center;
  margin-bottom: 64px;
  background-color: ${(props) => props.theme.cardBg};
  padding: 16px 48px;
  border-radius: 16px;
  border-width: 1px;
  border-color: ${(props) => props.theme.border};
  elevation: 3;
`;
const ScoreTitle = styled.Text`
  font-size: 18px;
  color: ${(props) => props.theme.text};
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 4px;
`;
const ScoreValue = styled.Text`
  font-size: 64px;
  font-weight: bold;
  color: ${(props) => props.theme.score};
`;

const ClickerCircle = styled(Animated.View)`
  width: 192px;
  height: 192px;
  background-color: ${(props) => props.btnColor || '#3b82f6'}; 
  border-radius: 96px;
  justify-content: center;
  align-items: center;
  border-width: 8px;
  border-color: ${(props) => (props.btnColor || '#3b82f6')}44; 
  elevation: 8;
`;
const ClickerText = styled.Text`
  color: white;
  font-size: 20px;
  font-weight: bold;
  text-align: center;
`;

export default function MainScreen() {
  const { score, addScore, updateStat, buttonColor } = useContext(GameContext);
  
  const doubleTapRef = useRef(null);
  const panRef = useRef(null);
  const flingRightRef = useRef(null);
  const flingLeftRef = useRef(null);

  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const onSingleTap = (e) => { 
    if (e.nativeEvent.state === State.ACTIVE) { addScore(1); updateStat('taps'); } 
  };
  const onDoubleTap = (e) => { 
    if (e.nativeEvent.state === State.ACTIVE) { addScore(2); updateStat('doubleTaps'); } 
  };
  const onLongPress = (e) => { 
    if (e.nativeEvent.state === State.ACTIVE) { addScore(5); updateStat('longPresses'); } 
  };

  const onFlingRight = (e) => {
    if (e.nativeEvent.state === State.ACTIVE) {
      addScore(Math.floor(Math.random() * 10) + 1);
      updateStat('swipeRight');
    }
  };
  const onFlingLeft = (e) => {
    if (e.nativeEvent.state === State.ACTIVE) {
      addScore(Math.floor(Math.random() * 10) + 1);
      updateStat('swipeLeft');
    }
  };

  const onPanEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX, translationY: translateY } }],
    { useNativeDriver: false }
  );
  const onPanStateChange = (e) => {
    if (e.nativeEvent.state === State.END || e.nativeEvent.state === State.CANCELLED) {
      Animated.spring(translateX, { toValue: 0, useNativeDriver: false }).start();
      Animated.spring(translateY, { toValue: 0, useNativeDriver: false }).start();
      updateStat('dragged');
    }
  };

  const onPinchEvent = Animated.event(
    [{ nativeEvent: { scale: scale } }],
    { useNativeDriver: false }
  );
  const onPinchStateChange = (e) => {
    if (e.nativeEvent.state === State.END) {
      addScore(3);
      Animated.spring(scale, { toValue: 1, useNativeDriver: false }).start();
      updateStat('pinched');
    }
  };

  return (
    <SafeArea>
      <CenterContainer>
        <ScoreCard>
          <ScoreTitle>SCORE</ScoreTitle>
          <ScoreValue>{score}</ScoreValue>
        </ScoreCard>

        <FlingGestureHandler direction={Directions.RIGHT} onHandlerStateChange={onFlingRight} ref={flingRightRef}>
          <FlingGestureHandler direction={Directions.LEFT} onHandlerStateChange={onFlingLeft} ref={flingLeftRef}>
            <PanGestureHandler 
              onGestureEvent={onPanEvent} 
              onHandlerStateChange={onPanStateChange} 
              ref={panRef} 
              minDist={20} 
              waitFor={[flingRightRef, flingLeftRef]} 
            >
              <PinchGestureHandler onGestureEvent={onPinchEvent} onHandlerStateChange={onPinchStateChange}>
                <LongPressGestureHandler onHandlerStateChange={onLongPress} minDurationMs={3000}>
                  <TapGestureHandler onHandlerStateChange={onDoubleTap} numberOfTaps={2} ref={doubleTapRef}>
                    <TapGestureHandler onHandlerStateChange={onSingleTap} waitFor={doubleTapRef}>
                      
                      <ClickerCircle 
                        btnColor={buttonColor}
                        style={{ transform: [{ translateX }, { translateY }, { scale }] }}
                      >
                        <ClickerText>ТЯГНИ{"\n"}СВАЙПАЙ{"\n"}ЗБІЛЬШУЙ</ClickerText>
                      </ClickerCircle>
                      
                    </TapGestureHandler>
                  </TapGestureHandler>
                </LongPressGestureHandler>
              </PinchGestureHandler>
            </PanGestureHandler>
          </FlingGestureHandler>
        </FlingGestureHandler>
      </CenterContainer>
    </SafeArea>
  );
}