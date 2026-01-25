import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
import PlayerSelectionScreen from './src/screens/PlayerSelectionScreen';
import PlayerNamesScreen from './src/screens/PlayerNamesScreen';
import GameScreen from './src/screens/GameScreen';

type Screen = 'selection' | 'names' | 'game';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('selection');
  const [numberOfPlayers, setNumberOfPlayers] = useState<number>(0);
  const [playerNames, setPlayerNames] = useState<string[]>([]);

  const handlePlayerCountSelected = (players: number) => {
    setNumberOfPlayers(players);
    setCurrentScreen('names');
  };

  const handleNamesConfirmed = (names: string[]) => {
    setPlayerNames(names);
    setCurrentScreen('game');
  };

  const handleBackToSelection = () => {
    setCurrentScreen('selection');
    setNumberOfPlayers(0);
    setPlayerNames([]);
  };

  const handleBackToNames = () => {
    setCurrentScreen('names');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      {currentScreen === 'selection' && (
        <PlayerSelectionScreen onStartGame={handlePlayerCountSelected} />
      )}
      {currentScreen === 'names' && (
        <PlayerNamesScreen
          numberOfPlayers={numberOfPlayers}
          onStartGame={handleNamesConfirmed}
          onBack={handleBackToSelection}
        />
      )}
      {currentScreen === 'game' && (
        <GameScreen playerNames={playerNames} onBack={handleBackToNames} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
